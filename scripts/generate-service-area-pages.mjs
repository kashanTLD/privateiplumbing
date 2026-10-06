import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const require = createRequire(__filename);
const root = path.resolve(path.dirname(__filename), "..");
const pagesRoot = path.join(root, "content", "service-area-pages");

const { createJiti } = require(
  path.join(root, "node_modules/.pnpm/jiti@2.7.0/node_modules/jiti/lib/jiti.cjs"),
);

const jiti = createJiti(__filename, {
  alias: {
    "@": root,
  },
});

const { services } = jiti(path.join(root, "content/services.ts"));
const { areas } = jiti(path.join(root, "content/areas.ts"));
const { buildServiceAreaPage } = jiti(
  path.join(root, "content/service-area-pages/buildPage.ts"),
);

function slugToCamel(slug) {
  return slug.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

function slugToExportName(slug) {
  const camel = slugToCamel(slug);
  return camel.charAt(0).toLowerCase() + camel.slice(1);
}

function serialize(value, indent = 2) {
  const pad = " ".repeat(indent);
  const next = " ".repeat(indent + 2);

  if (value === undefined) return "undefined";
  if (value === null) return "null";
  if (typeof value === "string") return JSON.stringify(value);
  if (typeof value === "number" || typeof value === "boolean") return String(value);

  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const items = value.map((item) => `${next}${serialize(item, indent + 2)},`);
    return `[\n${items.join("\n")}\n${pad}]`;
  }

  if (typeof value === "object") {
    const entries = Object.entries(value).filter(([, v]) => v !== undefined);
    if (entries.length === 0) return "{}";
    const lines = entries.map(
      ([key, val]) => `${next}${key}: ${serialize(val, indent + 2)},`,
    );
    return `{\n${lines.join("\n")}\n${pad}}`;
  }

  throw new Error(`Unsupported value: ${typeof value}`);
}

function writeAreaFile(service, area, content, force = false) {
  const dir = path.join(pagesRoot, service.slug);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${area.slug}.ts`);

  if (fs.existsSync(file) && !force) {
    return { file, created: false };
  }

  const body = `import type { ServiceAreaPageContent } from "@/lib/types";

/** Content for \`/services/${service.slug}/${area.slug}\` */
export const page: ServiceAreaPageContent = ${serialize(content, 0)};
`;

  fs.writeFileSync(file, body, "utf8");
  return { file, created: true };
}

function writeServiceIndex(service, areaSlugs) {
  const dir = path.join(pagesRoot, service.slug);
  const imports = areaSlugs
    .map((slug) => {
      const exportName = slugToExportName(slug);
      return `import { page as ${exportName} } from "./${slug}";`;
    })
    .join("\n");

  const entries = areaSlugs
    .map((slug) => {
      const exportName = slugToExportName(slug);
      return `  "${service.slug}/${slug}": ${exportName},`;
    })
    .join("\n");

  const pagesExport = `${slugToCamel(service.slug)}Pages`;

  const body = `import type { ServiceAreaPageContent } from "@/lib/types";
${imports}

/** Page copy for \`/services/${service.slug}/[area]\` */
export const ${pagesExport}: Record<string, ServiceAreaPageContent> = {
${entries}
};
`;

  fs.writeFileSync(path.join(dir, "index.ts"), body, "utf8");
  return pagesExport;
}

function writeRegistry(serviceExports) {
  const imports = serviceExports
    .map(
      ({ slug, pagesExport }) =>
        `import { ${pagesExport} } from "./${slug}";`,
    )
    .join("\n");

  const spreads = serviceExports.map(({ pagesExport }) => `  ...${pagesExport},`).join("\n");

  const body = `import { areas } from "@/content/areas";
import { services } from "@/content/services";
import type { ServiceAreaPageContent } from "@/lib/types";
${imports}
import type { ServiceAreaPageKey } from "./types";

export type { ServiceAreaPageKey } from "./types";

export const serviceAreaPageUi = {
  evidenceEyebrow: "The evidence",
  investigationEyebrow: "The investigation",
  solutionEyebrow: "The solution",
} as const;

/**
 * Editable page copy for every service×area route.
 * Edit a single page at \`content/service-area-pages/{service}/{area}.ts\`.
 */
export const serviceAreaPages = {
${spreads}
} as Record<ServiceAreaPageKey, ServiceAreaPageContent>;

export function getServiceAreaPageKey(
  serviceSlug: string,
  areaSlug: string,
): ServiceAreaPageKey {
  return \`\${serviceSlug}/\${areaSlug}\`;
}

export function getServiceAreaPageContent(
  serviceSlug: string,
  areaSlug: string,
): ServiceAreaPageContent | undefined {
  return serviceAreaPages[getServiceAreaPageKey(serviceSlug, areaSlug)];
}

function assertServiceAreaPageCoverage(): void {
  const expected = services.flatMap((service) =>
    areas.list.map((area) => getServiceAreaPageKey(service.slug, area.slug)),
  );
  const missing = expected.filter((key) => !(key in serviceAreaPages));
  const unexpected = Object.keys(serviceAreaPages).filter(
    (key) => !expected.includes(key as ServiceAreaPageKey),
  );
  if (missing.length > 0 || unexpected.length > 0) {
    const parts: string[] = [];
    if (missing.length > 0) {
      parts.push(\`Missing service-area page content for: \${missing.join(", ")}\`);
    }
    if (unexpected.length > 0) {
      parts.push(\`Unexpected service-area page keys: \${unexpected.join(", ")}\`);
    }
    throw new Error(parts.join(" "));
  }
}

assertServiceAreaPageCoverage();
`;

  fs.writeFileSync(path.join(pagesRoot, "index.ts"), body, "utf8");
}

let created = 0;
let skipped = 0;
const serviceExports = [];

for (const service of services) {
  const areaSlugs = [];

  for (const area of areas.list) {
    const filePath = path.join(pagesRoot, service.slug, `${area.slug}.ts`);
    const exists = fs.existsSync(filePath);

    if (!exists) {
      const content = buildServiceAreaPage(service, area);
      writeAreaFile(service, area, content, true);
      created += 1;
    } else {
      skipped += 1;
    }

    areaSlugs.push(area.slug);
  }

  const pagesExport = writeServiceIndex(service, areaSlugs);
  serviceExports.push({ slug: service.slug, pagesExport });
}

writeRegistry(serviceExports);

console.log(
  JSON.stringify(
    {
      services: services.length,
      areas: areas.list.length,
      createdFiles: created,
      existingKept: skipped,
      totalEditable: created + skipped,
    },
    null,
    2,
  ),
);

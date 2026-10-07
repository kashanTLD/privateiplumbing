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
const { getServiceAreaSectionImages } = jiti(
  path.join(root, "lib/serviceAreaImages.ts"),
);

const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
const areaBySlug = Object.fromEntries(areas.list.map((a) => [a.slug, a]));

const extraAreaNames = {
  eastside: "Eastside",
  "north-king": "North King",
  renton: "Renton",
  "south-king": "South King",
  tacoma: "Tacoma",
};

function escapeForTsString(value) {
  return JSON.stringify(value);
}

function resolveAreaName(slug, source) {
  if (areaBySlug[slug]) return areaBySlug[slug].name;
  if (extraAreaNames[slug]) return extraAreaNames[slug];
  const eyebrow = source.match(/eyebrow:\s*"Open file · ([^"]+)"/);
  if (eyebrow) return eyebrow[1];
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function injectIntoWhatToExpect(source, image, imageAlt) {
  // Already has image inside what-to-expect
  if (
    /id:\s*"what-to-expect"[\s\S]*?\bimage:\s*"/.test(source) &&
    source.match(/id:\s*"what-to-expect"[\s\S]*?id:\s*"how-we-close"/)?.[0]?.includes("image:")
  ) {
    return source.replace(
      /(id:\s*"what-to-expect",[\s\S]*?)(\n\s*)(image:\s*"[^"]*",\n\s*imageAlt:\s*"[^"]*",)/,
      `$1$2image: ${escapeForTsString(image)},$2imageAlt: ${escapeForTsString(imageAlt)},`,
    );
  }

  // Insert before closing of what-to-expect object (before how-we-close)
  return source.replace(
    /(id:\s*"what-to-expect",[\s\S]*?paragraphs:\s*\[[\s\S]*?\],)(\n\s*)(\},)/,
    `$1$2image: ${escapeForTsString(image)},$2imageAlt: ${escapeForTsString(imageAlt)},$2$3`,
  );
}

function updateCaseCloseImage(source, image, imageAlt) {
  return source.replace(
    /(id:\s*"how-we-close",[\s\S]*?)(\n\s*)image:\s*"[^"]*",(\n\s*)imageAlt:\s*"[^"]*",/,
    `$1$2image: ${escapeForTsString(image)},$3imageAlt: ${escapeForTsString(imageAlt)},`,
  );
}

function injectMediaFields(source, fieldName, image, imageAlt) {
  if (
    new RegExp(`${fieldName}:\\s*\\{[\\s\\S]*?\\bimage\\s*:`).test(source)
  ) {
    return source.replace(
      new RegExp(
        `(${fieldName}:\\s*\\{[\\s\\S]*?)(\\n\\s*)image:\\s*"[^"]*",(\\n\\s*)imageAlt:\\s*"[^"]*",`,
      ),
      `$1$2image: ${escapeForTsString(image)},$3imageAlt: ${escapeForTsString(imageAlt)},`,
    );
  }

  // Insert before closing of field object — after paragraphs array
  return source.replace(
    new RegExp(
      `(${fieldName}:\\s*\\{[\\s\\S]*?paragraphs:\\s*\\[[\\s\\S]*?\\],)(\\n\\s*)(\\},)`,
    ),
    `$1$2image: ${escapeForTsString(image)},$2imageAlt: ${escapeForTsString(imageAlt)},$2$3`,
  );
}

let updated = 0;
let failed = 0;

for (const serviceDir of fs.readdirSync(pagesRoot, { withFileTypes: true })) {
  if (!serviceDir.isDirectory()) continue;
  const service = serviceBySlug[serviceDir.name];
  if (!service) continue;

  const dir = path.join(pagesRoot, serviceDir.name);
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".ts") || entry.name === "index.ts") {
      continue;
    }

    const areaSlug = entry.name.replace(/\.ts$/, "");
    const file = path.join(dir, entry.name);
    let source = fs.readFileSync(file, "utf8");
    const before = source;
    const areaName = resolveAreaName(areaSlug, source);
    const images = getServiceAreaSectionImages(
      service.slug,
      areaSlug,
      service.name,
      areaName,
      service.image,
    );

    source = injectIntoWhatToExpect(source, images.onSite.image, images.onSite.imageAlt);
    source = updateCaseCloseImage(source, images.caseClose.image, images.caseClose.imageAlt);
    source = injectMediaFields(source, "callNow", images.callNow.image, images.callNow.imageAlt);
    source = injectMediaFields(
      source,
      "whyChooseUsSummary",
      images.whyChooseUs.image,
      images.whyChooseUs.imageAlt,
    );

    if (source === before) {
      console.warn(`No changes: ${file}`);
      failed += 1;
      continue;
    }

    // Basic validation
    if (
      !/id:\s*"what-to-expect"[\s\S]*?\bimage:/.test(source) ||
      !/callNow:\s*\{[\s\S]*?\bimage:/.test(source) ||
      !/whyChooseUsSummary:\s*\{[\s\S]*?\bimage:/.test(source)
    ) {
      console.warn(`Incomplete inject: ${file}`);
      failed += 1;
      // still write if partial progress helps? Better not.
      continue;
    }

    fs.writeFileSync(file, source, "utf8");
    updated += 1;
  }
}

console.log(JSON.stringify({ updated, failed }));

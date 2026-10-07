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

function buildCallNow(service, areaName) {
  const nameLower = service.name.charAt(0).toLowerCase() + service.name.slice(1);
  return `  callNow: {
    heading: ${escapeForTsString(`Call now for ${nameLower} in ${areaName}`)},
    text: ${escapeForTsString(
      `If ${nameLower} clues are stacking up in ${areaName}, call Private I Plumbing. Tell us what you are seeing — we will investigate the evidence and move the case toward a clear fix.`,
    )},
  },`;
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
    const source = fs.readFileSync(file, "utf8");

    if (!/\bcallNow\s*:/.test(source)) {
      failed += 1;
      continue;
    }

    const areaName = resolveAreaName(areaSlug, source);
    const block = buildCallNow(service, areaName);
    const next = source.replace(
      /\n\s*callNow:\s*\{[\s\S]*?\n\s*\},/,
      `\n${block}`,
    );

    if (next === source) {
      console.warn(`Failed to replace callNow in ${file}`);
      failed += 1;
      continue;
    }

    fs.writeFileSync(file, next, "utf8");
    updated += 1;
  }
}

console.log(JSON.stringify({ updated, failed }));

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pagesRoot = path.join(root, "content", "service-area-pages");

let updated = 0;
let skipped = 0;
let failed = 0;

for (const serviceDir of fs.readdirSync(pagesRoot, { withFileTypes: true })) {
  if (!serviceDir.isDirectory()) continue;
  const dir = path.join(pagesRoot, serviceDir.name);

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".ts") || entry.name === "index.ts") {
      continue;
    }

    const file = path.join(dir, entry.name);
    const source = fs.readFileSync(file, "utf8");

    if (!/\bcallNow\s*:/.test(source)) {
      skipped += 1;
      continue;
    }

    if (/callNow:\s*\{[\s\S]*?\bparagraphs\s*:/.test(source)) {
      skipped += 1;
      continue;
    }

    const next = source.replace(
      /(callNow:\s*\{[\s\S]*?)(\n\s*)text:\s*("(?:\\.|[^"\\])*")(,)/,
      "$1$2paragraphs: [$3],",
    );

    if (next === source) {
      console.warn(`Failed: ${file}`);
      failed += 1;
      continue;
    }

    fs.writeFileSync(file, next, "utf8");
    updated += 1;
  }
}

console.log(JSON.stringify({ updated, skipped, failed }));

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pagesRoot = path.join(root, "content", "service-area-pages");

function migrateField(source, fieldName) {
  const pattern = new RegExp(
    `(${fieldName}:\\s*\\{[\\s\\S]*?)(\\n\\s*)text:\\s*("(?:\\\\.|[^"\\\\])*")(,)`,
  );
  if (!pattern.test(source)) return source;
  if (new RegExp(`${fieldName}:\\s*\\{[\\s\\S]*?\\bparagraphs\\s*:`).test(source)) {
    return source;
  }
  return source.replace(pattern, "$1$2paragraphs: [$3],");
}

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
    let source = fs.readFileSync(file, "utf8");
    const before = source;

    source = migrateField(source, "ourServiceArea");
    source = migrateField(source, "whyChooseUsSummary");

    if (source === before) {
      if (
        /ourServiceArea:\s*\{[\s\S]*?\bparagraphs\s*:/.test(source) &&
        /whyChooseUsSummary:\s*\{[\s\S]*?\bparagraphs\s*:/.test(source)
      ) {
        skipped += 1;
      } else {
        console.warn(`Failed: ${file}`);
        failed += 1;
      }
      continue;
    }

    fs.writeFileSync(file, source, "utf8");
    updated += 1;
  }
}

console.log(JSON.stringify({ updated, skipped, failed }));

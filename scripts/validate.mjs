import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function parseJson(path, label) {
  try {
    JSON.parse(readFileSync(join(root, path), "utf8"));
  } catch (e) {
    console.error(`${label} (${path}):`, e.message);
    process.exit(1);
  }
}

parseJson("package.json", "package.json");

const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const themes = pkg.contributes?.themes ?? [];
for (const t of themes) {
  const rel = t.path?.replace(/^\.\//, "") ?? "";
  if (!rel) continue;
  parseJson(rel, `theme "${t.label}"`);
}

console.log(`OK (${themes.length} theme(s))`);

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const vendorDir = path.join(rootDir, "packages", "dots-engine-core", "vendor");

const SKIP_FILES = new Set([
  "dot-matrix.tsx",
  "dot-matrix-primitive.ts",
]);

function patchBakePool(source) {
  // Replace workerOf() implementation so single-file Obsidian CJS and file:// IIFE bundles
  // always use Dots Engine's official requestIdleCallback 4ms-sliced bakeIdle() path
  // without import.meta.url or Web Worker URL resolution errors.
  const workerFnStart = source.indexOf("function workerOf(): Worker | undefined {");
  const bakeSoonStart = source.indexOf("export function bakeSoon(");
  if (workerFnStart === -1 || bakeSoonStart === -1) {
    throw new Error("Unexpected dot-matrix-bake-pool.ts structure; cannot patch workerOf().");
  }

  const replacement = `function workerOf(): Worker | undefined {
  // Worker disabled in bundled plugin/preview builds; bakeSoon falls back cleanly to bakeIdle().
  return undefined;
}

`;

  return source.slice(0, workerFnStart) + replacement + source.slice(bakeSoonStart);
}

async function main() {
  const url = "https://dotsengine.dev/r/dot-matrix.json";
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: ${res.status} ${res.statusText}`);
  }
  const payload = await res.json();
  if (!Array.isArray(payload.files)) {
    throw new Error("Invalid registry payload from dotsengine.dev");
  }

  fs.mkdirSync(vendorDir, { recursive: true });
  let count = 0;

  for (const file of payload.files) {
    const base = path.basename(file.path);
    if (SKIP_FILES.has(base)) {
      continue;
    }
    let content = file.content;
    if (base === "dot-matrix-bake-pool.ts") {
      content = patchBakePool(content);
    }
    fs.writeFileSync(path.join(vendorDir, base), content, "utf8");
    count += 1;
  }

  console.log(`Synced ${count} pure-TS Dots Engine files into packages/dots-engine-core/vendor/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

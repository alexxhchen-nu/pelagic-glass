import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const pkgDir = path.join(rootDir, "packages", "obsidian-kubai-icons");
const outDir = path.join(rootDir, "dist", "obsidian-plugin");

async function main() {
  fs.mkdirSync(outDir, { recursive: true });

  await esbuild.build({
    entryPoints: [path.join(pkgDir, "src", "main.ts")],
    bundle: true,
    external: [
      "obsidian",
      "electron",
      "@codemirror/autocomplete",
      "@codemirror/collab",
      "@codemirror/commands",
      "@codemirror/language",
      "@codemirror/lint",
      "@codemirror/search",
      "@codemirror/state",
      "@codemirror/view",
      "@lezer/common",
      "@lezer/highlight",
      "@lezer/lr",
    ],
    format: "cjs",
    target: "es2022",
    logLevel: "info",
    sourcemap: false,
    treeShaking: true,
    minify: true,
    outfile: path.join(outDir, "main.js"),
  });

  const manifestRaw = fs.readFileSync(path.join(pkgDir, "manifest.json"), "utf8");
  const manifest = JSON.parse(manifestRaw);
  fs.writeFileSync(path.join(outDir, "manifest.json"), manifestRaw, "utf8");
  fs.copyFileSync(path.join(pkgDir, "styles.css"), path.join(outDir, "styles.css"));
  fs.writeFileSync(
    path.join(outDir, "versions.json"),
    JSON.stringify({ [manifest.version]: manifest.minAppVersion }, null, 2) + "\n",
    "utf8"
  );
  console.log("Built Obsidian companion plugin -> dist/obsidian-plugin/");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

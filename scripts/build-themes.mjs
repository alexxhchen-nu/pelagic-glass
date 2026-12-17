import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";
import {
  buildCalloutCraftMap,
  buildSharkIconDataMap,
  buildStaticDiagonalSharkSvgDataUri,
} from "./lib/svg-data.mjs";
import { buildTypora1Css } from "./lib/emit-typora1.mjs";
import { buildTypora2Theme } from "./lib/emit-typora2.mjs";
import { buildObsidianTheme } from "./lib/emit-obsidian-theme.mjs";
import { buildGeneratedIconsTs } from "./lib/emit-plugin-icons.mjs";
import { buildPreviewHtml } from "./lib/emit-preview.mjs";
import { SHARK_POSES } from "../packages/shark-icons/catalog.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function writeOut(relPath, content) {
  const fullPath = path.join(rootDir, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, "utf8");
}

async function buildPreviewMotionBundle() {
  const previewSource = `
import {
  renderSharkSvg,
  SHARK_POSES,
  SHARK_SPECIES,
  SHARK_SPECIES_KEYS,
  SHARK_MOTION_CSS,
} from "./packages/shark-icons/catalog.ts";
export {
  mountDotMatrix,
  DOT_MATRIX_PATTERN_NAMES,
  DOT_MATRIX_LATTICES,
  DOT_MATRIX_DOTS,
  DOT_MATRIX_MORPHS,
} from "./packages/dots-engine-core/host.ts";
export { mountArtOverlay } from "./packages/dots-engine-core/art-overlay.ts";

export {
  SHARK_POSES,
  SHARK_SPECIES,
  SHARK_SPECIES_KEYS,
  SHARK_MOTION_CSS,
};

export function mountSharkIcon(host, pose, opts = {}) {
  if (!host) return;
  const size = opts.size || 20;
  const color = opts.color || SHARK_SPECIES.blue.light;
  host.innerHTML = renderSharkSvg(pose, { size, color });
}
`;

  const res = await esbuild.build({
    stdin: {
      contents: previewSource,
      resolveDir: rootDir,
      loader: "ts",
    },
    bundle: true,
    write: false,
    format: "iife",
    globalName: "KubaiPreview",
    target: "es2022",
    minify: true,
  });

  return res.outputFiles[0].text;
}

async function main() {
  const palette = JSON.parse(fs.readFileSync(path.join(rootDir, "tokens", "palette.json"), "utf8"));
  const iconsConfig = JSON.parse(fs.readFileSync(path.join(rootDir, "tokens", "icons.json"), "utf8"));
  const typo = palette.typography;

  // Clean previous Typora output folders to avoid stale kubai-slate* artifacts
  fs.rmSync(path.join(rootDir, "dist", "typora-1"), { recursive: true, force: true });
  fs.rmSync(path.join(rootDir, "dist", "typora-2"), { recursive: true, force: true });

  const iconMap = buildSharkIconDataMap(iconsConfig, palette);
  const calloutCraftMap = buildCalloutCraftMap(iconsConfig, palette);
  const lightWatermarkUri = buildStaticDiagonalSharkSvgDataUri(false, palette);
  const darkWatermarkUri = buildStaticDiagonalSharkSvgDataUri(true, palette);

  // 1. Typora 1.x CSS (Light & Dark)
  writeOut(
    "dist/typora-1/pelagic-glass.css",
    buildTypora1Css({ mode: "light", palette, typo, iconMap, calloutCraftMap, watermarkUri: lightWatermarkUri })
  );
  writeOut(
    "dist/typora-1/pelagic-glass-dark.css",
    buildTypora1Css({ mode: "dark", palette, typo, iconMap, calloutCraftMap, watermarkUri: darkWatermarkUri })
  );

  // 2. Typora 2.0 theme.toml + theme.css (Light & Dark)
  const t2Light = buildTypora2Theme({
    mode: "light",
    palette,
    typo,
    iconMap,
    calloutCraftMap,
    watermarkUri: lightWatermarkUri,
  });
  writeOut("dist/typora-2/pelagic-glass/theme.toml", t2Light.toml);
  writeOut("dist/typora-2/pelagic-glass/theme.css", t2Light.css);

  const t2Dark = buildTypora2Theme({
    mode: "dark",
    palette,
    typo,
    iconMap,
    calloutCraftMap,
    watermarkUri: darkWatermarkUri,
  });
  writeOut("dist/typora-2/pelagic-glass-dark/theme.toml", t2Dark.toml);
  writeOut("dist/typora-2/pelagic-glass-dark/theme.css", t2Dark.css);

  // 3. Obsidian CSS Theme + manifest.json (both dist/obsidian-theme/ and repo root for BRAT / Community Theme)
  const obs = buildObsidianTheme({
    palette,
    iconMap,
    calloutCraftMap,
    iconsConfig,
    lightWatermarkUri,
    darkWatermarkUri,
  });
  writeOut("dist/obsidian-theme/theme.css", obs.themeCss);
  writeOut("dist/obsidian-theme/manifest.json", obs.manifestJson);
  writeOut("theme.css", obs.themeCss);
  writeOut("manifest.json", obs.manifestJson);

  // 3b. Pure Glass / Zero-Dots Variants (Typora 1.x, Typora 2.0, Obsidian)
  writeOut(
    "dist/typora-1/pelagic-glass-nodots.css",
    buildTypora1Css({ mode: "light", palette, typo, iconMap, calloutCraftMap, watermarkUri: lightWatermarkUri, noDots: true })
  );
  writeOut(
    "dist/typora-1/pelagic-glass-dark-nodots.css",
    buildTypora1Css({ mode: "dark", palette, typo, iconMap, calloutCraftMap, watermarkUri: darkWatermarkUri, noDots: true })
  );
  const t2LightNoDots = buildTypora2Theme({
    mode: "light",
    palette,
    typo,
    iconMap,
    calloutCraftMap,
    watermarkUri: lightWatermarkUri,
    noDots: true,
  });
  writeOut("dist/typora-2/pelagic-glass-nodots/theme.toml", t2LightNoDots.toml);
  writeOut("dist/typora-2/pelagic-glass-nodots/theme.css", t2LightNoDots.css);
  const t2DarkNoDots = buildTypora2Theme({
    mode: "dark",
    palette,
    typo,
    iconMap,
    calloutCraftMap,
    watermarkUri: darkWatermarkUri,
    noDots: true,
  });
  writeOut("dist/typora-2/pelagic-glass-dark-nodots/theme.toml", t2DarkNoDots.toml);
  writeOut("dist/typora-2/pelagic-glass-dark-nodots/theme.css", t2DarkNoDots.css);
  const obsNoDots = buildObsidianTheme({
    palette,
    iconMap,
    calloutCraftMap,
    iconsConfig,
    lightWatermarkUri,
    darkWatermarkUri,
    noDots: true,
  });
  writeOut("dist/obsidian-theme-nodots/theme.css", obsNoDots.themeCss);
  writeOut("dist/obsidian-theme-nodots/manifest.json", obsNoDots.manifestJson);

  // 4. Generated TypeScript icon registry for Obsidian plugin
  writeOut(
    "packages/obsidian-kubai-icons/src/icons.generated.ts",
    buildGeneratedIconsTs({ iconsConfig, palette })
  );

  // 5. Interactive single-file HTML preview with full Shark Universe + Dots Engine
  const motionBundleJs = await buildPreviewMotionBundle();
  writeOut(
    "dist/preview/index.html",
    buildPreviewHtml({ palette, iconsConfig, calloutCraftMap, motionBundleJs })
  );

  console.log(
    `Built Pelagic Glass themes + preview (${SHARK_POSES.length} shark poses x ${
      Object.keys(palette.sharks).length
    } species colors).`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SHARK_POSES, SHARK_SPECIES_KEYS } from "../packages/shark-icons/catalog.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const errors = [];
function assert(cond, msg) {
  if (!cond) errors.push(msg);
}

function readRel(rel) {
  return fs.readFileSync(path.join(rootDir, rel), "utf8");
}

function validateTypora2Toml(relToml, schema) {
  const raw = readRel(relToml);
  const lines = raw.split(/\r?\n/);
  let section = "root";
  const topProps = schema.properties || {};
  const varsProps = schema.properties?.vars?.properties || {};
  const chromeProps = schema.properties?.chrome?.properties || {};
  const elementsProps = schema.properties?.elements?.properties || {};

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.startsWith("#")) continue;
    const secMatch = line.match(/^\[([a-z0-9_.-]+)\]$/i);
    if (secMatch) {
      section = secMatch[1];
      if (section !== "vars" && section !== "chrome") {
        assert(section.startsWith("elements."), `${relToml}:${i + 1} unknown section [${section}]`);
        const elKey = section.slice("elements.".length);
        assert(Boolean(elementsProps[elKey]), `${relToml}:${i + 1} unknown element [${elKey}]`);
      }
      continue;
    }
    const kvMatch = line.match(/^([a-z0-9_-]+)\s*=/i);
    assert(Boolean(kvMatch), `${relToml}:${i + 1} invalid TOML line: ${line}`);
    if (!kvMatch) continue;
    const key = kvMatch[1];
    if (section === "root") {
      assert(Boolean(topProps[key]), `${relToml}:${i + 1} unknown top-level key "${key}"`);
    } else if (section === "vars") {
      assert(Boolean(varsProps[key]), `${relToml}:${i + 1} unknown [vars] key "${key}"`);
    } else if (section === "chrome") {
      assert(Boolean(chromeProps[key]), `${relToml}:${i + 1} unknown [chrome] key "${key}"`);
    } else if (section.startsWith("elements.")) {
      const elKey = section.slice("elements.".length);
      const allowed = elementsProps[elKey]?.properties || {};
      assert(Boolean(allowed[key]), `${relToml}:${i + 1} unknown [${section}] key "${key}"`);
    }
  }
}

function main() {
  const requiredOutputs = [
    "theme.css",
    "manifest.json",
    "dist/typora-1/pelagic-glass.css",
    "dist/typora-1/pelagic-glass-dark.css",
    "dist/typora-2/pelagic-glass/theme.toml",
    "dist/typora-2/pelagic-glass/theme.css",
    "dist/typora-2/pelagic-glass-dark/theme.toml",
    "dist/typora-2/pelagic-glass-dark/theme.css",
    "dist/obsidian-theme/theme.css",
    "dist/obsidian-theme/manifest.json",
    "dist/typora-1/pelagic-glass-nodots.css",
    "dist/typora-1/pelagic-glass-dark-nodots.css",
    "dist/typora-2/pelagic-glass-nodots/theme.toml",
    "dist/typora-2/pelagic-glass-nodots/theme.css",
    "dist/typora-2/pelagic-glass-dark-nodots/theme.toml",
    "dist/typora-2/pelagic-glass-dark-nodots/theme.css",
    "dist/obsidian-theme-nodots/theme.css",
    "dist/obsidian-theme-nodots/manifest.json",
    "dist/obsidian-plugin/main.js",
    "dist/obsidian-plugin/manifest.json",
    "dist/obsidian-plugin/styles.css",
    "dist/obsidian-plugin/versions.json",
    "dist/preview/index.html",
  ];

  for (const rel of requiredOutputs) {
    const full = path.join(rootDir, rel);
    assert(fs.existsSync(full), `Missing build output: ${rel}`);
    if (fs.existsSync(full)) {
      assert(fs.statSync(full).size > 0, `Empty build output: ${rel}`);
    }
  }

  // Validate JSON files
  const jsonPaths = [
    "manifest.json",
    "tokens/palette.json",
    "tokens/icons.json",
    "dist/obsidian-theme/manifest.json",
    "dist/obsidian-theme-nodots/manifest.json",
    "dist/obsidian-plugin/manifest.json",
    "dist/obsidian-plugin/versions.json",
    "schemas/typora-theme-1.json",
  ];
  for (const jp of jsonPaths) {
    try {
      JSON.parse(readRel(jp));
    } catch (e) {
      errors.push(`Invalid JSON in ${jp}: ${e.message}`);
    }
  }

  // Validate Shark Universe icon catalog & generated Obsidian registry
  const palette = JSON.parse(readRel("tokens/palette.json"));
  const iconsConfig = JSON.parse(readRel("tokens/icons.json"));
  const generatedTs = readRel("packages/obsidian-kubai-icons/src/icons.generated.ts");

  assert(SHARK_POSES.length === 12, `Expected 12 shark poses, got ${SHARK_POSES.length}`);
  for (const sp of SHARK_SPECIES_KEYS) {
    assert(Boolean(palette.sharks?.[sp]), `Missing shark species "${sp}" in tokens/palette.json`);
  }
  const anks = iconsConfig.anksExplorerIcons || {};
  const allMappings = {
    ...(iconsConfig.obsidianLucideMap || {}),
    ...(iconsConfig.calloutIcons || {}),
    ...(iconsConfig.typoraUiIcons || {}),
    ...(anks.exactPaths || {}),
    ...(anks.topicChild ? { "anks:topicChild": anks.topicChild } : {}),
    ...(anks.topicSubfolders || {}),
    ...(anks.prefixFolders || {}),
    ...(anks.fileExtensions || {}),
  };
  for (const [k, entry] of Object.entries(allMappings)) {
    assert(SHARK_POSES.includes(entry.pose), `Invalid shark pose "${entry.pose}" for "${k}"`);
    assert(SHARK_SPECIES_KEYS.includes(entry.species), `Invalid shark species "${entry.species}" for "${k}"`);
  }
  for (const lucideCls of Object.keys(iconsConfig.obsidianLucideMap || {})) {
    assert(generatedTs.includes(`"${lucideCls}":`), `Missing "${lucideCls}" in icons.generated.ts`);
  }

  const officialCallouts = [
    "note", "default", "abstract", "summary", "tldr", "info", "todo",
    "tip", "hint", "important", "success", "check", "done", "question",
    "help", "faq", "warning", "caution", "attention", "failure", "fail",
    "missing", "danger", "error", "bug", "example", "quote", "cite",
  ];
  for (const c of officialCallouts) {
    assert(Boolean(iconsConfig.calloutIcons?.[c]), `Missing official callout "${c}" in tokens/icons.json`);
  }

  const requiredSpecialIcons = [
    "sidebar-toggle-button-icon",
    "links-coming-in",
    "help",
    "crisp-launchpad",
    "crisp-now",
    "BratIcon",
  ];
  for (const cls of requiredSpecialIcons) {
    assert(Boolean(iconsConfig.obsidianLucideMap?.[cls]), `Missing special UI icon "${cls}" in tokens/icons.json`);
    assert(generatedTs.includes(`"${cls}":`), `Missing "${cls}" in icons.generated.ts`);
  }

  const obsidianThemes = [
    "dist/obsidian-theme/theme.css",
    "dist/obsidian-theme-nodots/theme.css",
  ];
  for (const ot of obsidianThemes) {
    const css = readRel(ot);
    for (const c of officialCallouts) {
      assert(css.includes(`.callout[data-callout="${c}"]`), `Missing callout "${c}" selector in ${ot}`);
    }
    for (const cls of requiredSpecialIcons) {
      assert(css.includes(`svg.${cls}:not(.kubai-icon)`), `Missing zero-conflict fallback for "${cls}" in ${ot}`);
    }
    assert(css.includes(`[data-path="Core/Frameworks"]`), `Missing ANKS path Core/Frameworks in ${ot}`);
    assert(css.includes(`[data-path="Start Here.md"]`), `Missing ANKS path Start Here.md in ${ot}`);
    assert(css.includes(`[data-path$=".base" i]`), `Missing .base extension icon rule in ${ot}`);
    assert(css.includes(`:not(:has(> .kubai-explorer-icon))`), `Missing explorer zero-conflict guard in ${ot}`);
  }

  // Validate CSS files (no placeholders + valid data URIs)
  const noDotsCssPaths = [
    "dist/typora-1/pelagic-glass-nodots.css",
    "dist/typora-1/pelagic-glass-dark-nodots.css",
    "dist/typora-2/pelagic-glass-nodots/theme.css",
    "dist/typora-2/pelagic-glass-dark-nodots/theme.css",
    "dist/obsidian-theme-nodots/theme.css",
  ];
  const cssPaths = [
    "theme.css",
    "dist/typora-1/pelagic-glass.css",
    "dist/typora-1/pelagic-glass-dark.css",
    "dist/typora-2/pelagic-glass/theme.css",
    "dist/typora-2/pelagic-glass-dark/theme.css",
    "dist/obsidian-theme/theme.css",
    ...noDotsCssPaths,
  ];
  for (const cp of cssPaths) {
    const css = readRel(cp);
    assert(!/\{\{[^}]+\}\}/.test(css), `Unresolved template placeholder in ${cp}`);
    assert(css.includes("data:image/svg+xml;charset=utf-8,"), `Missing SVG data URI in ${cp}`);
  }
  for (const cp of noDotsCssPaths) {
    const css = readRel(cp);
    assert(!css.includes("dot-grid"), `Unexpected dot-grid in Pure Glass output ${cp}`);
    assert(!css.includes("no-repeat space"), `Unexpected dot-rail repeat in Pure Glass output ${cp}`);
    assert(!css.includes("dots-s"), `Unexpected shark dot pattern in Pure Glass output ${cp}`);
  }

  // Validate Typora 2.0 theme.toml against official schema
  const schema = JSON.parse(readRel("schemas/typora-theme-1.json"));
  validateTypora2Toml("dist/typora-2/pelagic-glass/theme.toml", schema);
  validateTypora2Toml("dist/typora-2/pelagic-glass-dark/theme.toml", schema);
  validateTypora2Toml("dist/typora-2/pelagic-glass-nodots/theme.toml", schema);
  validateTypora2Toml("dist/typora-2/pelagic-glass-dark-nodots/theme.toml", schema);

  // Validate Dots Engine zero-React / worker-free adaptation
  const dotsLicense = path.join(rootDir, "packages/dots-engine-core/LICENSE-DOTS-ENGINE.md");
  const dotsHost = path.join(rootDir, "packages/dots-engine-core/host.ts");
  assert(fs.existsSync(dotsLicense), "Missing packages/dots-engine-core/LICENSE-DOTS-ENGINE.md");
  assert(fs.existsSync(dotsHost), "Missing packages/dots-engine-core/host.ts");

  const dotsVendorDir = path.join(rootDir, "packages/dots-engine-core/vendor");
  assert(fs.existsSync(dotsVendorDir), "Missing packages/dots-engine-core/vendor/");
  if (fs.existsSync(dotsVendorDir)) {
    const vendorFiles = fs.readdirSync(dotsVendorDir).filter((f) => f.endsWith(".ts"));
    assert(vendorFiles.length >= 25, `Expected >= 25 Dots Engine vendor files, got ${vendorFiles.length}`);
    for (const vf of vendorFiles) {
      const code = fs.readFileSync(path.join(dotsVendorDir, vf), "utf8");
      assert(!/from\s+["'](?:react|@ui-sdk)/.test(code), `Disallowed React/@ui-sdk import in ${vf}`);
      assert(!code.includes("new Worker("), `Disallowed Web Worker call in ${vf}`);
    }
  }

  // Validate plugin bundle size, CommonJS output, and Dots Engine integration
  const pluginMain = path.join(rootDir, "dist/obsidian-plugin/main.js");
  const pluginBytes = fs.statSync(pluginMain).size;
  const pluginText = fs.readFileSync(pluginMain, "utf8");
  assert(
    pluginText.includes("module.exports") || pluginText.includes("__toCommonJS"),
    "dist/obsidian-plugin/main.js does not appear to be CommonJS"
  );
  assert(
    pluginText.includes("registerMarkdownCodeBlockProcessor"),
    "dist/obsidian-plugin/main.js missing ```dots``` code block processor"
  );
  assert(pluginBytes < 1024 * 1024, `Plugin bundle exceeds 1 MB (${pluginBytes} bytes)`);

  const previewHtml = readRel("dist/preview/index.html");
  assert(previewHtml.includes("mountDotMatrix"), "dist/preview/index.html missing Dots Engine mountDotMatrix");
  assert(!/\{\{[^}]+\}\}/.test(previewHtml), "Unresolved placeholder in dist/preview/index.html");
  const previewBytes = fs.statSync(path.join(rootDir, "dist/preview/index.html")).size;

  if (errors.length > 0) {
    console.error("VERIFY FAILED:\n" + errors.map((e) => `  - ${e}`).join("\n"));
    process.exit(1);
  }

  console.log(
    `VERIFY PASS: ${requiredOutputs.length} artifacts, ${SHARK_POSES.length} shark poses x ${SHARK_SPECIES_KEYS.length} species, ` +
      `plugin=${(pluginBytes / 1024).toFixed(1)} KB, preview=${(previewBytes / 1024).toFixed(1)} KB.`
  );
}

main();

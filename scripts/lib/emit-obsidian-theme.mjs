import { SHARK_SPECIES, sharkSvgToDataUri } from "../../packages/shark-icons/catalog.ts";
import { hexWithAlpha } from "./emit-typora1.mjs";

function hexToRgbTriplet(hex) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

function collectUniqueSharkSpecs(iconsConfig) {
  const seen = new Map();
  const add = (entry) => {
    if (!entry?.pose) return;
    const species = entry.species || "blue";
    const key = `${entry.pose}::${species}`;
    if (!seen.has(key)) {
      seen.set(key, { pose: entry.pose, species });
    }
  };

  for (const e of Object.values(iconsConfig.calloutIcons || {})) add(e);
  for (const e of Object.values(iconsConfig.obsidianLucideMap || {})) add(e);
  const anks = iconsConfig.anksExplorerIcons || {};
  for (const e of Object.values(anks.exactPaths || {})) add(e);
  if (anks.topicChild) add(anks.topicChild);
  for (const e of Object.values(anks.topicSubfolders || {})) add(e);
  for (const e of Object.values(anks.prefixFolders || {})) add(e);
  for (const e of Object.values(anks.fileExtensions || {})) add(e);

  add({ pose: "shark-folder", species: "blue" });
  add({ pose: "shark-folder-open", species: "reef" });
  add({ pose: "shark-doc", species: "silver" });

  return Array.from(seen.values());
}

function collectSpeciesFoldAndDotVars(palette, calloutCraftMap, isDark, noDots) {
  const speciesSampleCraft = new Map();
  for (const craft of Object.values(calloutCraftMap || {})) {
    if (!speciesSampleCraft.has(craft.species)) {
      speciesSampleCraft.set(craft.species, isDark ? craft.dark : craft.light);
    }
  }
  const lines = [];
  for (const species of Object.keys(palette.sharks || SHARK_SPECIES)) {
    const sample = speciesSampleCraft.get(species) || speciesSampleCraft.get("blue");
    if (!sample) continue;
    lines.push(`  --kubai-fold-fin-${species}: url("${sample.foldFinUri}");`);
    if (!noDots) {
      lines.push(`  --kubai-dot-rail-${species}: url("${sample.staticDotUri}");`);
    }
  }
  return lines.join("\n");
}

function buildSharkCustomPropLines(uniqueSpecs, palette, isDark) {
  const sharks = palette.sharks || SHARK_SPECIES;
  return uniqueSpecs
    .map(({ pose, species }) => {
      const sp = sharks[species] || sharks.blue;
      const color = isDark ? sp.dark : sp.light;
      const uid = `kt-${isDark ? "d" : "l"}-${pose}-${species}`.replace(/[^a-z0-9-]/gi, "");
      const uri = sharkSvgToDataUri(pose, color, uid);
      return `  --kubai-shark-${pose}-${species}: url("${uri}");`;
    })
    .join("\n");
}

function buildAppearanceBlock(cls, p, palette, typo, isDark, noDots, uniqueSpecs, calloutCraftMap) {
  const calloutVars = Object.entries(p.callouts)
    .map(([key, hex]) => `  --callout-${key}: ${hexToRgbTriplet(hex)};`)
    .join("\n");

  const cNote = hexToRgbTriplet(p.callouts.note);
  const cInfo = hexToRgbTriplet(p.callouts.info);
  const cTip = hexToRgbTriplet(p.callouts.tip);
  const cWarn = hexToRgbTriplet(p.callouts.warning);
  const cDanger = hexToRgbTriplet(p.callouts.danger);
  const cExample = hexToRgbTriplet(p.callouts.example);
  const cQuote = hexToRgbTriplet(p.callouts.quote);
  const cTodo = hexToRgbTriplet(p.callouts.todo);
  const cBug = hexToRgbTriplet(p.callouts.bug);

  const sharkVars = buildSharkCustomPropLines(uniqueSpecs, palette, isDark);
  const craftVars = collectSpeciesFoldAndDotVars(palette, calloutCraftMap, isDark, noDots);

  return `${cls} {
  --background-primary: ${p.bg};
  --background-primary-alt: ${p.surface};
  --background-secondary: ${p.chromeBg};
  --background-secondary-alt: ${p.chromePanel};
  --background-modifier-border: ${p.border};
  --background-modifier-border-hover: ${p.borderStrong};
  --background-modifier-border-focus: ${p.accent};
  --background-modifier-hover: ${p.surfaceHover};
  --background-modifier-active-hover: ${p.primarySoft};
  --background-modifier-box-shadow: ${p.chromeShadow};
  --background-modifier-cover: ${hexWithAlpha(p.bg, 0.82)};

  --text-normal: ${p.text};
  --text-muted: ${p.muted};
  --text-faint: ${p.subtle};
  --text-on-accent: #ffffff;
  --text-accent: ${p.accent};
  --text-accent-hover: ${p.accentHover};
  --text-selection: ${p.selection};
  --text-highlight-bg: ${p.highlight};

  --interactive-normal: ${p.surface};
  --interactive-hover: ${p.surfaceElevated};
  --interactive-accent: ${p.accent};
  --interactive-accent-hover: ${p.accentHover};

  --ribbon-background: ${p.chromeBg};
  --ribbon-background-collapsed: ${p.chromeBg};
  --titlebar-background: ${p.chromeBg};
  --titlebar-background-focused: ${p.chromeBg};
  --tab-background-active: ${p.bg};
  --tab-container-background: ${p.chromeBg};
  --tab-outline-color: ${p.border};

  --nav-item-color: ${p.chromeText};
  --nav-item-color-hover: ${p.heading};
  --nav-item-color-active: ${p.heading};
  --nav-item-background-hover: ${p.surfaceHover};
  --nav-item-background-active: ${p.primarySoft};
  --nav-indentation-guide-color: ${hexWithAlpha(p.borderStrong, 0.65)};

  --blockquote-border-thickness: 3px;
  --blockquote-border-color: ${p.primary};
  --blockquote-background-color: ${p.surface};
  --code-background: ${p.codeBg};
  --code-normal: ${p.text};
  --code-size: 0.88em;
  --hr-color: ${p.border};
  --table-header-background: ${p.surfaceElevated};
  --table-row-even-background: ${hexWithAlpha(p.surface, isDark ? 0.45 : 0.6)};
  --table-border-color: ${p.border};
  --tag-background: ${p.primarySoft};
  --tag-color: ${p.primary};
  --tag-border-color: ${hexWithAlpha(p.primary, 0.25)};

  --icon-color: ${p.iconMuted};
  --icon-color-hover: ${p.accent};
  --icon-color-active: ${p.accent};
  --icon-color-focused: ${p.accent};

${calloutVars}
  --callout-default: ${cNote};
  --callout-abstract: ${cTip};
  --callout-summary: ${cTip};
  --callout-tldr: ${cTip};
  --callout-hint: ${cTip};
  --callout-important: ${cExample};
  --callout-success: ${cTodo};
  --callout-check: ${cTodo};
  --callout-done: ${cTodo};
  --callout-question: ${cWarn};
  --callout-help: ${cWarn};
  --callout-faq: ${cWarn};
  --callout-attention: ${cWarn};
  --callout-caution: ${cDanger};
  --callout-failure: ${cDanger};
  --callout-fail: ${cDanger};
  --callout-missing: ${cDanger};
  --callout-error: ${cDanger};
  --callout-cite: ${cQuote};
  --callout-summary-legacy: ${cInfo};
  --callout-bug-rgb: ${cBug};

  --font-text-theme: ${typo.readingFont};
  --font-interface-theme: ${typo.interfaceFont || typo.readingFont};
  --font-monospace-theme: ${typo.monoFont};
  --inline-title-font: ${typo.headingFont};
  --h1-font: ${typo.headingFont};
  --h2-font: ${typo.headingFont};
  --h3-font: ${typo.headingFont};
  --h4-font: ${typo.headingFont};
  --h5-font: ${typo.headingFont};
  --h6-font: ${typo.headingFont};
  --font-text-size: ${typo.fontSize};
  --line-height-normal: ${typo.lineHeight};
  --file-line-width: ${typo.contentWidth};
  --radius-s: ${typo.radiusSm};
  --radius-m: ${typo.radiusMd};
  --radius-l: ${typo.radiusLg};${noDots ? "" : `\n  --kubai-dot-grid: ${p.dotGrid};`}
  --kubai-icon-primary: ${p.iconPrimary};
  --kubai-pulse-accent: ${p.accent};
  --kubai-dots-c1: ${p.dotsColors[0]};
  --kubai-dots-c2: ${p.dotsColors[1]};
  --kubai-dots-c3: ${p.dotsColors[2]};
  --kubai-glass-bg: ${p.glass.bg};
  --kubai-glass-bg-strong: ${p.glass.bgStrong};
  --kubai-glass-chrome: ${p.glass.chromeBg};
  --kubai-glass-border: ${p.glass.border};
  --kubai-glass-specular-top: ${p.glass.specularTop};
  --kubai-glass-specular-bottom: ${p.glass.specularBottom};
  --kubai-glass-shadow: ${p.glass.shadow};
  --kubai-glass-blur: ${p.glass.blur};
  --kubai-glass-saturate: ${p.glass.saturate};
  --kubai-glass-ambient: ${p.glass.ambient};
  --kubai-glass-sheen: ${p.glass.sheen};
  --kubai-glass-hairline: ${p.glass.outerHairline};

  /* Kubai Shark SVG Registry (deduplicated per pose x species) */
${sharkVars}
${craftVars}
}`;
}

function buildCalloutFallbackCss(iconsConfig, noDots) {
  const base = `.callout[data-callout] .callout-icon {
  position: relative;
}
.callout[data-callout] .callout-icon:not(:has(.kubai-icon)) > svg.svg-icon {
  opacity: 0;
}
.callout[data-callout] .callout-icon:not(:has(.kubai-icon))::before {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--kubai-callout-icon, var(--kubai-shark-shark-doc-blue)) center / contain no-repeat;
}
.callout[data-callout].is-collapsible .callout-fold::before {
  background: var(--kubai-callout-fold-icon, var(--kubai-fold-fin-blue)) center / contain no-repeat;
}${
    noDots
      ? ""
      : `
.callout[data-callout]::before {
  background-image: var(--kubai-callout-dot-rail, var(--kubai-dot-rail-blue));
}`
  }`;

  const perKind = Object.entries(iconsConfig.calloutIcons || {})
    .map(([kind, entry]) => {
      const sp = entry.species || "blue";
      const lines = [
        `  --kubai-callout-icon: var(--kubai-shark-${entry.pose}-${sp});`,
        `  --kubai-callout-fold-icon: var(--kubai-fold-fin-${sp});`,
      ];
      if (!noDots) {
        lines.push(`  --kubai-callout-dot-rail: var(--kubai-dot-rail-${sp});`);
      }
      return `.callout[data-callout="${kind}"] {\n${lines.join("\n")}\n}`;
    })
    .join("\n");

  return `${base}\n\n${perKind}`;
}

const UI_ICON_CONTAINERS = [
  ".side-dock-ribbon-action",
  ".sidebar-toggle-button",
  ".workspace-tab-header-inner-icon",
  ".workspace-tab-header-new-tab",
  ".workspace-tab-header-tab-list",
  ".view-action",
  ".nav-action-button",
  ".workspace-drawer-vault-actions .clickable-icon",
  ".workspace-sidedock-vault-actions .clickable-icon",
  ".vertical-tab-nav-item-icon",
  ".status-bar-item-icon",
  ".metadata-property-icon",
  ".setting-item-control .clickable-icon",
  ".search-input-container .clickable-icon",
  ".crisp-fe-browser-icon",
  ".crisp-fe-browser-toggle",
  ".launchpad-topbar-icon-btn",
].join(", ");

function sanitizeCssClass(cls) {
  return cls.replace(/[^a-zA-Z0-9_-]/g, "");
}

function buildUiIconFallbackCss(iconsConfig) {
  const map = iconsConfig.obsidianLucideMap || {};
  const skipSet = new Set(iconsConfig.obsidianSkipIcons || []);

  // Group all icon classes by (pose, species) to keep CSS compact
  const groups = new Map();
  const allMappedSelectors = [];

  for (const [cls, entry] of Object.entries(map)) {
    if (skipSet.has(cls) || !entry?.pose) continue;
    const safeCls = sanitizeCssClass(cls);
    if (!safeCls) continue;
    const sp = entry.species || "blue";
    const key = `${entry.pose}::${sp}`;
    if (!groups.has(key)) groups.set(key, { pose: entry.pose, species: sp, classes: [] });
    groups.get(key).classes.push(`svg.${safeCls}:not(.kubai-icon)`);
    allMappedSelectors.push(`svg.${safeCls}:not(.kubai-icon)`);
  }

  if (allMappedSelectors.length === 0) return "";

  const hostIs = `:is(${UI_ICON_CONTAINERS}):not(.collapse-icon):not(.titlebar-button)`;

  const sizingAndBefore = `${hostIs}:has(> :is(${allMappedSelectors.join(", ")})) {
  position: relative;
}
${hostIs}:has(> :is(${allMappedSelectors.join(", ")})) > svg.svg-icon:not(.kubai-icon) {
  opacity: 0 !important;
}
${hostIs}:has(> :is(${allMappedSelectors.join(", ")}))::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--kubai-ui-icon-size, 18px);
  height: var(--kubai-ui-icon-size, 18px);
  transform: translate(-50%, -50%);
  pointer-events: none;
  background: var(--kubai-ui-icon, none) center / contain no-repeat;
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease;
}
${hostIs}:has(> :is(${allMappedSelectors.join(", ")})):hover::before {
  transform: translate(-50%, calc(-50% - 1px)) scale(1.06);
}
.side-dock-ribbon-action {
  --kubai-ui-icon-size: 19px;
}
:is(.workspace-tab-header-inner-icon, .vertical-tab-nav-item-icon, .status-bar-item-icon, .metadata-property-icon) {
  --kubai-ui-icon-size: 16px;
}`;

  const groupRules = Array.from(groups.values())
    .map(
      ({ pose, species, classes }) =>
        `${hostIs}:has(> :is(${classes.join(", ")})) {\n  --kubai-ui-icon: var(--kubai-shark-${pose}-${species});\n}`
    )
    .join("\n");

  return `${sizingAndBefore}\n\n${groupRules}`;
}

function escapeAttrVal(val) {
  return val.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function buildExplorerAnksCss(iconsConfig) {
  const anks = iconsConfig.anksExplorerIcons || {};
  const exactPaths = anks.exactPaths || {};
  const topicChild = anks.topicChild || { pose: "shark-breach", species: "coral" };
  const topicSubfolders = anks.topicSubfolders || {};
  const prefixFolders = anks.prefixFolders || {};
  const fileExtensions = anks.fileExtensions || {};

  const folderPrefix = `.nav-files-container .nav-folder-title:not(:has(> .kubai-explorer-icon))`;
  const filePrefix = `.nav-files-container .nav-file-title:not(:has(> .kubai-explorer-icon))`;

  const baseRules = `/* Kubai Pure-CSS File Explorer & ANKS V2.2 Icons (yields when companion plugin attaches .kubai-explorer-icon) */
${folderPrefix} {
  --kubai-explorer-icon: var(--kubai-shark-shark-folder-blue);
}
.nav-files-container .nav-folder:not(.is-collapsed) > .nav-folder-title:not(:has(> .kubai-explorer-icon)) {
  --kubai-explorer-icon: var(--kubai-shark-shark-folder-open-reef);
}
${filePrefix} {
  --kubai-explorer-icon: var(--kubai-shark-shark-doc-silver);
}
${folderPrefix} > .nav-folder-title-content::before,
${filePrefix} > .nav-file-title-content::before {
  content: "";
  display: inline-block;
  width: 17px;
  height: 17px;
  margin-right: 6px;
  vertical-align: -3px;
  flex-shrink: 0;
  background: var(--kubai-explorer-icon) center / contain no-repeat;
}`;

  const extRules = Object.entries(fileExtensions)
    .map(([ext, spec]) => {
      const varName = `--kubai-shark-${spec.pose}-${spec.species}`;
      return `${filePrefix}[data-path$="${escapeAttrVal(ext)}" i] {\n  --kubai-explorer-icon: var(${varName});\n}`;
    })
    .join("\n");

  const prefixRules = Object.entries(prefixFolders)
    .map(([pref, spec]) => {
      const varName = `--kubai-shark-${spec.pose}-${spec.species}`;
      return `${folderPrefix}[data-path^="${escapeAttrVal(pref)}"] {\n  --kubai-explorer-icon: var(${varName});\n}`;
    })
    .join("\n");

  const topicChildRule = `.nav-files-container .nav-folder-title[data-path="Topics"] + .nav-folder-children > .nav-folder > .nav-folder-title:not(:has(> .kubai-explorer-icon)) {
  --kubai-explorer-icon: var(--kubai-shark-${topicChild.pose}-${topicChild.species});
}`;

  const topicSubRules = Object.entries(topicSubfolders)
    .map(([sub, spec]) => {
      const varName = `--kubai-shark-${spec.pose}-${spec.species}`;
      return `${folderPrefix}[data-path^="Topics/"][data-path$="/${escapeAttrVal(sub)}"] {\n  --kubai-explorer-icon: var(${varName});\n}`;
    })
    .join("\n");

  const exactRules = Object.entries(exactPaths)
    .map(([p, spec]) => {
      const varName = `--kubai-shark-${spec.pose}-${spec.species}`;
      const sel = p.endsWith(".md")
        ? `${filePrefix}[data-path="${escapeAttrVal(p)}"]`
        : `${folderPrefix}[data-path="${escapeAttrVal(p)}"]`;
      return `${sel} {\n  --kubai-explorer-icon: var(${varName});\n}`;
    })
    .join("\n");

  return [baseRules, extRules, prefixRules, topicChildRule, topicSubRules, exactRules]
    .filter(Boolean)
    .join("\n\n");
}

/**
 * Emit Obsidian CSS theme + manifest.json.
 */
export function buildObsidianTheme({
  palette,
  calloutCraftMap,
  iconsConfig,
  lightWatermarkUri,
  darkWatermarkUri,
  noDots = false,
}) {
  const typo = palette.typography;
  const uniqueSpecs = collectUniqueSharkSpecs(iconsConfig);
  const calloutFallbackCss = buildCalloutFallbackCss(iconsConfig, noDots);
  const uiIconFallbackCss = buildUiIconFallbackCss(iconsConfig);
  const explorerAnksCss = buildExplorerAnksCss(iconsConfig);

  const themeCss = `/*
 * Pelagic Glass${noDots ? " Pure" : ""} — Obsidian Theme (Light & Dark)
 * Translucent ocean slate & liquid frosted glass with multi-species shark icons.
 * Icons: Kubai Icons (MIT) by kubai087 — https://github.com/kubai087/kubai-icons
 */

${buildAppearanceBlock(".theme-light", palette.light, palette, typo, false, noDots, uniqueSpecs, calloutCraftMap)}

${buildAppearanceBlock(".theme-dark", palette.dark, palette, typo, true, noDots, uniqueSpecs, calloutCraftMap)}

/* Bilingual CJK + Latin Typography & Frosted Optical Glass Surfaces */
body {
  font-feature-settings: "cv02", "cv03", "cv04", "cv11";
  -webkit-font-smoothing: antialiased;
}

.workspace {
  position: relative;
  background-image: var(--kubai-glass-ambient);
}
${noDots ? "" : `
.theme-light .workspace::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background: url("${lightWatermarkUri}") center / cover no-repeat;
}

.theme-dark .workspace::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background: url("${darkWatermarkUri}") center / cover no-repeat;
}

.workspace:has(.kubai-art-overlay)::before {
  display: none;
}`}

.workspace-leaf-content,
.view-content {
  background-color: var(--kubai-glass-bg-strong);
  -webkit-backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
}

.markdown-preview-view,
.markdown-source-view.mod-cm6 .cm-scroller {
  line-height: var(--line-height-normal);
}

.markdown-rendered h1,
.HyperMD-header-1 {
  padding-bottom: 0.3em;
  border-bottom: 1px solid var(--background-modifier-border);
}

.markdown-rendered h2,
.HyperMD-header-2 {
  padding-bottom: 0.22em;
  border-bottom: 1px solid var(--background-modifier-border);
}

.markdown-rendered blockquote {
  position: relative;
  padding: 12px 18px 12px 24px;
  background-color: var(--kubai-glass-bg);
  background-image: var(--kubai-glass-sheen);
  -webkit-backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  border-radius: var(--radius-m);
  border: 1px solid var(--kubai-glass-border);
  box-shadow: var(--kubai-glass-shadow), 0 0 0 1px var(--kubai-glass-hairline), inset 0 1px 0 var(--kubai-glass-specular-top), inset 0 -1px 0 var(--kubai-glass-specular-bottom);
}

.markdown-rendered blockquote::before {
  content: "";
  position: absolute;
  left: 10px;
  top: 12px;
  bottom: 12px;
  width: 3px;
  border-radius: 99px;
  background-color: var(--blockquote-border-color);
  opacity: 0.72;
}

.markdown-rendered pre {
  background-color: var(--kubai-glass-bg);
  background-image: ${noDots ? "var(--kubai-glass-sheen)" : "radial-gradient(circle, var(--kubai-dot-grid) 1px, transparent 1px)"};
  background-size: ${noDots ? "100% 100%" : "18px 18px"};
  -webkit-backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  border: 1px solid var(--kubai-glass-border);
  border-radius: var(--radius-m);
  box-shadow: var(--kubai-glass-shadow), inset 0 1px 0 var(--kubai-glass-specular-top), inset 0 -1px 0 var(--kubai-glass-specular-bottom);
}

.markdown-rendered code:not(pre code) {
  border: 1px solid var(--kubai-glass-border);
  border-radius: 5px;
  padding: 0.1em 0.38em;
}

.markdown-rendered table {
  border-collapse: separate;
  border-spacing: 0;
  background-color: var(--kubai-glass-bg);
  -webkit-backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  border: 1px solid var(--kubai-glass-border);
  border-radius: var(--radius-m);
  overflow: hidden;
  box-shadow: var(--kubai-glass-shadow), inset 0 1px 0 var(--kubai-glass-specular-top), inset 0 -1px 0 var(--kubai-glass-specular-bottom);
}

.metadata-container {
  background-color: var(--kubai-glass-bg);
  background-image: var(--kubai-glass-sheen);
  -webkit-backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  border: 1px solid var(--kubai-glass-border);
  border-radius: var(--radius-m);
  padding: 10px 14px;
  box-shadow: var(--kubai-glass-shadow), 0 0 0 1px var(--kubai-glass-hairline), inset 0 1px 0 var(--kubai-glass-specular-top);
}

.workspace-split.mod-left-split .workspace-tabs,
.workspace-ribbon,
.status-bar {
  background-color: var(--kubai-glass-chrome);
  background-image: ${noDots ? "var(--kubai-glass-sheen)" : "radial-gradient(circle, var(--kubai-dot-grid) 1px, transparent 1px)"};
  background-size: ${noDots ? "100% 100%" : "18px 18px"};
  -webkit-backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
}

.workspace-tab-header.is-active {
  background-color: var(--kubai-glass-bg-strong);
  box-shadow: inset 0 1px 0 var(--kubai-glass-specular-top);
}

.callout {
  position: relative;
  overflow: visible;
  margin-top: 18px;
  margin-bottom: 18px;
  padding: ${noDots ? "16px 22px" : "16px 22px 16px 38px"};
  background-color: rgba(var(--callout-color, 62, 99, 139), 0.065);
  background-image: ${noDots ? "linear-gradient(125deg, rgba(var(--callout-color, 62, 99, 139), 0.09) 0%, transparent 48%), var(--kubai-glass-sheen)" : "var(--kubai-glass-sheen)"};
  -webkit-backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  border: 1px solid var(--kubai-glass-border);
  border-radius: var(--radius-m);
  box-shadow: var(--kubai-glass-shadow), 0 0 0 1px var(--kubai-glass-hairline), inset 0 1px 0 var(--kubai-glass-specular-top), inset 0 -1px 0 var(--kubai-glass-specular-bottom);
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease;
}

.callout:hover {
  transform: translateY(-1px);
  box-shadow: var(--kubai-glass-shadow), 0 0 0 1px var(--kubai-glass-border), inset 0 1px 0 var(--kubai-glass-specular-top);
}

.theme-dark .callout {
  background-color: rgba(var(--callout-color, 127, 168, 214), 0.11);
}

${noDots ? "" : `.callout::before {
  content: "";
  position: absolute;
  left: 16px;
  top: 21.5px;
  bottom: 20px;
  width: 6px;
  pointer-events: none;
  background-position: center top;
  background-size: 6px 9px;
  background-repeat: no-repeat space;
  -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.96) 0%, rgba(0, 0, 0, 0.58) 52%, rgba(0, 0, 0, 0.16) 100%);
  mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.96) 0%, rgba(0, 0, 0, 0.58) 52%, rgba(0, 0, 0, 0.16) 100%);
  transition: opacity 180ms ease;
}
.callout.is-collapsed::before {
  -webkit-mask-image: none;
  mask-image: none;
  opacity: 0.85;
}
`}
.callout-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  line-height: 1.35;
  margin: 0 0 8px;
  padding: 0;
}

.callout-content > p:last-child {
  margin-bottom: 0;
}

.callout.is-collapsible .callout-fold {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.callout.is-collapsible .callout-fold > svg {
  opacity: 0;
}

.callout.is-collapsible .callout-fold::before {
  content: "";
  position: absolute;
  inset: 1px;
}

.callout.is-collapsible.is-collapsed .callout-fold {
  transform: rotate(-90deg);
}

.nav-folder-title,
.nav-file-title {
  border-radius: var(--radius-s);
  transition: background-color 140ms ease, color 140ms ease, box-shadow 140ms ease;
}

.nav-folder-title:hover,
.nav-file-title:hover {
  box-shadow: inset 0 1px 0 var(--kubai-glass-specular-top);
}

/* Layered Kubai Callout Icon Fallback (when companion motion plugin is inactive) */
${calloutFallbackCss}

/* Pure-CSS Obsidian Core + Settings + Properties + Crisp/BRAT UI Icon Fallback */
${uiIconFallbackCss}

/* Pure-CSS File Explorer & ANKS V2.2 Folder/File Icon Semantics */
${explorerAnksCss}
`;

  const manifest = {
    name: noDots ? "Pelagic Glass Pure" : "Pelagic Glass",
    version: palette.version,
    minAppVersion: "1.5.0",
    author: palette.author,
    authorUrl: "https://github.com/alexxhchen-nu/pelagic-glass",
  };

  return {
    themeCss,
    manifestJson: JSON.stringify(manifest, null, 2) + "\n",
  };
}

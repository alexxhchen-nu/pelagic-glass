/**
 * Emit Typora 1.x CSS themes (light & dark) for immediate local use in Typora 1.14+.
 */
export function buildTypora1Css({ mode, palette, typo, iconMap, calloutCraftMap, watermarkUri, noDots = false }) {
  const p = palette[mode];
  const isDark = mode === "dark";
  const pickUri = (key) => (isDark ? iconMap[key].darkUri : iconMap[key].lightUri);

  const folderUri = pickUri("typora:folder");
  const folderOpenUri = pickUri("typora:folderOpen");
  const fileUri = pickUri("typora:file");
  const checkUri = pickUri("typora:checkboxChecked");

  const alertBlocks = [
    ["note", p.callouts.note, "callout:note", "note"],
    ["tip", p.callouts.tip, "callout:tip", "tip"],
    ["important", p.callouts.example, "callout:important", "important"],
    ["warning", p.callouts.warning, "callout:warning", "warning"],
    ["caution", p.callouts.danger, "callout:caution", "caution"],
  ]
    .map(([kind, color, mapKey, craftKey]) => {
      const uri = pickUri(mapKey);
      const craft = isDark ? calloutCraftMap[craftKey].dark : calloutCraftMap[craftKey].light;
      const alertVisual = noDots
        ? `.md-alert.md-alert-${kind} {
  background-color: ${hexWithAlpha(color, isDark ? 0.11 : 0.065)};
  background-image: linear-gradient(125deg, ${hexWithAlpha(color, isDark ? 0.14 : 0.08)} 0%, transparent 48%), var(--kubai-glass-sheen);
}`
        : `.md-alert.md-alert-${kind} {
  background-color: ${hexWithAlpha(color, isDark ? 0.11 : 0.065)};
}
.md-alert.md-alert-${kind}::before {
  background-image: url("${craft.staticDotUri}");
}`;
      return `${alertVisual}
.md-alert.md-alert-${kind} .md-alert-text-${kind} {
  color: ${color};
}
.md-alert.md-alert-${kind} .md-alert-text-${kind}::before {
  content: "";
  display: inline-block;
  width: 18px;
  height: 18px;
  margin-right: 7px;
  vertical-align: -3px;
  background: url("${uri}") center / contain no-repeat;
}
.md-alert.md-alert-${kind} svg.octicon {
  display: none;
}`;
    })
    .join("\n\n");

  return `/*
 * Pelagic Glass${noDots ? " Pure" : ""} (${isDark ? "Dark" : "Light"}) — Typora 1.x Theme
 * Translucent ocean slate & liquid frosted glass with multi-species shark icons.
 * Icons: Kubai Icons (MIT) by kubai087 — https://github.com/kubai087/kubai-icons
 */

:root {
  --bg-color: ${p.bg};
  --text-color: ${p.text};
  --side-bar-bg-color: ${p.chromeBg};
  --item-hover-bg-color: ${p.surfaceHover};
  --active-file-bg-color: ${p.primarySoft};
  --active-file-text-color: ${p.heading};
  --active-file-border-color: ${p.accent};
  --control-text-color: ${p.chromeText};
  --control-text-hover-color: ${p.accent};
  --primary-color: ${p.accent};
  --primary-btn-border-color: ${p.accent};
  --primary-btn-text-color: #ffffff;
  --window-border: 1px solid ${p.border};
  --select-text-bg-color: ${p.selection};
  --select-text-font-color: ${p.heading};
  --search-select-bg-color: ${p.accent};
  --search-select-text-color: #ffffff;
  --md-char-color: ${p.syntaxMarker};
  --meta-content-color: ${p.muted};
  --rawblock-edit-panel-bd: ${p.surface};
  --monospace: ${typo.monoFont};
  --kubai-surface: ${p.surface};
  --kubai-surface-elevated: ${p.surfaceElevated};
  --kubai-border: ${p.border};
  --kubai-border-strong: ${p.borderStrong};
  --kubai-muted: ${p.muted};
  --kubai-subtle: ${p.subtle};
  --kubai-link: ${p.link};
  --kubai-code-bg: ${p.codeBg};
  --kubai-inline-code-bg: ${p.inlineCodeBg};
  --kubai-inline-code-text: ${p.inlineCodeText};
  --kubai-highlight: ${p.highlight};
  --kubai-shadow: ${p.chromeShadow};${noDots ? "" : `\n  --kubai-dot-grid: ${p.dotGrid};`}
  --kubai-glass-bg: ${p.glass.bg};
  --kubai-glass-bg-strong: ${p.glass.bgStrong};
  --kubai-glass-chrome: ${p.glass.chromeBg};
  --kubai-glass-border: ${p.glass.border};
  --kubai-glass-specular-top: ${p.glass.specularTop};
  --kubai-glass-specular-bottom: ${p.glass.specularBottom};
  --kubai-glass-shadow: ${p.glass.shadow};
  --kubai-glass-blur: ${p.glass.blur};
  --kubai-glass-saturate: ${p.glass.saturate};
  --kubai-glass-sheen: ${p.glass.sheen};
  --kubai-glass-hairline: ${p.glass.outerHairline};
}

html,
body {
  background-color: var(--bg-color);
  background-image: ${p.glass.ambient};
  background-attachment: fixed;
  color: var(--text-color);
  font-family: ${typo.readingFont};
  font-size: ${typo.fontSize};
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
${noDots ? "" : `
body::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background: url("${watermarkUri}") center / cover no-repeat;
}`}

/* Writing Canvas (Floating Frosted Glass Sheet) */
#write {
  position: relative;
  z-index: 1;
  max-width: ${typo.contentWidth};
  margin: 22px auto 64px;
  padding: 40px 44px 88px;
  background-color: var(--kubai-glass-bg-strong);
  background-image: var(--kubai-glass-sheen);
  -webkit-backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  border: 1px solid var(--kubai-glass-border);
  border-radius: 16px;
  box-shadow: var(--kubai-glass-shadow), 0 0 0 1px var(--kubai-glass-hairline), inset 0 1px 0 var(--kubai-glass-specular-top);
  line-height: ${typo.lineHeight};
  color: var(--text-color);
  font-feature-settings: "cv02", "cv03", "cv04", "cv11";
  word-break: break-word;
}

#write > p:first-child,
#write > h1:first-child {
  margin-top: 0;
}

p {
  margin: 0 0 ${typo.paragraphSpacing};
}

/* Headings */
h1, h2, h3, h4, h5, h6 {
  font-family: ${typo.headingFont};
  color: ${p.heading};
  font-weight: 650;
  line-height: 1.35;
  letter-spacing: -0.015em;
  margin-top: 1.65em;
  margin-bottom: 0.65em;
}

h1 {
  font-size: 1.9em;
  padding-bottom: 0.38em;
  border-bottom: 1px solid var(--kubai-border);
}

h2 {
  font-size: 1.46em;
  padding-bottom: 0.28em;
  border-bottom: 1px solid ${hexWithAlpha(p.border, 0.7)};
}

h3 { font-size: 1.22em; }
h4 { font-size: 1.06em; color: ${p.primary}; }
h5 { font-size: 0.96em; color: var(--kubai-muted); }
h6 { font-size: 0.9em; color: var(--kubai-subtle); }

/* Links & Inline Emphasis */
a {
  color: var(--kubai-link);
  text-decoration: none;
  border-bottom: 1px solid ${hexWithAlpha(p.link, 0.35)};
  transition: border-color 140ms ease, color 140ms ease;
}

a:hover {
  color: ${p.accentHover};
  border-bottom-color: ${p.accentHover};
}

strong {
  color: ${p.heading};
  font-weight: 650;
}

mark {
  background-color: var(--kubai-highlight);
  color: ${p.heading};
  padding: 0.08em 0.3em;
  border-radius: 4px;
}

del {
  color: ${p.del};
}

kbd {
  display: inline-block;
  font-family: var(--monospace);
  font-size: 0.84em;
  line-height: 1.2;
  padding: 2px 6px;
  color: ${p.heading};
  background-color: var(--kubai-surface);
  border: 1px solid var(--kubai-border);
  border-bottom-width: 2px;
  border-radius: 5px;
}

/* Horizontal Rule */
hr {
  border: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--kubai-border-strong) 18%, var(--kubai-border-strong) 82%, transparent);
  margin: 2em 0;
}

/* Blockquote (Editorial Frosted Glass with Recessed Accent Pill) */
blockquote {
  position: relative;
  margin: 1.2em 0;
  padding: 12px 18px 12px 24px;
  background-color: var(--kubai-glass-bg);
  background-image: var(--kubai-glass-sheen);
  -webkit-backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  border: 1px solid var(--kubai-glass-border);
  border-radius: ${typo.radiusMd};
  box-shadow: var(--kubai-glass-shadow), 0 0 0 1px var(--kubai-glass-hairline), inset 0 1px 0 var(--kubai-glass-specular-top), inset 0 -1px 0 var(--kubai-glass-specular-bottom);
  color: var(--kubai-muted);
}

blockquote::before {
  content: "";
  position: absolute;
  left: 10px;
  top: 12px;
  bottom: 12px;
  width: 3px;
  border-radius: 99px;
  background-color: ${p.primary};
  opacity: 0.72;
}

blockquote > p:last-child {
  margin-bottom: 0;
}

/* Lists & Kubai Checkboxes */
ul, ol {
  padding-left: 1.65em;
  margin: 0.6em 0 1.1em;
}

li {
  margin: 0.3em 0;
}

li > p {
  margin-bottom: 0.4em;
}

.task-list-item {
  list-style-type: none;
  padding-left: 0.2em;
}

.task-list-item input[type="checkbox"] {
  -webkit-appearance: none;
  appearance: none;
  width: 17px;
  height: 17px;
  margin-left: -1.45em;
  margin-right: 0.45em;
  vertical-align: -3px;
  border-radius: 5px;
  border: 1.5px solid var(--kubai-border-strong);
  background-color: var(--bg-color);
  cursor: pointer;
  transition: border-color 150ms ease, background-color 150ms ease, transform 150ms ease;
}

.task-list-item input[type="checkbox"]:hover {
  border-color: ${p.accent};
}

.task-list-item input[type="checkbox"]:checked {
  border-color: transparent;
  background: url("${checkUri}") center / 18px 18px no-repeat;
}

.task-list-done {
  color: var(--kubai-muted);
  text-decoration: line-through;
  text-decoration-color: var(--kubai-border-strong);
}

/* Inline Code & Fenced Code Blocks */
code, tt {
  font-family: var(--monospace);
  font-size: 0.88em;
  padding: 0.14em 0.42em;
  border-radius: 5px;
  background-color: var(--kubai-inline-code-bg);
  color: var(--kubai-inline-code-text);
  border: 1px solid ${hexWithAlpha(p.border, 0.7)};
}

.md-fences,
pre.md-fences {
  font-family: var(--monospace);
  font-size: ${typo.monoSize};
  line-height: 1.62;
  background-color: var(--kubai-glass-bg);
  background-image: ${noDots ? "var(--kubai-glass-sheen)" : "radial-gradient(circle, var(--kubai-dot-grid) 1px, transparent 1px)"};
  background-size: ${noDots ? "100% 100%" : "18px 18px"};
  -webkit-backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  color: var(--text-color);
  border: 1px solid var(--kubai-glass-border);
  border-radius: ${typo.radiusMd};
  padding: 14px 18px;
  margin: 1.25em 0;
  box-shadow: var(--kubai-glass-shadow), inset 0 1px 0 var(--kubai-glass-specular-top), inset 0 -1px 0 var(--kubai-glass-specular-bottom);
}

.code-tooltip {
  background-color: var(--kubai-glass-bg-strong);
  -webkit-backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  border: 1px solid var(--kubai-glass-border);
  border-radius: ${typo.radiusSm};
  box-shadow: var(--kubai-glass-shadow), inset 0 1px 0 var(--kubai-glass-specular-top);
}

/* Tables (Frosted Slate Glass Plate) */
table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 1.4em 0;
  background-color: var(--kubai-glass-bg);
  -webkit-backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  border: 1px solid var(--kubai-glass-border);
  border-radius: ${typo.radiusMd};
  overflow: hidden;
  font-size: 0.94em;
  box-shadow: var(--kubai-glass-shadow), inset 0 1px 0 var(--kubai-glass-specular-top), inset 0 -1px 0 var(--kubai-glass-specular-bottom);
}

thead tr {
  background-color: var(--kubai-surface-elevated);
}

th, td {
  padding: 10px 14px;
  text-align: left;
  border-bottom: 1px solid var(--kubai-border);
  border-right: 1px solid ${hexWithAlpha(p.border, 0.65)};
}

th:last-child, td:last-child {
  border-right: 0;
}

tbody tr:last-child td {
  border-bottom: 0;
}

tbody tr:nth-child(even) {
  background-color: ${hexWithAlpha(p.surface, 0.55)};
}

th {
  font-weight: 600;
  color: ${p.heading};
}

/* Images */
#write img {
  border-radius: ${typo.radiusMd};
  border: 1px solid var(--kubai-border);
  box-shadow: 0 4px 16px var(--kubai-shadow);
}

/* GitHub-Style Alerts: Static Aligned Dot Rail + Borderless Header + Hover Sheen */
.md-alert {
  position: relative;
  overflow: visible;
  margin: 18px 0;
  padding: ${noDots ? "16px 22px" : "16px 22px 16px 38px"};
  background-image: var(--kubai-glass-sheen);
  -webkit-backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  border: 1px solid var(--kubai-glass-border);
  border-radius: ${typo.radiusMd};
  box-shadow: var(--kubai-glass-shadow), 0 0 0 1px var(--kubai-glass-hairline), inset 0 1px 0 var(--kubai-glass-specular-top);
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease, border-color 220ms ease;
}

.md-alert:hover {
  transform: translateY(-1px);
  box-shadow: var(--kubai-glass-shadow), 0 0 0 1px var(--kubai-glass-border), inset 0 1px 0 var(--kubai-glass-specular-top);
}

${noDots ? "" : `.md-alert::before {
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
}
`}
.md-alert-text {
  display: inline-flex;
  align-items: center;
  font-weight: 650;
  font-size: 0.94em;
  line-height: 1.35;
  margin: 0 0 8px;
  padding: 0;
}

.md-alert > p:last-child {
  margin-bottom: 0;
}

${alertBlocks}

/* Sidebar & Kubai Layered File Tree Icons */
#typora-sidebar {
  background-color: var(--kubai-glass-chrome);
  background-image: ${noDots ? "var(--kubai-glass-sheen)" : "radial-gradient(circle, var(--kubai-dot-grid) 1px, transparent 1px)"};
  background-size: ${noDots ? "100% 100%" : "18px 18px"};
  -webkit-backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  backdrop-filter: blur(var(--kubai-glass-blur)) saturate(var(--kubai-glass-saturate));
  border-right: 1px solid var(--kubai-glass-border);
  box-shadow: inset -1px 0 0 var(--kubai-glass-specular-top);
  color: var(--control-text-color);
}

.sidebar-tabs {
  border-bottom: 1px solid var(--kubai-border);
}

.file-tree-node {
  border-radius: ${typo.radiusSm};
  margin: 1px 6px;
}

.file-node-content:hover {
  background-color: var(--item-hover-bg-color);
  border-radius: ${typo.radiusSm};
}

.file-tree-node.active > .file-node-background {
  background-color: var(--active-file-bg-color);
  border-left: 3px solid var(--active-file-border-color);
  box-shadow: inset 0 1px 0 var(--kubai-glass-specular-top);
}

.file-node-icon {
  display: inline-block;
  width: 17px;
  height: 17px;
  vertical-align: -3px;
  margin-right: 5px;
  color: transparent !important;
  font-size: 0 !important;
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
}

.file-node-icon.fa-folder {
  background-image: url("${folderUri}");
}

.file-tree-node.file-node-expanded > .file-node-content > .file-node-icon.fa-folder,
.file-node-icon.fa-folder-open {
  background-image: url("${folderOpenUri}");
}

.file-node-icon.fa-file-text-o,
.file-node-icon.fa-file-o {
  background-image: url("${fileUri}");
}

.outline-item:hover {
  background-color: var(--item-hover-bg-color);
  border-radius: ${typo.radiusSm};
}

.outline-item.active {
  color: ${p.accent};
  font-weight: 600;
}

/* Scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
::-webkit-scrollbar-thumb {
  background: ${hexWithAlpha(p.subtle, 0.4)};
  border-radius: 99px;
}
::-webkit-scrollbar-thumb:hover {
  background: ${hexWithAlpha(p.muted, 0.65)};
}

@media print {
  html, body, #write {
    background: #ffffff !important;
    color: #1b2432 !important;
    max-width: 100%;
    padding: 0;
  }
}
`;
}

export function hexWithAlpha(hex, alpha) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

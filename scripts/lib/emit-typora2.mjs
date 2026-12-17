import { hexWithAlpha } from "./emit-typora1.mjs";

/**
 * Emit Typora 2.0 theme folder contents (theme.toml + decorative theme.css)
 * strictly conforming to schemas/typora-theme-1.json.
 */
export function buildTypora2Theme({ mode, palette, typo, iconMap, calloutCraftMap, watermarkUri, noDots = false }) {
  const p = palette[mode];
  const isDark = mode === "dark";
  const themeName = isDark
    ? (noDots ? "Pelagic Glass Dark Pure" : "Pelagic Glass Dark")
    : (noDots ? "Pelagic Glass Pure" : "Pelagic Glass");
  const pickUri = (key) => (isDark ? iconMap[key].darkUri : iconMap[key].lightUri);

  const toml = `#:schema https://docs.typora.io/schema/theme-1.json
name = "${themeName}"
color-scheme = "${mode}"
author = "${palette.author}"
version = "${palette.version}"
description = "${palette.description}"
css = "theme.css"

[vars]
body-font = '${typo.readingFont.replace(/'/g, "")}'
heading-font = '${typo.headingFont.replace(/'/g, "")}'
mono-font = '${typo.monoFont.replace(/'/g, "")}'
font-size = "${typo.fontSize}"
line-height = ${typo.lineHeight}
content-width = "${typo.contentWidth}"
paragraph-spacing = "${typo.paragraphSpacing}"
text-align = "left"

bg = "${p.bg}"
text = "${p.text}"
heading = "${p.heading}"
muted = "${p.muted}"
accent = "${p.accent}"
link = "${p.link}"
syntax-marker = "${p.syntaxMarker}"
surface = "${p.surface}"
surface-hover = "${p.surfaceHover}"
code-bg = "${p.codeBg}"
inline-code-bg = "${p.inlineCodeBg}"
border = "${p.border}"
highlight = "${p.highlight}"
selection = "${p.selection}"
block-selection = "${p.blockSelection}"
caret = "${p.caret}"
del = "${p.del}"
placeholder = "${p.subtle}"

alert-note = "${p.callouts.note}"
alert-tip = "${p.callouts.tip}"
alert-important = "${p.callouts.example}"
alert-warning = "${p.callouts.warning}"
alert-caution = "${p.callouts.danger}"

[elements.h1]
size = "1.9em"
weight = 650
color = "$heading"
letter-spacing = "-0.015em"
rule = "below"
rule-color = "$border"

[elements.h2]
size = "1.46em"
weight = 650
color = "$heading"
letter-spacing = "-0.01em"
rule = "below"
rule-color = "$border"

[elements.h3]
size = "1.22em"
weight = 620
color = "$heading"

[elements.h4]
size = "1.06em"
weight = 600
color = "${p.primary}"

[elements.blockquote]
style = "bar"
bar-width = "3px"
bar-color = "${p.primary}"
color = "$muted"
bg = "$surface"

[elements.code-block]
style = "card"
bg = "$code-bg"
color = "$text"
border = "$border"
radius = "${typo.radiusMd}"
font-size = "${typo.monoSize}"

[elements.inline-code]
bg = "$inline-code-bg"
color = "${p.inlineCodeText}"
border = "$border"
radius = "5px"

[elements.table]
style = "card"
border = "$border"
header-bg = "$surface"
stripe = "${hexWithAlpha(p.surface, 0.55)}"

[elements.link]
color = "$link"
underline = "hover"

[elements.list]
bullet = "disc"
marker-color = "$accent"

[elements.hr]
color = "$border"
thickness = "1px"

[chrome]
window-bg = "${p.chromeBg}"
window-glass = "${p.glass.chromeBg}"
sidebar-bg = "${p.glass.chromeBg}"
page-bg = "${p.bg}"
text = "${p.chromeText}"
text-muted = "${p.muted}"
text-faint = "${p.subtle}"
divider = "${p.glass.border}"
divider-width = "1px"
border = "${p.glass.border}"
accent = "${p.accent}"
hover-bg = "${p.surfaceHover}"
active-bg = "${p.primarySoft}"
panel-bg = "${p.glass.bgStrong}"
panel-border = "${p.glass.border}"
tree-fg = "${p.chromeText}"
tree-dir-fg = "${p.heading}"
tree-icon = "${p.iconPrimary}"
tree-selected-bg = "${p.primarySoft}"
tree-selected-fg = "${p.heading}"
tree-selected-radius = "8px"
tree-selected-shadow = "sm"
surface-radius = "${typo.radiusMd}"
surface-shadow = "md"
surface-border = "${p.glass.outerHairline}"
surface-inset = "8px"
surface-gap = "8px"
`;

  const alertCss = [
    ["note", "callout:note", "note"],
    ["tip", "callout:tip", "tip"],
    ["important", "callout:important", "important"],
    ["warning", "callout:warning", "warning"],
    ["caution", "callout:caution", "caution"],
  ]
    .map(([kind, mapKey, craftKey]) => {
      const uri = pickUri(mapKey);
      const craft = isDark ? calloutCraftMap[craftKey].dark : calloutCraftMap[craftKey].light;
      const tintHex = isDark ? calloutCraftMap[craftKey].darkColor : calloutCraftMap[craftKey].lightColor;
      const craftBlock = noDots
        ? `html[data-appearance="${mode}"] .ty-document .md-alert-${kind} {
  background-image: linear-gradient(125deg, ${hexWithAlpha(tintHex, isDark ? 0.14 : 0.08)} 0%, transparent 48%), ${p.glass.sheen};
}`
        : `html[data-appearance="${mode}"] .ty-document .md-alert-${kind}::before {
  background-image: url("${craft.staticDotUri}");
}`;
      return `${craftBlock}
html[data-appearance="${mode}"] .ty-document .md-alert-${kind} .md-alert-title::before {
  content: "";
  display: inline-block;
  width: 18px;
  height: 18px;
  margin-right: 7px;
  vertical-align: -3px;
  background: url("${uri}") center / contain no-repeat;
}`;
    })
    .join("\n\n");

  const css = `/*
 * ${themeName} — Typora 2.0 decorative stylesheet
 * Layout metrics are declared in theme.toml; this file adds optical CJK polish
 * and layered Kubai Icons alert badges.
 * Icons: Kubai Icons (MIT) by kubai087 — https://github.com/kubai087/kubai-icons
 */

html[data-appearance="${mode}"] body {
  background-image: ${p.glass.ambient};
  background-attachment: fixed;
}
${noDots ? "" : `
html[data-appearance="${mode}"] body::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background: url("${watermarkUri}") center / cover no-repeat;
}`}

html[data-appearance="${mode}"] .ty-document {
  position: relative;
  z-index: 1;
  font-feature-settings: "cv02", "cv03", "cv04", "cv11";
  -webkit-font-smoothing: antialiased;
}

html[data-appearance="${mode}"] .ty-document .md-fences {
  background-color: ${p.glass.bg};
  background-image: ${noDots ? p.glass.sheen : `radial-gradient(circle, ${p.dotGrid} 1px, transparent 1px), ${p.glass.sheen}`};
  background-size: ${noDots ? "100% 100%" : "18px 18px, 100% 100%"};
  -webkit-backdrop-filter: blur(${p.glass.blur}) saturate(${p.glass.saturate});
  backdrop-filter: blur(${p.glass.blur}) saturate(${p.glass.saturate});
  border-color: ${p.glass.border};
  box-shadow: ${p.glass.shadow}, 0 0 0 1px ${p.glass.outerHairline}, inset 0 1px 0 ${p.glass.specularTop}, inset 0 -1px 0 ${p.glass.specularBottom};
}

html[data-appearance="${mode}"] .ty-document .md-alert {
  position: relative;
  overflow: visible;
  margin-top: 18px;
  margin-bottom: 18px;
  padding: ${noDots ? "16px 22px" : "16px 22px 16px 38px"};
  background-image: ${p.glass.sheen};
  -webkit-backdrop-filter: blur(${p.glass.blur}) saturate(${p.glass.saturate});
  backdrop-filter: blur(${p.glass.blur}) saturate(${p.glass.saturate});
  border: 1px solid ${p.glass.border};
  border-radius: ${typo.radiusMd};
  box-shadow: ${p.glass.shadow}, 0 0 0 1px ${p.glass.outerHairline}, inset 0 1px 0 ${p.glass.specularTop};
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease;
}

html[data-appearance="${mode}"] .ty-document .md-alert:hover {
  transform: translateY(-1px);
  box-shadow: ${p.glass.shadow}, 0 0 0 1px ${p.glass.border}, inset 0 1px 0 ${p.glass.specularTop};
}

${noDots ? "" : `html[data-appearance="${mode}"] .ty-document .md-alert::before {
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
html[data-appearance="${mode}"] .ty-document .md-alert .md-alert-title {
  display: inline-flex;
  align-items: center;
  font-weight: 650;
  font-size: 0.94em;
  line-height: 1.35;
  margin: 0 0 8px;
  padding: 0;
}

html[data-appearance="${mode}"] .ty-document .md-alert > p:last-child {
  margin-bottom: 0;
}

html[data-appearance="${mode}"] .ty-document .md-blockquote {
  position: relative;
  padding: 12px 18px 12px 24px;
  background-color: ${p.glass.bg};
  background-image: ${p.glass.sheen};
  -webkit-backdrop-filter: blur(${p.glass.blur}) saturate(${p.glass.saturate});
  backdrop-filter: blur(${p.glass.blur}) saturate(${p.glass.saturate});
  border: 1px solid ${p.glass.border};
  border-radius: ${typo.radiusMd};
  box-shadow: ${p.glass.shadow}, 0 0 0 1px ${p.glass.outerHairline}, inset 0 1px 0 ${p.glass.specularTop}, inset 0 -1px 0 ${p.glass.specularBottom};
}

html[data-appearance="${mode}"] .ty-document .md-blockquote::before {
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

html[data-appearance="${mode}"] .ty-document .md-table {
  background-color: ${p.glass.bg};
  -webkit-backdrop-filter: blur(${p.glass.blur}) saturate(${p.glass.saturate});
  backdrop-filter: blur(${p.glass.blur}) saturate(${p.glass.saturate});
  border-color: ${p.glass.border};
  box-shadow: ${p.glass.shadow}, 0 0 0 1px ${p.glass.outerHairline}, inset 0 1px 0 ${p.glass.specularTop}, inset 0 -1px 0 ${p.glass.specularBottom};
}

${alertCss}
`;

  return { toml, css };
}

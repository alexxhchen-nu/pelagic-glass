import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  SHARK_SPECIES,
  SHARK_SPECIES_KEYS,
  renderSharkSvg,
} from "../packages/shark-icons/catalog.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outDir = path.join(rootDir, "assets", "readme");

const palette = JSON.parse(
  fs.readFileSync(path.join(rootDir, "tokens", "palette.json"), "utf8")
);
const iconsConfig = JSON.parse(
  fs.readFileSync(path.join(rootDir, "tokens", "icons.json"), "utf8")
);

const SANS =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Noto Sans SC', sans-serif";
const MONO =
  "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

const LIGHT = {
  bg: "#E6EDF6",
  bgDeep: "#D3E0F0",
  card: "#FFFFFF",
  cardAlpha: "0.84",
  border: "#BAC8D9",
  ink: "#0E1622",
  muted: "#536278",
};

const DARK = {
  bg: "#111824",
  bgDeep: "#182336",
  card: "#1C2638",
  cardAlpha: "0.90",
  border: "#324563",
  ink: "#E4ECF6",
  muted: "#9BAAC0",
};

function speciesHex(key, dark = false) {
  const sp = (palette.sharks || SHARK_SPECIES)[key] || SHARK_SPECIES.blue;
  return dark ? sp.dark : sp.light;
}

/**
 * Extract pure deterministic vector innards (gradients + paths) from catalog.ts
 * with any <filter> stripped for strict GitHub SVG sanitizer safety.
 */
function sharkInnerMarkup(pose, species, { dark = false, uid = "s" } = {}) {
  const color = speciesHex(species, dark);
  const raw = renderSharkSvg(pose, { size: 24, color, uid });
  const withoutOuter = raw
    .replace(/^<svg[^>]*>/i, "")
    .replace(/<\/svg>\s*$/i, "")
    .replace(/<filter\b[^>]*>[\s\S]*?<\/filter>/gi, "")
    .replace(/\sfilter="url\([^"]*\)"/gi, "");
  return withoutOuter;
}

function sharkGroup(pose, species, { x = 0, y = 0, size = 24, dark = false, uid }) {
  const scale = (size / 31).toFixed(4);
  const inner = sharkInnerMarkup(pose, species, { dark, uid });
  return `<g transform="translate(${x} ${y}) scale(${scale})">${inner}</g>`;
}

function wrapSvg({ width, height, viewBox, title, desc, body }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${viewBox || `0 0 ${width} ${height}`}" role="img" aria-labelledby="t d" fill="none">
  <title id="t">${title}</title>
  <desc id="d">${desc}</desc>
${body}
</svg>\n`;
}

function writeSvg(filename, content) {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, filename), content, "utf8");
}

function dotRailGroup(x, yStart, count, step, color) {
  const circles = [];
  for (let i = 0; i < count; i++) {
    const op = (0.95 - i * (0.72 / Math.max(1, count - 1))).toFixed(2);
    circles.push(`<circle cx="${x}" cy="${yStart + i * step}" r="2.2" fill="${color}" fill-opacity="${op}"/>`);
  }
  return circles.join("");
}

function diagonalSharkSilhouette({ cx, cy, scale, angle, color, opacity, dotId }) {
  return `<g transform="translate(${cx} ${cy}) rotate(${angle}) scale(${scale})" opacity="${opacity}">
    <defs>
      <pattern id="${dotId}" width="12" height="12" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r="3.4" fill="${color}"/>
      </pattern>
    </defs>
    <g fill="url(#${dotId})">
      <path d="M135 0 C104 -32 45 -40 -14 -24 C-60 -14 -92 -8 -116 0 C-92 8 -60 14 -14 24 C45 40 104 32 135 0 Z"/>
      <path d="M32 -14 Q6 -74 -44 -92 Q-26 -42 -14 -18 Z"/>
      <path d="M32 14 Q6 74 -44 92 Q-26 42 -14 18 Z"/>
      <path d="M-108 0 Q-146 -42 -176 -60 Q-148 -18 -136 0 Q-148 18 -172 54 Q-142 36 -108 0 Z"/>
    </g>
  </g>`;
}

function buildPelagicMarkSvg() {
  const blue = speciesHex("blue", false);
  const reef = speciesHex("reef", false);
  return wrapSvg({
    width: 128,
    height: 128,
    title: "Pelagic Glass emblem",
    desc: "Rounded ocean-slate liquid glass emblem with layered breach shark icon.",
    body: `  <defs>
    <linearGradient id="mk-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#EEF4FB"/>
      <stop offset="1" stop-color="#C8DAF0"/>
    </linearGradient>
    <linearGradient id="mk-sheen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="0.55" stop-color="#FFFFFF" stop-opacity="0.08"/>
      <stop offset="1" stop-color="${blue}" stop-opacity="0.10"/>
    </linearGradient>
    <pattern id="mk-dots" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="6" cy="6" r="1.2" fill="${blue}" fill-opacity="0.20"/>
    </pattern>
  </defs>
  <rect x="4" y="4" width="120" height="120" rx="28" fill="url(#mk-bg)" stroke="#AFC3DC" stroke-width="1.5"/>
  <rect x="10" y="10" width="108" height="108" rx="23" fill="url(#mk-dots)"/>
  <rect x="10" y="10" width="108" height="108" rx="23" fill="url(#mk-sheen)" stroke="#FFFFFF" stroke-opacity="0.88" stroke-width="1.2"/>
  <circle cx="96" cy="30" r="5" fill="${reef}" fill-opacity="0.28"/>
  <circle cx="103" cy="40" r="3" fill="${blue}" fill-opacity="0.32"/>
  ${sharkGroup("shark-breach", "blue", { x: 24, y: 26, size: 80, uid: "mk" })}`,
  });
}

function buildHeroSvg() {
  const bL = speciesHex("blue", false);
  const rL = speciesHex("reef", false);
  const aL = speciesHex("amber", false);
  const iD = speciesHex("indigo", true);
  const cD = speciesHex("coral", true);
  const bD = speciesHex("blue", true);

  const speciesPositions = [52, 224, 388, 596, 804, 1004];
  const speciesRibbon = SHARK_SPECIES_KEYS.map((spKey, idx) => {
    const x = speciesPositions[idx];
    const hex = speciesHex(spKey, false);
    const meta = (palette.sharks || SHARK_SPECIES)[spKey];
    const poses = ["shark-doc", "shark-fin", "shark-jaws", "shark-tooth", "shark-breach", "shark-sleep"];
    return `  <g transform="translate(${x} 348)">
    ${sharkGroup(poses[idx], spKey, { x: 0, y: 3, size: 28, uid: `hsp${idx}` })}
    <text x="34" y="23" font-family="${SANS}" font-size="18" font-weight="600" fill="${hex}">${meta.name}</text>
  </g>`;
  }).join("\n");

  return wrapSvg({
    width: 1200,
    height: 416,
    title: "Pelagic Glass Light and Dark Liquid Glass Showcase",
    desc: "Side-by-side comparison of Light Standard with fade dot-rails and Dark Pure Glass zero-dots callouts plus all 6 pelagic shark species.",
    body: `  <defs>
    <clipPath id="hero-clip">
      <rect x="0" y="0" width="1200" height="416" rx="22"/>
    </clipPath>
    <clipPath id="hero-left">
      <rect x="0" y="0" width="600" height="332"/>
    </clipPath>
    <clipPath id="hero-right">
      <rect x="600" y="0" width="600" height="332"/>
    </clipPath>
    <linearGradient id="h-lbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#EDF3FA"/>
      <stop offset="1" stop-color="#D4E2F2"/>
    </linearGradient>
    <linearGradient id="h-dbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#111824"/>
      <stop offset="1" stop-color="#182438"/>
    </linearGradient>
    <pattern id="h-ldotgrid" width="18" height="18" patternUnits="userSpaceOnUse">
      <circle cx="9" cy="9" r="1.15" fill="${bL}" fill-opacity="0.16"/>
    </pattern>
  </defs>

  <g clip-path="url(#hero-clip)">
    <!-- Left Half: Light Standard + Dot Rails -->
    <g clip-path="url(#hero-left)">
      <rect x="0" y="0" width="600" height="332" fill="url(#h-lbg)"/>
      <rect x="0" y="0" width="600" height="332" fill="url(#h-ldotgrid)"/>
      ${diagonalSharkSilhouette({ cx: 290, cy: 175, scale: 1.15, angle: -24, color: bL, opacity: "0.14", dotId: "hdl" })}

      <text x="38" y="42" font-family="${MONO}" font-size="18" font-weight="600" fill="${bL}">LIGHT #E6EDF6 · STANDARD + DOTS</text>

      <!-- Card 1: NOTE -->
      <rect x="36" y="60" width="528" height="78" rx="14" fill="#FFFFFF" fill-opacity="0.82" stroke="#FFFFFF" stroke-width="1.4"/>
      ${dotRailGroup(54, 79, 5, 10, bL)}
      ${sharkGroup("shark-doc", "blue", { x: 74, y: 74, size: 24, uid: "hl1" })}
      <text x="108" y="92" font-family="${SANS}" font-size="20" font-weight="700" fill="${bL}">NOTE · Blue Shark</text>
      <text x="74" y="121" font-family="${SANS}" font-size="18" fill="${LIGHT.muted}">Diagonal shark watermark refracted under frosted glass.</text>

      <!-- Card 2: TIP -->
      <rect x="36" y="150" width="528" height="78" rx="14" fill="#FFFFFF" fill-opacity="0.82" stroke="#FFFFFF" stroke-width="1.4"/>
      ${dotRailGroup(54, 169, 5, 10, rL)}
      ${sharkGroup("shark-fin", "reef", { x: 74, y: 164, size: 24, uid: "hl2" })}
      <text x="108" y="182" font-family="${SANS}" font-size="20" font-weight="700" fill="${rL}">TIP · Reef Jade</text>
      <text x="74" y="211" font-family="${SANS}" font-size="18" fill="${LIGHT.muted}">28 official Obsidian callouts with fade-cascade dot rails.</text>

      <!-- Card 3: WARNING -->
      <rect x="36" y="240" width="528" height="76" rx="14" fill="#FFFFFF" fill-opacity="0.82" stroke="#FFFFFF" stroke-width="1.4"/>
      ${dotRailGroup(54, 259, 5, 10, aL)}
      ${sharkGroup("shark-jaws", "amber", { x: 74, y: 254, size: 24, uid: "hl3" })}
      <text x="108" y="272" font-family="${SANS}" font-size="20" font-weight="700" fill="${aL}">WARNING · Leopard Amber</text>
      <text x="74" y="301" font-family="${SANS}" font-size="18" fill="${LIGHT.muted}">Optical glass sheen + ANKS V2.2 folder icon taxonomy.</text>
    </g>

    <!-- Right Half: Dark Pure Glass Zero-Dots -->
    <g clip-path="url(#hero-right)">
      <rect x="600" y="0" width="600" height="332" fill="url(#h-dbg)"/>
      ${diagonalSharkSilhouette({ cx: 920, cy: 170, scale: 1.15, angle: -24, color: bD, opacity: "0.14", dotId: "hdd" })}

      <text x="638" y="42" font-family="${MONO}" font-size="18" font-weight="600" fill="${bD}">DARK #111824 · PURE GLASS (ZERO-DOTS)</text>

      <!-- Card 1: IMPORTANT -->
      <rect x="636" y="60" width="528" height="92" rx="14" fill="#1C283C" fill-opacity="0.90" stroke="#394E6E" stroke-width="1.2"/>
      ${sharkGroup("shark-breach", "indigo", { x: 660, y: 76, size: 26, dark: true, uid: "hd1" })}
      <text x="696" y="96" font-family="${SANS}" font-size="20" font-weight="700" fill="${iD}">IMPORTANT · Whale Indigo</text>
      <text x="660" y="130" font-family="${SANS}" font-size="18" fill="${DARK.muted}">Pure Glass edition: directional tint, zero dot texture.</text>

      <!-- Card 2: DANGER -->
      <rect x="636" y="166" width="528" height="92" rx="14" fill="#1F283A" fill-opacity="0.90" stroke="#533D4D" stroke-width="1.2"/>
      ${sharkGroup("shark-jaws", "coral", { x: 660, y: 182, size: 26, dark: true, uid: "hd2" })}
      <text x="696" y="202" font-family="${SANS}" font-size="20" font-weight="700" fill="${cD}">DANGER · Coral Crimson</text>
      <text x="660" y="236" font-family="${SANS}" font-size="18" fill="${DARK.muted}">CSS fallback hands off cleanly to live hover motion.</text>

      <!-- Dots Engine Status Pulse Strip -->
      <rect x="636" y="272" width="528" height="44" rx="12" fill="#182234" stroke="#2F4260" stroke-width="1.2"/>
      <circle cx="662" cy="294" r="3" fill="${bD}" fill-opacity="0.9"/>
      <circle cx="672" cy="294" r="2.2" fill="${bD}" fill-opacity="0.55"/>
      <circle cx="682" cy="294" r="2.8" fill="${speciesHex("reef", true)}" fill-opacity="0.85"/>
      <text x="700" y="300" font-family="${MONO}" font-size="18" fill="${DARK.ink}">Dots Engine Pulse · Idle -&gt; Writing -&gt; Saved</text>
    </g>

    <!-- Vertical Center Seam -->
    <line x1="600" y1="0" x2="600" y2="332" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="1.5"/>

    <!-- Bottom 6-Species Strip -->
    <rect x="0" y="332" width="1200" height="84" fill="#F4F8FD"/>
    <line x1="0" y1="332" x2="1200" y2="332" stroke="${LIGHT.border}" stroke-width="1.2"/>
${speciesRibbon}
  </g>
  <rect x="1" y="1" width="1198" height="414" rx="22" stroke="${LIGHT.border}" stroke-width="1.5"/>`,
  });
}

function cardFrame(titleBg, body) {
  return `<rect x="1" y="1" width="398" height="238" rx="18" fill="${titleBg || "#EDF3FA"}" stroke="${LIGHT.border}" stroke-width="1.5"/>
${body}`;
}

function buildIdea01Svg() {
  const bL = speciesHex("blue", false);
  return wrapSvg({
    width: 400,
    height: 240,
    title: "01 Liquid Frosted Glass Layers",
    desc: "Three translucent depth plates from ocean canvas to frosted Markdown card with 1px specular border.",
    body: cardFrame(
      "#E6EDF6",
      `  <defs>
    <linearGradient id="i1-g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0.62"/>
    </linearGradient>
  </defs>
  ${diagonalSharkSilhouette({ cx: 295, cy: 130, scale: 0.72, angle: -24, color: bL, opacity: "0.18", dotId: "i1d" })}
  <rect x="34" y="30" width="248" height="122" rx="14" fill="#DCE6F3" stroke="#BAC9DC" stroke-width="1.4"/>
  <text x="52" y="58" font-family="${MONO}" font-size="16" font-weight="600" fill="${LIGHT.muted}">1 · OCEAN CANVAS #E6EDF6</text>
  <rect x="64" y="68" width="256" height="122" rx="14" fill="url(#i1-g)" stroke="#FFFFFF" stroke-width="1.6"/>
  <text x="84" y="98" font-family="${MONO}" font-size="16" font-weight="600" fill="${bL}">2 · GLASS BLUR 22PX</text>
  <rect x="96" y="108" width="270" height="104" rx="14" fill="#FFFFFF" fill-opacity="0.94" stroke="${bL}" stroke-opacity="0.32" stroke-width="1.4"/>
  ${sharkGroup("shark-fin", "blue", { x: 116, y: 126, size: 28, uid: "i1s" })}
  <text x="154" y="148" font-family="${SANS}" font-size="18" font-weight="700" fill="${LIGHT.ink}">1px Specular Edge</text>
  <text x="116" y="186" font-family="${SANS}" font-size="16" fill="${LIGHT.muted}">Soft refraction over dark &amp; light</text>`
    ),
  });
}

function buildIdea02Svg() {
  const cells = [
    ["shark-folder-open", "reef", "Folder"],
    ["shark-fin", "blue", "Fin"],
    ["shark-breach", "indigo", "Breach"],
    ["shark-sonar", "amber", "Sonar"],
    ["shark-jaws", "coral", "Jaws"],
    ["shark-hammer", "silver", "Hammer"],
  ];
  const grid = cells
    .map(([pose, sp, label], i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 28 + col * 118;
      const y = 32 + row * 94;
      const hex = speciesHex(sp, false);
      return `  <rect x="${x}" y="${y}" width="106" height="82" rx="12" fill="#FFFFFF" stroke="${LIGHT.border}" stroke-width="1.2"/>
  ${sharkGroup(pose, sp, { x: x + 37, y: y + 12, size: 32, uid: `i2s${i}` })}
  <text x="${x + 53}" y="${y + 67}" text-anchor="middle" font-family="${MONO}" font-size="15" font-weight="600" fill="${hex}">${label}</text>`;
    })
    .join("\n");

  return wrapSvg({
    width: 400,
    height: 240,
    title: "02 Pelagic Shark Taxonomy",
    desc: "Twelve Kubai-layered shark poses mapped across six pelagic species colors.",
    body: cardFrame("#EDF3FA", grid),
  });
}

function buildIdea03Svg() {
  const bL = speciesHex("blue", false);
  const rL = speciesHex("reef", false);
  return wrapSvg({
    width: 400,
    height: 240,
    title: "03 Standard vs Pure Glass Variants",
    desc: "Side-by-side comparison of Standard edition with dot matrix versus Pure Glass zero-dots edition.",
    body: cardFrame(
      "#E6EDF6",
      `  <defs>
    <pattern id="i3-dots" width="14" height="14" patternUnits="userSpaceOnUse">
      <circle cx="7" cy="7" r="1.3" fill="${bL}" fill-opacity="0.28"/>
    </pattern>
  </defs>
  <rect x="22" y="28" width="170" height="184" rx="14" fill="#FFFFFF" fill-opacity="0.88" stroke="${LIGHT.border}" stroke-width="1.3"/>
  <rect x="22" y="28" width="170" height="184" rx="14" fill="url(#i3-dots)"/>
  ${dotRailGroup(40, 88, 5, 11, bL)}
  <text x="40" y="60" font-family="${MONO}" font-size="16" font-weight="700" fill="${bL}">STANDARD</text>
  <text x="54" y="102" font-family="${SANS}" font-size="16" font-weight="600" fill="${LIGHT.ink}">Dot Grid</text>
  <text x="54" y="128" font-family="${SANS}" font-size="15" fill="${LIGHT.muted}">+ Watermark</text>
  <text x="54" y="154" font-family="${SANS}" font-size="15" fill="${LIGHT.muted}">+ Dot Rail</text>

  <rect x="208" y="28" width="170" height="184" rx="14" fill="#FFFFFF" fill-opacity="0.96" stroke="${rL}" stroke-opacity="0.45" stroke-width="1.4"/>
  <text x="226" y="60" font-family="${MONO}" font-size="16" font-weight="700" fill="${rL}">PURE (-nodots)</text>
  ${sharkGroup("shark-sleep", "reef", { x: 226, y: 80, size: 28, uid: "i3s" })}
  <text x="226" y="132" font-family="${SANS}" font-size="16" font-weight="600" fill="${LIGHT.ink}">Zero Dots</text>
  <text x="226" y="158" font-family="${SANS}" font-size="15" fill="${LIGHT.muted}">Clean Tint</text>
  <text x="226" y="184" font-family="${SANS}" font-size="15" fill="${LIGHT.muted}">Pure Frosted</text>`
    ),
  });
}

function buildIdea04Svg() {
  const rL = speciesHex("reef", false);
  const iL = speciesHex("indigo", false);
  const cL = speciesHex("coral", false);
  const rows = [
    ["TIP · hint / success", "shark-fin", "reef", rL, 26],
    ["IMPORTANT · example", "shark-breach", "indigo", iL, 92],
    ["DANGER · caution / bug", "shark-jaws", "coral", cL, 158],
  ];
  const cards = rows
    .map(([title, pose, sp, hex, y], idx) => {
      return `  <rect x="24" y="${y}" width="352" height="54" rx="12" fill="#FFFFFF" fill-opacity="0.92" stroke="${LIGHT.border}" stroke-width="1.2"/>
  ${dotRailGroup(42, y + 12, 4, 9, hex)}
  ${sharkGroup(pose, sp, { x: 56, y: y + 14, size: 24, uid: `i4s${idx}` })}
  <text x="90" y="${y + 33}" font-family="${SANS}" font-size="16" font-weight="700" fill="${hex}">${title}</text>`;
    })
    .join("\n");

  return wrapSvg({
    width: 400,
    height: 240,
    title: "04 Complete Callout Matrix",
    desc: "All 13 Obsidian callout families and 28 aliases with aligned vertical fade-dot rails and fold fin indicators.",
    body: cardFrame("#EDF3FA", cards),
  });
}

function buildIdea05Svg() {
  const bL = speciesHex("blue", false);
  const rL = speciesHex("reef", false);
  return wrapSvg({
    width: 400,
    height: 240,
    title: "05 Zero-Conflict CSS and Plugin",
    desc: "Pure CSS guards with :not(.kubai-icon) so enabling the motion plugin upgrades live SVGs cleanly without double icons.",
    body: cardFrame(
      "#E6EDF6",
      `  <rect x="24" y="28" width="352" height="72" rx="13" fill="#FFFFFF" fill-opacity="0.92" stroke="${LIGHT.border}" stroke-width="1.3"/>
  ${sharkGroup("shark-doc", "blue", { x: 40, y: 48, size: 28, uid: "i5a" })}
  <text x="78" y="60" font-family="${SANS}" font-size="17" font-weight="700" fill="${bL}">Tier 1 · Pure CSS Theme</text>
  <text x="78" y="84" font-family="${MONO}" font-size="14" fill="${LIGHT.muted}">:not(.kubai-icon) -&gt; zero setup</text>

  <path d="M200 104 V134 M192 126 L200 135 L208 126" stroke="${rL}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>

  <rect x="24" y="140" width="352" height="72" rx="13" fill="#FFFFFF" stroke="${rL}" stroke-opacity="0.55" stroke-width="1.5"/>
  ${sharkGroup("shark-breach", "reef", { x: 40, y: 160, size: 28, uid: "i5b" })}
  <text x="78" y="172" font-family="${SANS}" font-size="17" font-weight="700" fill="${rL}">Tier 2 · Companion Plugin</text>
  <text x="78" y="196" font-family="${SANS}" font-size="15" fill="${LIGHT.muted}">Hover motion + Dots Engine pulse</text>`
    ),
  });
}

function buildIdea06Svg() {
  const bL = speciesHex("blue", false);
  const rL = speciesHex("reef", false);
  const iL = speciesHex("indigo", false);
  return wrapSvg({
    width: 400,
    height: 240,
    title: "06 Single-Source Token Pipeline",
    desc: "One tokens directory builds Obsidian theme plus plugin, Typora 2.0 TOML, and Typora 1.x stylesheets.",
    body: cardFrame(
      "#EDF3FA",
      `  <rect x="24" y="62" width="124" height="116" rx="14" fill="#FFFFFF" stroke="${bL}" stroke-opacity="0.45" stroke-width="1.5"/>
  ${sharkGroup("shark-hammer", "indigo", { x: 70, y: 78, size: 30, uid: "i6t" })}
  <text x="86" y="128" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="700" fill="${iL}">tokens/</text>
  <text x="86" y="152" text-anchor="middle" font-family="${SANS}" font-size="14" fill="${LIGHT.muted}">12 x 6 Icons</text>

  <path d="M148 92 C174 92, 178 54, 202 54 M148 120 H202 M148 148 C174 148, 178 186, 202 186" stroke="${bL}" stroke-width="2" stroke-linecap="round"/>

  <rect x="204" y="28" width="174" height="50" rx="11" fill="#FFFFFF" stroke="${LIGHT.border}" stroke-width="1.3"/>
  <text x="218" y="59" font-family="${SANS}" font-size="16" font-weight="700" fill="${bL}">Obsidian + Plugin</text>

  <rect x="204" y="95" width="174" height="50" rx="11" fill="#FFFFFF" stroke="${LIGHT.border}" stroke-width="1.3"/>
  <text x="218" y="126" font-family="${SANS}" font-size="16" font-weight="700" fill="${rL}">Typora 2.0 TOML</text>

  <rect x="204" y="162" width="174" height="50" rx="11" fill="#FFFFFF" stroke="${LIGHT.border}" stroke-width="1.3"/>
  <text x="218" y="193" font-family="${SANS}" font-size="16" font-weight="700" fill="${iL}">Typora 1.x CSS</text>`
    ),
  });
}

function buildMicroIconSvg(filename, pose, species, title) {
  const hex = speciesHex(species, false);
  const svg = renderSharkSvg(pose, { size: 16, color: hex, title, uid: `mi-${species}` })
    .replace(/<filter\b[^>]*>[\s\S]*?<\/filter>/gi, "")
    .replace(/\sfilter="url\([^"]*\)"/gi, "")
    .replace(/<title>.*?<\/title>/i, `<title>${title}</title><desc>${title} icon in Kubai Shark grammar.</desc>`);
  writeSvg(filename, svg + "\n");
}

function buildArchitectureSvg() {
  const bL = speciesHex("blue", false);
  const rL = speciesHex("reef", false);
  const iL = speciesHex("indigo", false);
  const aL = speciesHex("amber", false);

  return wrapSvg({
    width: 1200,
    height: 296,
    title: "Pelagic Glass Build Pipeline Architecture",
    desc: "Single-source design tokens compile into 23 verified Obsidian, Typora 2.0, and Typora 1.x artifacts.",
    body: `  <rect x="1" y="1" width="1198" height="294" rx="20" fill="#EDF3FA" stroke="${LIGHT.border}" stroke-width="1.5"/>

  <!-- Column 1: Single Source Tokens -->
  <rect x="34" y="34" width="302" height="228" rx="16" fill="#FFFFFF" stroke="${LIGHT.border}" stroke-width="1.4"/>
  <text x="54" y="72" font-family="${MONO}" font-size="18" font-weight="700" fill="${bL}">01 · SINGLE SOURCE</text>
  <rect x="52" y="92" width="266" height="66" rx="12" fill="#F3F7FC" stroke="#D2DCE8"/>
  <text x="68" y="121" font-family="${MONO}" font-size="18" font-weight="600" fill="${LIGHT.ink}">tokens/palette.json</text>
  <text x="68" y="145" font-family="${SANS}" font-size="17" fill="${LIGHT.muted}">Light #E6EDF6 · Dark #111824</text>
  <rect x="52" y="172" width="266" height="66" rx="12" fill="#F3F7FC" stroke="#D2DCE8"/>
  <text x="68" y="201" font-family="${MONO}" font-size="18" font-weight="600" fill="${LIGHT.ink}">tokens/icons.json</text>
  <text x="68" y="225" font-family="${SANS}" font-size="17" fill="${LIGHT.muted}">28 Callouts · UI · ANKS V2.2</text>

  <path d="M336 148 H392 M382 138 L394 148 L382 158" stroke="${bL}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Column 2: Compilers -->
  <rect x="402" y="34" width="330" height="228" rx="16" fill="#FFFFFF" stroke="${iL}" stroke-opacity="0.45" stroke-width="1.5"/>
  <text x="426" y="72" font-family="${MONO}" font-size="18" font-weight="700" fill="${iL}">02 · SHARK + DOTS ENGINE</text>
  <rect x="424" y="92" width="286" height="44" rx="10" fill="#F3F7FC" stroke="#D2DCE8"/>
  <text x="442" y="121" font-family="${SANS}" font-size="18" font-weight="600" fill="${LIGHT.ink}">12 Poses x 6 Pelagic Species</text>
  <rect x="424" y="146" width="286" height="44" rx="10" fill="#F3F7FC" stroke="#D2DCE8"/>
  <text x="442" y="175" font-family="${SANS}" font-size="18" font-weight="600" fill="${LIGHT.ink}">CSS Custom-Var Deduplicator</text>
  <rect x="424" y="200" width="286" height="44" rx="10" fill="#F3F7FC" stroke="#D2DCE8"/>
  <text x="442" y="229" font-family="${SANS}" font-size="18" font-weight="600" fill="${LIGHT.ink}">Zero-React Dots + esbuild</text>

  <path d="M732 82 H800 M732 148 H800 M732 214 H800 M790 74 L801 82 L790 90 M790 140 L801 148 L790 156 M790 206 L801 214 L790 222" stroke="${rL}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Column 3: Outputs -->
  <rect x="808" y="34" width="358" height="72" rx="14" fill="#FFFFFF" stroke="${LIGHT.border}" stroke-width="1.4"/>
  ${sharkGroup("shark-breach", "blue", { x: 826, y: 53, size: 32, uid: "ar1" })}
  <text x="870" y="66" font-family="${SANS}" font-size="20" font-weight="700" fill="${bL}">Obsidian Theme + Plugin</text>
  <text x="870" y="92" font-family="${SANS}" font-size="18" fill="${LIGHT.muted}">BRAT root + Pure + 98.2 KB</text>

  <rect x="808" y="114" width="358" height="68" rx="14" fill="#FFFFFF" stroke="${LIGHT.border}" stroke-width="1.4"/>
  ${sharkGroup("shark-fin", "reef", { x: 826, y: 132, size: 32, uid: "ar2" })}
  <text x="870" y="144" font-family="${SANS}" font-size="20" font-weight="700" fill="${rL}">Typora 2.0 Themes</text>
  <text x="870" y="170" font-family="${SANS}" font-size="18" fill="${LIGHT.muted}">4 x schema-valid theme.toml</text>

  <rect x="808" y="190" width="358" height="72" rx="14" fill="#FFFFFF" stroke="${LIGHT.border}" stroke-width="1.4"/>
  ${sharkGroup("shark-doc", "amber", { x: 826, y: 209, size: 32, uid: "ar3" })}
  <text x="870" y="222" font-family="${SANS}" font-size="20" font-weight="700" fill="${aL}">Typora 1.x Stylesheets</text>
  <text x="870" y="248" font-family="${SANS}" font-size="18" fill="${LIGHT.muted}">4 x Light/Dark/Nodots CSS</text>`,
  });
}

function main() {
  writeSvg("pelagic-mark.svg", buildPelagicMarkSvg());
  writeSvg("hero.svg", buildHeroSvg());
  writeSvg("idea-01-glass.svg", buildIdea01Svg());
  writeSvg("idea-02-sharks.svg", buildIdea02Svg());
  writeSvg("idea-03-variants.svg", buildIdea03Svg());
  writeSvg("idea-04-callouts.svg", buildIdea04Svg());
  writeSvg("idea-05-fallback.svg", buildIdea05Svg());
  writeSvg("idea-06-pipeline.svg", buildIdea06Svg());
  writeSvg("architecture.svg", buildArchitectureSvg());

  buildMicroIconSvg("icon-01-glass.svg", "shark-fin", "blue", "Liquid Frosted Glass");
  buildMicroIconSvg("icon-02-sharks.svg", "shark-breach", "indigo", "Pelagic Shark Species");
  buildMicroIconSvg("icon-03-variants.svg", "shark-sleep", "silver", "Standard and Pure Editions");
  buildMicroIconSvg("icon-04-callouts.svg", "shark-sonar", "reef", "Callout Families");
  buildMicroIconSvg("icon-05-fallback.svg", "shark-circle", "amber", "Zero-Conflict Fallback");
  buildMicroIconSvg("icon-06-pipeline.svg", "shark-hammer", "coral", "Single-Source Build");

  console.log(
    `Generated 15 Pure SVG README assets in assets/readme/ (${Object.keys(iconsConfig.calloutIcons).length} callouts, ${Object.keys(iconsConfig.obsidianLucideMap).length} UI classes).`
  );
}

main();

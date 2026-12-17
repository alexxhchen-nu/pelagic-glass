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
const zhOutDir = path.join(outDir, "zh");

const palette = JSON.parse(
  fs.readFileSync(path.join(rootDir, "tokens", "palette.json"), "utf8")
);
const iconsConfig = JSON.parse(
  fs.readFileSync(path.join(rootDir, "tokens", "icons.json"), "utf8")
);

const SANS =
  "'Inter', 'HarmonyOS Sans SC', 'MiSans', 'PingFang SC', 'Noto Sans SC', 'Segoe UI', 'Microsoft YaHei UI', -apple-system, BlinkMacSystemFont, sans-serif";
const MONO =
  "'iA Writer Mono V Regular', 'iA Writer Mono', 'JetBrains Mono', 'Cascadia Code', ui-monospace, SFMono-Regular, Menlo, Consolas, 'Noto Sans SC', monospace";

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
  return raw
    .replace(/^<svg[^>]*>/i, "")
    .replace(/<\/svg>\s*$/i, "")
    .replace(/<filter\b[^>]*>[\s\S]*?<\/filter>/gi, "")
    .replace(/\sfilter="url\([^"]*\)"/gi, "");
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

function writeSvg(relPath, content) {
  const target = path.join(outDir, relPath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content, "utf8");
}

function dotRailGroup(x, yStart, count, step, color) {
  const circles = [];
  for (let i = 0; i < count; i++) {
    const op = (0.95 - i * (0.72 / Math.max(1, count - 1))).toFixed(2);
    circles.push(
      `<circle cx="${x}" cy="${yStart + i * step}" r="2.2" fill="${color}" fill-opacity="${op}"/>`
    );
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

function buildHeroSvg(lang = "en") {
  const isZh = lang === "zh";
  const bL = speciesHex("blue", false);
  const rL = speciesHex("reef", false);
  const aL = speciesHex("amber", false);
  const iD = speciesHex("indigo", true);
  const cD = speciesHex("coral", true);
  const bD = speciesHex("blue", true);

  const shortEn = {
    blue: "Blue",
    reef: "Reef",
    amber: "Amber",
    coral: "Coral",
    indigo: "Indigo",
    silver: "Silver",
  };
  const speciesPositions = [26, 220, 414, 622, 822, 1016];
  const poses = ["shark-doc", "shark-fin", "shark-jaws", "shark-tooth", "shark-breach", "shark-sleep"];
  const speciesRibbon = SHARK_SPECIES_KEYS.map((spKey, idx) => {
    const x = speciesPositions[idx];
    const hex = speciesHex(spKey, false);
    const meta = (palette.sharks || SHARK_SPECIES)[spKey];
    const label = isZh ? `${meta.zhName} ${shortEn[spKey]}` : `${shortEn[spKey]} · ${meta.zhName}`;
    return `  <g transform="translate(${x} 350)">
    ${sharkGroup(poses[idx], spKey, { x: 0, y: 3, size: 26, uid: `${lang}hsp${idx}` })}
    <text x="32" y="21" font-family="${SANS}" font-size="15.5" font-weight="600" fill="${hex}">${label}</text>
  </g>`;
  }).join("\n");

  const copy = isZh
    ? {
        title: "Pelagic Glass 浅色标准版与深色纯净玻璃中文展示",
        desc: "展示 #E6EDF6 浅色磨砂点阵渐隐竖条、#111824 深色零点阵纯净版、中英混排效果及 6 种远洋鲨鱼物种色阶。",
        lightHeader: "浅色 #E6EDF6 · 标准点阵版 · STANDARD",
        l1Title: "NOTE · 大青鲨（笔记卡片）",
        l1Body: "对角线鲨群点阵水印穿过 22px 液态磨砂玻璃自然透出。",
        l2Title: "TIP · 礁鲨青（技巧提示）",
        l2Body: "全面覆盖 28 种官方 Callout，中英混排 1.75 舒适行高。",
        l3Title: "WARNING · 豹纹琥珀（警示）",
        l3Body: "内置 ANKS V2.2 目录树图标，纯 CSS 零依赖开箱兜底。",
        darkHeader: "深色 #111824 · 零点阵纯净玻璃版 · PURE",
        d1Title: "IMPORTANT · 鲸鲨靛蓝（重要提示）",
        d1Body: "Pure Glass 零点阵纯净版：定向语义渐染，无背景点阵。",
        d2Title: "DANGER · 珊瑚红鲨（高危提示）",
        d2Body: "纯 CSS 兜底平滑交接伴侣插件，解锁分层悬停微动效。",
        pulse: "Dots Engine 写作脉搏 · 空闲 -&gt; 写作中 -&gt; 已保存",
      }
    : {
        title: "Pelagic Glass Bilingual Light and Dark Liquid Glass Showcase",
        desc: "Side-by-side bilingual English and Chinese preview of Light Standard with fade dot-rails and Dark Pure Glass zero-dots callouts plus all 6 pelagic shark species.",
        lightHeader: "LIGHT #E6EDF6 · STANDARD + DOTS · 浅色标准版",
        l1Title: "NOTE · Blue Shark 大青鲨",
        l1Body: "磨砂玻璃层叠折射底层鲨群水印 · Frosted depth.",
        l2Title: "TIP · Reef Jade 礁鲨青",
        l2Body: "28 种官方 Callout + 中英混排 1.75 舒适行高。",
        l3Title: "WARNING · Leopard Amber 豹纹琥珀",
        l3Body: "ANKS V2.2 目录语义图标 + 纯 CSS 零依赖兜底。",
        darkHeader: "DARK #111824 · PURE GLASS · 深色零点阵纯净版",
        d1Title: "IMPORTANT · Whale Indigo 鲸鲨靛蓝",
        d1Body: "Pure Glass 零点阵纯净版 · 定向色阶柔和渐染。",
        d2Title: "DANGER · Coral Crimson 珊瑚红鲨",
        d2Body: "伴侣插件热升级分层微动效 · Smooth hover motion.",
        pulse: "Dots Engine 写作脉搏 · Idle -&gt; Writing -&gt; Saved",
      };

  return wrapSvg({
    width: 1200,
    height: 416,
    title: copy.title,
    desc: copy.desc,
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

      <text x="38" y="42" font-family="${MONO}" font-size="16" font-weight="600" fill="${bL}">${copy.lightHeader}</text>

      <!-- Card 1: NOTE -->
      <rect x="36" y="60" width="528" height="78" rx="14" fill="#FFFFFF" fill-opacity="0.82" stroke="#FFFFFF" stroke-width="1.4"/>
      ${dotRailGroup(54, 79, 5, 10, bL)}
      ${sharkGroup("shark-doc", "blue", { x: 74, y: 74, size: 24, uid: `${lang}hl1` })}
      <text x="108" y="92" font-family="${SANS}" font-size="19" font-weight="700" fill="${bL}">${copy.l1Title}</text>
      <text x="74" y="121" font-family="${SANS}" font-size="16" fill="${LIGHT.muted}">${copy.l1Body}</text>

      <!-- Card 2: TIP -->
      <rect x="36" y="150" width="528" height="78" rx="14" fill="#FFFFFF" fill-opacity="0.82" stroke="#FFFFFF" stroke-width="1.4"/>
      ${dotRailGroup(54, 169, 5, 10, rL)}
      ${sharkGroup("shark-fin", "reef", { x: 74, y: 164, size: 24, uid: `${lang}hl2` })}
      <text x="108" y="182" font-family="${SANS}" font-size="19" font-weight="700" fill="${rL}">${copy.l2Title}</text>
      <text x="74" y="211" font-family="${SANS}" font-size="16" fill="${LIGHT.muted}">${copy.l2Body}</text>

      <!-- Card 3: WARNING -->
      <rect x="36" y="240" width="528" height="76" rx="14" fill="#FFFFFF" fill-opacity="0.82" stroke="#FFFFFF" stroke-width="1.4"/>
      ${dotRailGroup(54, 259, 5, 10, aL)}
      ${sharkGroup("shark-jaws", "amber", { x: 74, y: 254, size: 24, uid: `${lang}hl3` })}
      <text x="108" y="272" font-family="${SANS}" font-size="19" font-weight="700" fill="${aL}">${copy.l3Title}</text>
      <text x="74" y="301" font-family="${SANS}" font-size="16" fill="${LIGHT.muted}">${copy.l3Body}</text>
    </g>

    <!-- Right Half: Dark Pure Glass Zero-Dots -->
    <g clip-path="url(#hero-right)">
      <rect x="600" y="0" width="600" height="332" fill="url(#h-dbg)"/>
      ${diagonalSharkSilhouette({ cx: 920, cy: 170, scale: 1.15, angle: -24, color: bD, opacity: "0.14", dotId: "hdd" })}

      <text x="638" y="42" font-family="${MONO}" font-size="16" font-weight="600" fill="${bD}">${copy.darkHeader}</text>

      <!-- Card 1: IMPORTANT -->
      <rect x="636" y="60" width="528" height="92" rx="14" fill="#1C283C" fill-opacity="0.90" stroke="#394E6E" stroke-width="1.2"/>
      ${sharkGroup("shark-breach", "indigo", { x: 660, y: 76, size: 26, dark: true, uid: `${lang}hd1` })}
      <text x="696" y="96" font-family="${SANS}" font-size="19" font-weight="700" fill="${iD}">${copy.d1Title}</text>
      <text x="660" y="130" font-family="${SANS}" font-size="16" fill="${DARK.muted}">${copy.d1Body}</text>

      <!-- Card 2: DANGER -->
      <rect x="636" y="166" width="528" height="92" rx="14" fill="#1F283A" fill-opacity="0.90" stroke="#533D4D" stroke-width="1.2"/>
      ${sharkGroup("shark-jaws", "coral", { x: 660, y: 182, size: 26, dark: true, uid: `${lang}hd2` })}
      <text x="696" y="202" font-family="${SANS}" font-size="19" font-weight="700" fill="${cD}">${copy.d2Title}</text>
      <text x="660" y="236" font-family="${SANS}" font-size="16" fill="${DARK.muted}">${copy.d2Body}</text>

      <!-- Dots Engine Status Pulse Strip -->
      <rect x="636" y="272" width="528" height="44" rx="12" fill="#182234" stroke="${bD}" stroke-opacity="0.45" stroke-width="1.2"/>
      <circle cx="662" cy="294" r="3" fill="${(palette.dark.dotsColors && palette.dark.dotsColors[0]) || bD}" fill-opacity="0.95"/>
      <circle cx="672" cy="294" r="2.4" fill="${(palette.dark.dotsColors && palette.dark.dotsColors[1]) || bD}" fill-opacity="0.82"/>
      <circle cx="682" cy="294" r="2.8" fill="${(palette.dark.dotsColors && palette.dark.dotsColors[2]) || bD}" fill-opacity="0.92"/>
      <text x="700" y="300" font-family="${MONO}" font-size="16" fill="#DCEBFB">${copy.pulse}</text>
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

function buildIdea01Svg(lang = "en") {
  const isZh = lang === "zh";
  const bL = speciesHex("blue", false);
  return wrapSvg({
    width: 400,
    height: 240,
    title: isZh ? "01 光学液态磨砂玻璃层叠" : "01 Liquid Frosted Glass Layers",
    desc: isZh
      ? "从海岩底色、22px 磨砂玻璃到 1px 高光棱线的三层半透明深度叠放。"
      : "Three translucent depth plates from ocean canvas to frosted Markdown card with 1px specular border.",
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
  <text x="52" y="58" font-family="${MONO}" font-size="15" font-weight="600" fill="${LIGHT.muted}">${isZh ? "1 · 远洋海岩底板 #E6EDF6" : "1 · OCEAN CANVAS #E6EDF6"}</text>
  <rect x="64" y="68" width="256" height="122" rx="14" fill="url(#i1-g)" stroke="#FFFFFF" stroke-width="1.6"/>
  <text x="84" y="98" font-family="${MONO}" font-size="15" font-weight="600" fill="${bL}">${isZh ? "2 · 22px 液态磨砂模糊" : "2 · GLASS BLUR 22PX"}</text>
  <rect x="96" y="108" width="270" height="104" rx="14" fill="#FFFFFF" fill-opacity="0.94" stroke="${bL}" stroke-opacity="0.32" stroke-width="1.4"/>
  ${sharkGroup("shark-fin", "blue", { x: 116, y: 126, size: 28, uid: `${lang}i1s` })}
  <text x="154" y="148" font-family="${SANS}" font-size="17" font-weight="700" fill="${LIGHT.ink}">${isZh ? "1px 高光棱线" : "1px Specular Edge"}</text>
  <text x="116" y="186" font-family="${SANS}" font-size="15" fill="${LIGHT.muted}">${isZh ? "浅色与深色双模式自然折射透出" : "Soft refraction over dark &amp; light"}</text>`
    ),
  });
}

function buildIdea02Svg(lang = "en") {
  const isZh = lang === "zh";
  const cells = isZh
    ? [
        ["shark-folder-open", "reef", "目录树"],
        ["shark-fin", "blue", "背鳍"],
        ["shark-breach", "indigo", "跃水"],
        ["shark-sonar", "amber", "声呐"],
        ["shark-jaws", "coral", "锯齿"],
        ["shark-hammer", "silver", "双髻"],
      ]
    : [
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
  ${sharkGroup(pose, sp, { x: x + 37, y: y + 12, size: 32, uid: `${lang}i2s${i}` })}
  <text x="${x + 53}" y="${y + 67}" text-anchor="middle" font-family="${SANS}" font-size="15" font-weight="600" fill="${hex}">${label}</text>`;
    })
    .join("\n");

  return wrapSvg({
    width: 400,
    height: 240,
    title: isZh ? "02 12 × 6 远洋鲨鱼图谱" : "02 Pelagic Shark Taxonomy",
    desc: isZh
      ? "12 款 Kubai 分层鲨鱼姿态映射为 6 种远洋物种配色。"
      : "Twelve Kubai-layered shark poses mapped across six pelagic species colors.",
    body: cardFrame("#EDF3FA", grid),
  });
}

function buildIdea03Svg(lang = "en") {
  const isZh = lang === "zh";
  const bL = speciesHex("blue", false);
  const rL = speciesHex("reef", false);
  return wrapSvg({
    width: 400,
    height: 240,
    title: isZh ? "03 标准点阵版与零点阵纯净版对比" : "03 Standard vs Pure Glass Variants",
    desc: isZh
      ? "标准点阵水印版与 Pure (-nodots) 零点阵纯净磨砂玻璃版双版本对比。"
      : "Side-by-side comparison of Standard edition with dot matrix versus Pure Glass zero-dots edition.",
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
  <text x="40" y="60" font-family="${MONO}" font-size="15.5" font-weight="700" fill="${bL}">${isZh ? "标准点阵版" : "STANDARD"}</text>
  <text x="54" y="102" font-family="${SANS}" font-size="16" font-weight="600" fill="${LIGHT.ink}">${isZh ? "点阵网格" : "Dot Grid"}</text>
  <text x="54" y="128" font-family="${SANS}" font-size="15" fill="${LIGHT.muted}">${isZh ? "+ 鲨群水印" : "+ Watermark"}</text>
  <text x="54" y="154" font-family="${SANS}" font-size="15" fill="${LIGHT.muted}">${isZh ? "+ 渐隐竖条" : "+ Dot Rail"}</text>

  <rect x="208" y="28" width="170" height="184" rx="14" fill="#FFFFFF" fill-opacity="0.96" stroke="${rL}" stroke-opacity="0.45" stroke-width="1.4"/>
  <text x="226" y="60" font-family="${MONO}" font-size="15" font-weight="700" fill="${rL}">${isZh ? "纯净 -nodots" : "PURE (-nodots)"}</text>
  ${sharkGroup("shark-sleep", "reef", { x: 226, y: 80, size: 28, uid: `${lang}i3s` })}
  <text x="226" y="132" font-family="${SANS}" font-size="16" font-weight="600" fill="${LIGHT.ink}">${isZh ? "零点阵" : "Zero Dots"}</text>
  <text x="226" y="158" font-family="${SANS}" font-size="15" fill="${LIGHT.muted}">${isZh ? "纯净色染" : "Clean Tint"}</text>
  <text x="226" y="184" font-family="${SANS}" font-size="15" fill="${LIGHT.muted}">${isZh ? "纯光学磨砂" : "Pure Frosted"}</text>`
    ),
  });
}

function buildIdea04Svg(lang = "en") {
  const isZh = lang === "zh";
  const rL = speciesHex("reef", false);
  const iL = speciesHex("indigo", false);
  const cL = speciesHex("coral", false);
  const rows = isZh
    ? [
        ["TIP · 礁鲨青 / 提示与成功", "shark-fin", "reef", rL, 26],
        ["IMPORTANT · 鲸鲨靛 / 重点示例", "shark-breach", "indigo", iL, 92],
        ["DANGER · 珊瑚红 / 警示与缺陷", "shark-jaws", "coral", cL, 158],
      ]
    : [
        ["TIP · 礁鲨青 / hint · success", "shark-fin", "reef", rL, 26],
        ["IMPORTANT · 鲸鲨靛 / example", "shark-breach", "indigo", iL, 92],
        ["DANGER · 珊瑚红 / caution", "shark-jaws", "coral", cL, 158],
      ];
  const cards = rows
    .map(([title, pose, sp, hex, y], idx) => {
      return `  <rect x="24" y="${y}" width="352" height="54" rx="12" fill="#FFFFFF" fill-opacity="0.92" stroke="${LIGHT.border}" stroke-width="1.2"/>
  ${dotRailGroup(42, y + 12, 4, 9, hex)}
  ${sharkGroup(pose, sp, { x: 56, y: y + 14, size: 24, uid: `${lang}i4s${idx}` })}
  <text x="90" y="${y + 33}" font-family="${SANS}" font-size="15.5" font-weight="700" fill="${hex}">${title}</text>`;
    })
    .join("\n");

  return wrapSvg({
    width: 400,
    height: 240,
    title: isZh ? "04 28 种官方 Callout 全覆盖" : "04 Complete Callout Matrix",
    desc: isZh
      ? "覆盖 13 大家族 28 个官方别名，配备标题齐平渐隐点阵竖条。"
      : "All 13 Obsidian callout families and 28 aliases with aligned vertical fade-dot rails and fold fin indicators.",
    body: cardFrame("#EDF3FA", cards),
  });
}

function buildIdea05Svg(lang = "en") {
  const isZh = lang === "zh";
  const bL = speciesHex("blue", false);
  const rL = speciesHex("reef", false);
  return wrapSvg({
    width: 400,
    height: 240,
    title: isZh ? "05 纯 CSS 与插件零冲突热升级" : "05 Zero-Conflict CSS and Plugin",
    desc: isZh
      ? "纯 CSS 使用 :not(.kubai-icon) 精确兜底，启用伴侣插件后平滑让位。"
      : "Pure CSS guards with :not(.kubai-icon) so enabling the motion plugin upgrades live SVGs cleanly without double icons.",
    body: cardFrame(
      "#E6EDF6",
      `  <rect x="24" y="28" width="352" height="72" rx="13" fill="#FFFFFF" fill-opacity="0.92" stroke="${LIGHT.border}" stroke-width="1.3"/>
  ${sharkGroup("shark-doc", "blue", { x: 40, y: 48, size: 28, uid: `${lang}i5a` })}
  <text x="78" y="60" font-family="${SANS}" font-size="16.5" font-weight="700" fill="${bL}">${isZh ? "第 1 层 · 纯 CSS 主题兜底" : "Tier 1 · Pure CSS Theme"}</text>
  <text x="78" y="84" font-family="${MONO}" font-size="14" fill="${LIGHT.muted}">${isZh ? ":not(.kubai-icon) -&gt; 零配置即用" : ":not(.kubai-icon) -&gt; zero setup"}</text>

  <path d="M200 104 V134 M192 126 L200 135 L208 126" stroke="${rL}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>

  <rect x="24" y="140" width="352" height="72" rx="13" fill="#FFFFFF" stroke="${rL}" stroke-opacity="0.55" stroke-width="1.5"/>
  ${sharkGroup("shark-breach", "reef", { x: 40, y: 160, size: 28, uid: `${lang}i5b` })}
  <text x="78" y="172" font-family="${SANS}" font-size="16.5" font-weight="700" fill="${rL}">${isZh ? "第 2 层 · 伴侣动效插件" : "Tier 2 · Companion Plugin"}</text>
  <text x="78" y="196" font-family="${SANS}" font-size="15" fill="${LIGHT.muted}">${isZh ? "分层悬停微动效 + Dots 脉搏" : "Hover motion + Dots Engine pulse"}</text>`
    ),
  });
}

function buildIdea06Svg(lang = "en") {
  const isZh = lang === "zh";
  const bL = speciesHex("blue", false);
  const rL = speciesHex("reef", false);
  const iL = speciesHex("indigo", false);
  return wrapSvg({
    width: 400,
    height: 240,
    title: isZh ? "06 单一 Token 编译流水线" : "06 Single-Source Token Pipeline",
    desc: isZh
      ? "由单一 tokens 目录编译输出 Obsidian 主题与插件、Typora 2.0 TOML 与 Typora 1.x CSS。"
      : "One tokens directory builds Obsidian theme plus plugin, Typora 2.0 TOML, and Typora 1.x stylesheets.",
    body: cardFrame(
      "#EDF3FA",
      `  <rect x="24" y="62" width="124" height="116" rx="14" fill="#FFFFFF" stroke="${bL}" stroke-opacity="0.45" stroke-width="1.5"/>
  ${sharkGroup("shark-hammer", "indigo", { x: 70, y: 78, size: 30, uid: `${lang}i6t` })}
  <text x="86" y="128" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="700" fill="${iL}">tokens/</text>
  <text x="86" y="152" text-anchor="middle" font-family="${SANS}" font-size="14" fill="${LIGHT.muted}">${isZh ? "12 × 6 鲨鱼" : "12 x 6 Icons"}</text>

  <path d="M148 92 C174 92, 178 54, 202 54 M148 120 H202 M148 148 C174 148, 178 186, 202 186" stroke="${bL}" stroke-width="2" stroke-linecap="round"/>

  <rect x="204" y="28" width="174" height="50" rx="11" fill="#FFFFFF" stroke="${LIGHT.border}" stroke-width="1.3"/>
  <text x="218" y="59" font-family="${SANS}" font-size="15" font-weight="700" fill="${bL}">${isZh ? "Obsidian 主题/插件" : "Obsidian + Plugin"}</text>

  <rect x="204" y="95" width="174" height="50" rx="11" fill="#FFFFFF" stroke="${LIGHT.border}" stroke-width="1.3"/>
  <text x="218" y="126" font-family="${SANS}" font-size="15" font-weight="700" fill="${rL}">${isZh ? "Typora 2.0 主题" : "Typora 2.0 TOML"}</text>

  <rect x="204" y="162" width="174" height="50" rx="11" fill="#FFFFFF" stroke="${LIGHT.border}" stroke-width="1.3"/>
  <text x="218" y="193" font-family="${SANS}" font-size="15" font-weight="700" fill="${iL}">${isZh ? "Typora 1.x 样式" : "Typora 1.x CSS"}</text>`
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

function buildArchitectureSvg(lang = "en") {
  const isZh = lang === "zh";
  const bL = speciesHex("blue", false);
  const rL = speciesHex("reef", false);
  const iL = speciesHex("indigo", false);
  const aL = speciesHex("amber", false);

  const c = isZh
    ? {
        title: "Pelagic Glass 单一真源构建架构图",
        desc: "从 tokens/palette.json 与 tokens/icons.json 编译输出 23 项通过校验的三端产物。",
        col1Title: "01 · 单一设计真源",
        col1Sub1: "浅色 #E6EDF6 · 深色 #111824",
        col1Sub2: "28 Callouts · UI · ANKS V2.2",
        col2Title: "02 · 鲨鱼与 Dots 引擎",
        col2Row1: "12 姿态 × 6 远洋鲨鱼物种",
        col2Row2: "CSS 自定义变量自动去重",
        col2Row3: "零 React Dots + esbuild",
        out1Title: "Obsidian 主题与插件",
        out1Sub: "BRAT 根目录 + 纯净版 + 98.2 KB",
        out2Title: "Typora 2.0 主题包",
        out2Sub: "4 套 Schema 校验 TOML",
        out3Title: "Typora 1.x 样式表",
        out3Sub: "4 套浅色 / 深色 / 零点阵 CSS",
      }
    : {
        title: "Pelagic Glass Build Pipeline Architecture",
        desc: "Single-source design tokens compile into 23 verified Obsidian, Typora 2.0, and Typora 1.x artifacts.",
        col1Title: "01 · SINGLE SOURCE",
        col1Sub1: "Light #E6EDF6 · Dark #111824",
        col1Sub2: "28 Callouts · UI · ANKS V2.2",
        col2Title: "02 · SHARK + DOTS ENGINE",
        col2Row1: "12 Poses x 6 Pelagic Species",
        col2Row2: "CSS Custom-Var Deduplicator",
        col2Row3: "Zero-React Dots + esbuild",
        out1Title: "Obsidian Theme + Plugin",
        out1Sub: "BRAT root + Pure + 98.2 KB",
        out2Title: "Typora 2.0 Themes",
        out2Sub: "4 x schema-valid theme.toml",
        out3Title: "Typora 1.x Stylesheets",
        out3Sub: "4 x Light/Dark/Nodots CSS",
      };

  return wrapSvg({
    width: 1200,
    height: 296,
    title: c.title,
    desc: c.desc,
    body: `  <rect x="1" y="1" width="1198" height="294" rx="20" fill="#EDF3FA" stroke="${LIGHT.border}" stroke-width="1.5"/>

  <!-- Column 1: Single Source Tokens -->
  <rect x="34" y="34" width="302" height="228" rx="16" fill="#FFFFFF" stroke="${LIGHT.border}" stroke-width="1.4"/>
  <text x="54" y="72" font-family="${MONO}" font-size="18" font-weight="700" fill="${bL}">${c.col1Title}</text>
  <rect x="52" y="92" width="266" height="66" rx="12" fill="#F3F7FC" stroke="#D2DCE8"/>
  <text x="68" y="121" font-family="${MONO}" font-size="18" font-weight="600" fill="${LIGHT.ink}">tokens/palette.json</text>
  <text x="68" y="145" font-family="${SANS}" font-size="16" fill="${LIGHT.muted}">${c.col1Sub1}</text>
  <rect x="52" y="172" width="266" height="66" rx="12" fill="#F3F7FC" stroke="#D2DCE8"/>
  <text x="68" y="201" font-family="${MONO}" font-size="18" font-weight="600" fill="${LIGHT.ink}">tokens/icons.json</text>
  <text x="68" y="225" font-family="${SANS}" font-size="16" fill="${LIGHT.muted}">${c.col1Sub2}</text>

  <path d="M336 148 H392 M382 138 L394 148 L382 158" stroke="${bL}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Column 2: Compilers -->
  <rect x="402" y="34" width="330" height="228" rx="16" fill="#FFFFFF" stroke="${iL}" stroke-opacity="0.45" stroke-width="1.5"/>
  <text x="426" y="72" font-family="${MONO}" font-size="18" font-weight="700" fill="${iL}">${c.col2Title}</text>
  <rect x="424" y="92" width="286" height="44" rx="10" fill="#F3F7FC" stroke="#D2DCE8"/>
  <text x="442" y="121" font-family="${SANS}" font-size="17" font-weight="600" fill="${LIGHT.ink}">${c.col2Row1}</text>
  <rect x="424" y="146" width="286" height="44" rx="10" fill="#F3F7FC" stroke="#D2DCE8"/>
  <text x="442" y="175" font-family="${SANS}" font-size="17" font-weight="600" fill="${LIGHT.ink}">${c.col2Row2}</text>
  <rect x="424" y="200" width="286" height="44" rx="10" fill="#F3F7FC" stroke="#D2DCE8"/>
  <text x="442" y="229" font-family="${SANS}" font-size="17" font-weight="600" fill="${LIGHT.ink}">${c.col2Row3}</text>

  <path d="M732 82 H800 M732 148 H800 M732 214 H800 M790 74 L801 82 L790 90 M790 140 L801 148 L790 156 M790 206 L801 214 L790 222" stroke="${rL}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Column 3: Outputs -->
  <rect x="808" y="34" width="358" height="72" rx="14" fill="#FFFFFF" stroke="${LIGHT.border}" stroke-width="1.4"/>
  ${sharkGroup("shark-breach", "blue", { x: 826, y: 53, size: 32, uid: `${lang}ar1` })}
  <text x="870" y="66" font-family="${SANS}" font-size="20" font-weight="700" fill="${bL}">${c.out1Title}</text>
  <text x="870" y="92" font-family="${SANS}" font-size="16" fill="${LIGHT.muted}">${c.out1Sub}</text>

  <rect x="808" y="114" width="358" height="68" rx="14" fill="#FFFFFF" stroke="${LIGHT.border}" stroke-width="1.4"/>
  ${sharkGroup("shark-fin", "reef", { x: 826, y: 132, size: 32, uid: `${lang}ar2` })}
  <text x="870" y="144" font-family="${SANS}" font-size="20" font-weight="700" fill="${rL}">${c.out2Title}</text>
  <text x="870" y="170" font-family="${SANS}" font-size="16" fill="${LIGHT.muted}">${c.out2Sub}</text>

  <rect x="808" y="190" width="358" height="72" rx="14" fill="#FFFFFF" stroke="${LIGHT.border}" stroke-width="1.4"/>
  ${sharkGroup("shark-doc", "amber", { x: 826, y: 209, size: 32, uid: `${lang}ar3` })}
  <text x="870" y="222" font-family="${SANS}" font-size="20" font-weight="700" fill="${aL}">${c.out3Title}</text>
  <text x="870" y="248" font-family="${SANS}" font-size="16" fill="${LIGHT.muted}">${c.out3Sub}</text>`,
  });
}

function main() {
  writeSvg("pelagic-mark.svg", buildPelagicMarkSvg());

  for (const [lang, prefix] of [
    ["en", ""],
    ["zh", "zh/"],
  ]) {
    writeSvg(`${prefix}hero.svg`, buildHeroSvg(lang));
    writeSvg(`${prefix}idea-01-glass.svg`, buildIdea01Svg(lang));
    writeSvg(`${prefix}idea-02-sharks.svg`, buildIdea02Svg(lang));
    writeSvg(`${prefix}idea-03-variants.svg`, buildIdea03Svg(lang));
    writeSvg(`${prefix}idea-04-callouts.svg`, buildIdea04Svg(lang));
    writeSvg(`${prefix}idea-05-fallback.svg`, buildIdea05Svg(lang));
    writeSvg(`${prefix}idea-06-pipeline.svg`, buildIdea06Svg(lang));
    writeSvg(`${prefix}architecture.svg`, buildArchitectureSvg(lang));
  }

  buildMicroIconSvg("icon-01-glass.svg", "shark-fin", "blue", "Liquid Frosted Glass");
  buildMicroIconSvg("icon-02-sharks.svg", "shark-breach", "indigo", "Pelagic Shark Species");
  buildMicroIconSvg("icon-03-variants.svg", "shark-sleep", "silver", "Standard and Pure Editions");
  buildMicroIconSvg("icon-04-callouts.svg", "shark-sonar", "reef", "Callout Families");
  buildMicroIconSvg("icon-05-fallback.svg", "shark-circle", "amber", "Zero-Conflict Fallback");
  buildMicroIconSvg("icon-06-pipeline.svg", "shark-hammer", "coral", "Single-Source Build");

  console.log(
    `Generated 23 Pure SVG README assets (15 in assets/readme/ + 8 in assets/readme/zh/, ${Object.keys(iconsConfig.calloutIcons).length} callouts, ${Object.keys(iconsConfig.obsidianLucideMap).length} UI classes).`
  );
}

main();

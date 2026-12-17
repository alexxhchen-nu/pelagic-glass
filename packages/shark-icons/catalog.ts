export const SHARK_POSES = [
  "shark-folder",
  "shark-folder-open",
  "shark-doc",
  "shark-fin",
  "shark-breach",
  "shark-circle",
  "shark-hammer",
  "shark-tooth",
  "shark-sonar",
  "shark-jaws",
  "shark-tail",
  "shark-sleep",
] as const;

export type SharkPose = (typeof SHARK_POSES)[number];

export const SHARK_SPECIES_KEYS = [
  "blue",
  "reef",
  "amber",
  "coral",
  "indigo",
  "silver",
] as const;

export type SharkSpecies = (typeof SHARK_SPECIES_KEYS)[number];

export interface SharkSpeciesMeta {
  key: SharkSpecies;
  name: string;
  zhName: string;
  light: string;
  dark: string;
}

export const SHARK_SPECIES: Readonly<Record<SharkSpecies, SharkSpeciesMeta>> = {
  blue: { key: "blue", name: "Blue Shark", zhName: "大青鲨", light: "#3E638B", dark: "#7FA8D6" },
  reef: { key: "reef", name: "Reef Jade", zhName: "礁鲨青", light: "#2B7A72", dark: "#66BEB2" },
  amber: { key: "amber", name: "Leopard Amber", zhName: "豹纹琥珀", light: "#A66E24", dark: "#DDA959" },
  coral: { key: "coral", name: "Coral Crimson", zhName: "珊瑚红鲨", light: "#B14852", dark: "#E07D86" },
  indigo: { key: "indigo", name: "Whale Indigo", zhName: "鲸鲨靛蓝", light: "#534E96", dark: "#9E98E0" },
  silver: { key: "silver", name: "Mako Silver", zhName: "深海银鲨", light: "#566A82", dark: "#94A8C2" },
};

export interface SharkRenderOptions {
  size?: number;
  color?: string;
  uid?: string;
  className?: string;
  title?: string;
}

let uidCounter = 0;
function nextUid(): string {
  uidCounter += 1;
  return `ks${uidCounter.toString(36)}`;
}

function parseHex(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean.split("").map((c) => c + c).join("")
      : clean.padEnd(6, "0").slice(0, 6);
  return [
    Number.parseInt(full.slice(0, 2), 16) || 62,
    Number.parseInt(full.slice(2, 4), 16) || 99,
    Number.parseInt(full.slice(4, 6), 16) || 139,
  ];
}

function toHex([r, g, b]: [number, number, number]): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${clamp(r)}${clamp(g)}${clamp(b)}`.toUpperCase();
}

function mixHex(aHex: string, bHex: string, t: number): string {
  const a = parseHex(aHex);
  const b = parseHex(bHex);
  return toHex([
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ]);
}

function derivePalette(baseHex: string) {
  const [r, g, b] = parseHex(baseHex);
  return {
    backTop: mixHex(baseHex, "#FFFFFF", 0.34),
    backBot: mixHex(baseHex, "#FFFFFF", 0.14),
    frontTop: mixHex(baseHex, "#FFFFFF", 0.62),
    frontBot: mixHex(baseHex, "#FFFFFF", 0.38),
    accent: baseHex,
    edge: mixHex(baseHex, "#0B1524", 0.24),
    shadowRgb: `${(r / 255).toFixed(3)} ${(g / 255).toFixed(3)} ${(b / 255).toFixed(3)}`,
  };
}

function buildPoseMarkup(pose: SharkPose, id: string, p: ReturnType<typeof derivePalette>): string {
  const lo = `url(#lo-${id})`;
  const up = `url(#up-${id})`;
  const sh = `url(#sh-${id})`;

  switch (pose) {
    case "shark-folder":
      return `
        <g filter="${sh}">
          <path data-shark-layer="back" d="M4 5.2Q4 3 6.2 3H10.6Q12 3 13 4L14 5Q15 6 16.4 6H24.8Q27 6 27 8.2V21.8Q27 24 24.8 24H6.2Q4 24 4 21.8Z" fill="${lo}" stroke="${p.edge}" stroke-width="1.15"/>
        </g>
        <g data-shark-layer="fin" transform="translate(8 9.2)">
          <rect x="0" y="0" width="15" height="9" rx="1.6" fill="#FFFFFF" stroke="${p.edge}" stroke-opacity="0.22" stroke-width="0.9"/>
          <path d="M5.5 6.8C6.4 3.4 9.2 1.8 11.4 1.6C10.5 3.6 10.7 5.2 12 6.8Z" fill="${p.accent}" opacity="0.88"/>
        </g>
        <g data-shark-layer="front">
          <path d="M4 9.4Q4 7.4 6.2 7.4H24.8Q27 7.4 27 9.4V21.8Q27 24 24.8 24H6.2Q4 24 4 21.8Z" fill="${up}" stroke="${p.edge}" stroke-width="1.15"/>
          <path d="M5.6 8.3H25.4" stroke="rgba(255,255,255,0.75)" stroke-width="1.1" stroke-linecap="round"/>
          <path d="M12.5 18.2C14.8 13.8 17.6 12.2 19.6 12C18.4 14.3 18.6 16.4 19.8 18.2Z" fill="${p.edge}" fill-opacity="0.25"/>
        </g>`;

    case "shark-folder-open":
      return `
        <g filter="${sh}">
          <path data-shark-layer="back" d="M4 5.2Q4 3 6.2 3H10.6Q12 3 13 4L14 5Q15 6 16.4 6H24.8Q27 6 27 8.2V22.5H4Z" fill="${lo}" stroke="${p.edge}" stroke-width="1.15"/>
        </g>
        <g data-shark-layer="fin">
          <path d="M7.5 13.8C10.2 10.2 15.8 9.2 21.4 11.6C18.8 13.1 17 14.5 15.4 15.6H8.6Z" fill="#FFFFFF" stroke="${p.edge}" stroke-width="0.9"/>
          <path d="M13.2 11.1C14.3 8.2 16.2 7 17.4 6.8C16.7 8.8 16.8 10 17.5 11.2Z" fill="${p.accent}"/>
        </g>
        <g data-shark-layer="front">
          <path d="M5.6 12.2Q6.1 10.4 8.2 10.4H26.4Q28.3 10.4 27.9 12.4L26.2 21.8Q25.8 23.6 23.8 23.6H6.2Q4.2 23.6 4.5 21.6Z" fill="${up}" stroke="${p.edge}" stroke-width="1.15"/>
          <path d="M7.8 11.5H25.8" stroke="rgba(255,255,255,0.78)" stroke-width="1.1" stroke-linecap="round"/>
        </g>`;

    case "shark-doc":
      return `
        <g filter="${sh}">
          <path data-shark-layer="back" d="M7 4.2Q7 2.4 8.8 2.4H18.4L24 8V22.6Q24 24.4 22.2 24.4H8.8Q7 24.4 7 22.6Z" fill="${up}" stroke="${p.edge}" stroke-width="1.15"/>
          <path d="M18.4 2.4V6.4Q18.4 8 20 8H24Z" fill="${lo}" stroke="${p.edge}" stroke-width="1.1"/>
        </g>
        <g data-shark-layer="fin">
          <path d="M10.4 17.8C11.8 12.6 15.2 10.2 18.2 9.8C16.8 12.8 17 15.4 18.6 17.8Z" fill="${lo}" stroke="${p.edge}" stroke-width="1"/>
          <path d="M9.6 19.6Q15.5 18 21.2 19.6" stroke="${p.accent}" stroke-width="1.5" stroke-linecap="round"/>
        </g>
        <path d="M10.2 12.2H13.5" stroke="${p.edge}" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round"/>`;

    case "shark-fin":
      return `
        <g filter="${sh}" data-shark-layer="fin">
          <path d="M8.5 19.4C10.2 10.2 15.8 4.4 21.6 3.5C19.2 9.6 19.6 14.6 22.5 19.4Z" fill="${lo}" stroke="${p.edge}" stroke-width="1.2"/>
          <path d="M11.6 16.2C13 11 16 7.4 19 6.1" stroke="rgba(255,255,255,0.68)" stroke-width="1.2" stroke-linecap="round"/>
        </g>
        <g data-shark-layer="wave">
          <path d="M4.2 20.4Q10.5 17.6 15.8 20.4T26.8 20.4" stroke="${up}" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M4.2 20.4Q10.5 17.6 15.8 20.4T26.8 20.4" stroke="${p.edge}" stroke-width="1.15" stroke-linecap="round"/>
          <path d="M7.2 23.8Q15.5 22.1 23.8 23.8" stroke="${p.accent}" stroke-opacity="0.65" stroke-width="1.4" stroke-linecap="round"/>
        </g>`;

    case "shark-breach":
      return `
        <g data-shark-layer="wave">
          <path d="M5 22.4Q15.5 19.2 26 22.4" stroke="${up}" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M5 22.4Q15.5 19.2 26 22.4" stroke="${p.edge}" stroke-width="1.1" stroke-linecap="round"/>
        </g>
        <g filter="${sh}" data-shark-layer="fin">
          <path d="M8.8 18.8C10.8 11.2 16.4 5.4 24.4 4.2C22.4 10.6 19.4 15.4 14.4 19.6L15.4 22.6L11.4 20.6L8.2 22.8Z" fill="${lo}" stroke="${p.edge}" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M13.2 8.2L14.8 4.4L17.4 7.4" fill="${up}" stroke="${p.edge}" stroke-width="1.05" stroke-linejoin="round"/>
          <circle cx="20.6" cy="7.4" r="1.1" fill="#FFFFFF"/>
          <path d="M16.4 11.4L17.6 12.6M14.8 12.8L16 14" stroke="#FFFFFF" stroke-width="1.1" stroke-linecap="round"/>
        </g>`;

    case "shark-circle":
      return `
        <g filter="${sh}" data-shark-layer="front">
          <circle cx="15.5" cy="13.5" r="10.2" fill="${up}" stroke="${p.edge}" stroke-width="1.2"/>
          <circle cx="15.5" cy="13.5" r="8.8" stroke="rgba(255,255,255,0.62)" stroke-width="1"/>
        </g>
        <g data-shark-layer="fin">
          <path d="M9.8 15.8C11.6 10.4 15.4 7.6 19.8 7.5C18.2 10.8 18.4 13.4 20.2 15.8Z" fill="${lo}" stroke="${p.edge}" stroke-width="1.05"/>
          <path d="M12.2 17.8L14.5 19.8L19.4 14.8" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </g>`;

    case "shark-hammer":
      return `
        <g filter="${sh}" data-shark-layer="fin">
          <path d="M7.2 6.8Q15.5 4.8 23.8 6.8Q25.4 7.4 24.8 9.2Q24 10.6 19.2 10.2L18.2 14.4L22.2 17.4L17.6 17.2L16.6 22.8L19.6 25.4L15.5 24.2L11.4 25.4L14.4 22.8L13.4 17.2L8.8 17.4L12.8 14.4L11.8 10.2Q7 10.6 6.2 9.2Q5.6 7.4 7.2 6.8Z" fill="${lo}" stroke="${p.edge}" stroke-width="1.15" stroke-linejoin="round"/>
          <path d="M15.5 10.6V17.4" stroke="rgba(255,255,255,0.65)" stroke-width="1.3" stroke-linecap="round"/>
          <circle cx="8.2" cy="8.2" r="1.05" fill="#FFFFFF"/>
          <circle cx="22.8" cy="8.2" r="1.05" fill="#FFFFFF"/>
        </g>`;

    case "shark-tooth":
      return `
        <g filter="${sh}" data-shark-layer="back">
          <path d="M7.4 5.2Q15.5 3.6 23.6 5.2Q23.2 8.2 21.8 9.2L15.5 24.2L9.2 9.2Q7.8 8.2 7.4 5.2Z" fill="${lo}" stroke="${p.edge}" stroke-width="1.2" stroke-linejoin="round"/>
        </g>
        <g data-shark-layer="front">
          <path d="M9.6 8.8H21.4L15.5 22.4Z" fill="${up}" stroke="rgba(255,255,255,0.65)" stroke-width="1" stroke-linejoin="round"/>
          <path d="M15.5 9.8V19.6" stroke="#FFFFFF" stroke-opacity="0.72" stroke-width="1.3" stroke-linecap="round"/>
        </g>`;

    case "shark-sonar":
      return `
        <g data-shark-layer="wave">
          <path d="M18.6 5.4A9 9 0 0 1 25.4 12.2" stroke="${p.accent}" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M18.4 8.6A5.6 5.6 0 0 1 22.4 12.6" stroke="${p.accent}" stroke-opacity="0.7" stroke-width="1.6" stroke-linecap="round"/>
        </g>
        <g filter="${sh}" data-shark-layer="fin">
          <circle cx="13.2" cy="14.6" r="7.8" fill="${up}" stroke="${p.edge}" stroke-width="1.2"/>
          <path d="M8.8 17.6C10.2 12.6 13.2 10.2 16.4 9.8C15.2 12.6 15.4 15 16.8 17.6Z" fill="${lo}" stroke="${p.edge}" stroke-width="1"/>
          <path d="M18.8 20.2L24.2 25.2" stroke="${p.edge}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M18.8 20.2L24.2 25.2" stroke="${lo}" stroke-width="1.4" stroke-linecap="round"/>
        </g>`;

    case "shark-jaws":
      return `
        <g filter="${sh}" data-shark-layer="front">
          <path d="M5.5 14.2C6.4 7.6 10.8 4.4 15.5 4.4C20.2 4.4 24.6 7.6 25.5 14.2C25.9 17.8 24.2 21.8 21.6 23.6H9.4C6.8 21.8 5.1 17.8 5.5 14.2Z" fill="${lo}" stroke="${p.edge}" stroke-width="1.2"/>
          <path d="M8.6 14.6L10.4 18.2L12.4 14.6L14.4 18.2L16.6 14.6L18.6 18.2L20.6 14.6L22.4 18.2" fill="#FFFFFF" stroke="${p.edge}" stroke-width="0.9" stroke-linejoin="round"/>
        </g>
        <g data-shark-layer="fin">
          <circle cx="11.2" cy="10.4" r="1.35" fill="#FFFFFF"/>
          <circle cx="19.8" cy="10.4" r="1.35" fill="#FFFFFF"/>
          <path d="M15.5 6.8V11.2" stroke="rgba(255,255,255,0.72)" stroke-width="1.4" stroke-linecap="round"/>
        </g>`;

    case "shark-tail":
      return `
        <g filter="${sh}" data-shark-layer="tail">
          <path d="M15.5 14.4C11.6 10.8 7.8 6.4 6.2 3.8C10.8 5.6 13.8 8.4 15.5 11.2C17.2 8.4 20.2 5.6 24.8 3.8C23.2 6.4 19.4 10.8 15.5 14.4Z" fill="${lo}" stroke="${p.edge}" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M13.2 13.8H17.8L16.8 23.2Q15.5 24.2 14.2 23.2Z" fill="${up}" stroke="${p.edge}" stroke-width="1.15" stroke-linejoin="round"/>
        </g>
        <g data-shark-layer="wave">
          <path d="M6.4 22.8Q15.5 20.4 24.6 22.8" stroke="${p.accent}" stroke-opacity="0.7" stroke-width="1.6" stroke-linecap="round"/>
        </g>`;

    case "shark-sleep":
    default:
      return `
        <g filter="${sh}" data-shark-layer="fin">
          <path d="M5.4 15.4C7.2 10.6 13.4 8.2 21.8 10.8C23.8 11.4 25.4 12.6 26.4 14.2C23.2 15.2 19.8 15.2 16.6 14.4C13.6 17.8 9.2 18.6 5.4 15.4Z" fill="${lo}" stroke="${p.edge}" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M12.6 9.8C13.6 6.8 15.4 5.4 16.8 5.2C16.2 7.2 16.2 8.6 17 10.2Z" fill="${up}" stroke="${p.edge}" stroke-width="1.05"/>
          <path d="M20.4 12.4Q21.6 13.2 22.8 12.4" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round"/>
        </g>
        <g data-shark-layer="wave">
          <path d="M6.4 20.4Q15.5 18.2 24.6 20.4" stroke="${up}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M6.4 20.4Q15.5 18.2 24.6 20.4" stroke="${p.edge}" stroke-width="1" stroke-linecap="round"/>
        </g>`;
  }
}

export function renderSharkSvg(
  pose: SharkPose,
  options: SharkRenderOptions = {},
): string {
  const size = options.size ?? 24;
  const color = options.color ?? SHARK_SPECIES.blue.light;
  const id = options.uid ?? nextUid();
  const p = derivePalette(color);
  const cls = ["kubai-icon", "shark-icon", pose, options.className].filter(Boolean).join(" ");
  const titleTag = options.title ? `<title>${options.title}</title>` : "";
  const aria = options.title ? `role="img"` : `aria-hidden="true"`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -1 31 29" width="${size}" height="${size}" fill="none" overflow="visible" class="${cls}" data-shark-pose="${pose}" ${aria}><defs><linearGradient id="lo-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.backTop}"/><stop offset="1" stop-color="${p.backBot}"/></linearGradient><linearGradient id="up-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.frontTop}"/><stop offset="1" stop-color="${p.frontBot}"/></linearGradient><filter id="sh-${id}" x="-20%" y="-20%" width="140%" height="145%" color-interpolation-filters="sRGB"><feDropShadow dx="0" dy="1.8" stdDeviation="1.4" flood-color="${color}" flood-opacity="0.26"/></filter></defs>${titleTag}${buildPoseMarkup(pose, id, p)}</svg>`;
}

function encodeSvgToDataUri(raw: string): string {
  const compact = raw.replace(/\r?\n/g, " ").replace(/>\s+</g, "><").trim();
  const encoded = encodeURIComponent(compact).replace(/'/g, "%27").replace(/"/g, "%22");
  return `data:image/svg+xml;charset=utf-8,${encoded}`;
}

export function sharkSvgToDataUri(pose: SharkPose, color: string, uid?: string): string {
  return encodeSvgToDataUri(renderSharkSvg(pose, { size: 24, color, uid }));
}

export const CALLOUT_SEVERITY: Readonly<Record<string, number>> = {
  quote: 2,
  cite: 2,
  note: 3,
  default: 3,
  abstract: 3,
  summary: 3,
  tldr: 3,
  info: 3,
  todo: 3,
  tip: 3,
  hint: 3,
  success: 3,
  check: 3,
  done: 3,
  example: 3,
  question: 4,
  help: 4,
  faq: 4,
  important: 4,
  warning: 4,
  attention: 4,
  caution: 5,
  failure: 5,
  fail: 5,
  missing: 5,
  danger: 5,
  error: 5,
  bug: 5,
};

export const CALLOUT_SONAR_PATTERN: Readonly<Record<string, string>> = {
  quote: "wave",
  cite: "wave",
  note: "breathe",
  default: "breathe",
  abstract: "breathe",
  summary: "breathe",
  tldr: "breathe",
  info: "breathe",
  todo: "progressRing",
  tip: "sparkle",
  hint: "sparkle",
  success: "progressRing",
  check: "progressRing",
  done: "progressRing",
  example: "orbit",
  important: "orbit",
  question: "pulse",
  help: "pulse",
  faq: "pulse",
  warning: "pulse",
  attention: "pulse",
  caution: "radar",
  failure: "radar",
  fail: "radar",
  missing: "radar",
  danger: "radar",
  error: "radar",
  bug: "radar",
};

/**
 * Craft 1: 5-dot vertical severity scale (top `litCount` dots lit in species color).
 */
export function buildSeverityDotsDataUri(litCount: number, color: string): string {
  const clamped = Math.max(1, Math.min(5, litCount));
  const dots = [0, 1, 2, 3, 4]
    .map((idx) => {
      const cy = 5 + idx * 8;
      const lit = idx < clamped;
      return lit
        ? `<circle cx="3" cy="${cy}" r="2.2" fill="${color}" fill-opacity="0.9"/>`
        : `<circle cx="3" cy="${cy}" r="1.8" fill="${color}" fill-opacity="0.18"/>`;
    })
    .join("");
  return encodeSvgToDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 42" width="6" height="42" fill="none">${dots}</svg>`
  );
}

/**
 * Craft 1: Vertical sculpted shark dorsal fin indicator bar along the left edge of callouts.
 * Uses Kubai 2-tone translucent + solid fin layers with a leading-edge glass highlight.
 */
export function buildSharkFinBarDataUri(color: string): string {
  return encodeSvgToDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 64" width="12" height="64" preserveAspectRatio="none" fill="none">` +
      `<path d="M2.2 3.5 C3.6 13.5 7.8 22 10.4 31.5 C7.8 34.4 5.4 40 4.1 48.8 C3.4 54 2.7 58 2.2 60.5 Z" fill="${color}" fill-opacity="0.18" stroke="${color}" stroke-opacity="0.52" stroke-width="0.9" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>` +
      `<path d="M2.2 4.5 C3.2 14.5 6.0 23 7.6 31.2 C5.6 34.6 4.1 41.2 3.2 51.2 L2.2 59.5 Z" fill="${color}" fill-opacity="0.80"/>` +
      `<line x1="2.2" y1="3.5" x2="2.2" y2="60.5" stroke="${color}" stroke-width="1.8" stroke-linecap="round" vector-effect="non-scaling-stroke"/>` +
      `<path d="M3.2 9.5 C4.8 17 7.6 24 9.3 30.6" stroke="#FFFFFF" stroke-opacity="0.50" stroke-width="0.8" stroke-linecap="round" vector-effect="non-scaling-stroke"/>` +
      `</svg>`
  );
}

/**
 * Craft 1: Vertical 5-dot pulsing Dots Engine indicator bar along the left edge of callouts.
 * Pure SVG with CSS keyframes pulse wave + prefers-reduced-motion fallback.
 */
export function buildPulseDotsBarDataUri(color: string): string {
  const dots = [
    { cls: "d1", cy: 6, r: 2.0, delay: "0s" },
    { cls: "d2", cy: 16, r: 2.1, delay: "0.2s" },
    { cls: "d3", cy: 26, r: 2.2, delay: "0.4s" },
    { cls: "d4", cy: 36, r: 2.1, delay: "0.6s" },
    { cls: "d5", cy: 46, r: 2.0, delay: "0.8s" },
  ]
    .map(
      (d) =>
        `<circle class="d ${d.cls}" cx="5" cy="${d.cy}" r="${d.r}" fill="${color}" style="animation-delay:${d.delay}"/>`
    )
    .join("");
  return encodeSvgToDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 52" width="10" height="52" fill="none">` +
      `<style>` +
      `.d{transform-box:fill-box;transform-origin:center;animation:kp 2.4s cubic-bezier(.4,0,.2,1) infinite}` +
      `@keyframes kp{0%,100%{opacity:.24;transform:scale(.76)}38%{opacity:.96;transform:scale(1.16)}70%{opacity:.34;transform:scale(.86)}}` +
      `@media(prefers-reduced-motion:reduce){.d{animation:none}.d1,.d5{opacity:.36}.d2,.d4{opacity:.68}.d3{opacity:.96}}` +
      `</style>` +
      dots +
      `</svg>`
  );
}

/**
 * Craft 1 (Static): Single crisp round dot tile (6x9) repeated vertically with
 * CSS `background-repeat: no-repeat space` + linear fade mask so the top dot
 * aligns optically with the callout header and the bottom dot aligns with the last line.
 */
export function buildStaticDotTileDataUri(color: string): string {
  return encodeSvgToDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 9" width="6" height="9" fill="none"><circle cx="3" cy="4.5" r="2.1" fill="${color}"/></svg>`
  );
}

/**
 * Craft 2: Species specimen halftone corner watermark per callout family.
 */
export function buildCalloutWatermarkDataUri(kind: string, color: string): string {
  let coords: [number, number, number][] = [];
  if (kind === "tip" || kind === "hint" || kind === "success" || kind === "check" || kind === "done") {
    // Reef-Jade curved double wave ripple dots
    coords = [
      [10, 34, 1.4], [20, 29, 1.8], [31, 26, 2.2], [43, 28, 2.0], [54, 33, 1.8], [65, 30, 1.5],
      [18, 40, 1.3], [29, 36, 1.7], [41, 35, 1.9], [52, 39, 1.6], [63, 38, 1.3],
    ];
  } else if (kind === "warning" || kind === "attention" || kind === "question" || kind === "help" || kind === "faq") {
    // Leopard-Amber organic staggered spots
    coords = [
      [22, 16, 2.2], [35, 12, 1.6], [48, 18, 2.4], [60, 13, 1.7],
      [16, 27, 1.8], [29, 24, 2.5], [42, 29, 1.9], [55, 25, 2.3], [67, 28, 1.5],
      [24, 38, 1.6], [37, 36, 2.2], [50, 40, 1.8], [62, 37, 2.1],
    ];
  } else if (kind === "danger" || kind === "caution" || kind === "bug" || kind === "failure" || kind === "fail" || kind === "missing" || kind === "error") {
    // Coral-Crimson serrated shark-tooth chevron dots
    coords = [
      [16, 36, 1.7], [22, 26, 2.0], [28, 16, 2.4], [34, 26, 2.0], [40, 36, 1.8],
      [46, 26, 2.1], [52, 16, 2.5], [58, 26, 2.1], [64, 36, 1.7],
      [28, 28, 1.5], [52, 28, 1.5],
    ];
  } else if (kind === "important" || kind === "example") {
    // Whale-Indigo hammerhead silhouette dot cluster
    coords = [
      [18, 14, 2.3], [26, 14, 2.0], [34, 15, 2.2], [42, 15, 2.2], [50, 14, 2.0], [58, 14, 2.3],
      [34, 22, 2.2], [42, 22, 2.2], [34, 30, 2.0], [42, 30, 2.0],
      [24, 32, 1.6], [52, 32, 1.6], [38, 39, 1.9], [31, 43, 1.5], [45, 43, 1.5],
    ];
  } else if (kind === "quote" || kind === "cite") {
    // Mako-Silver calm crescent tail arc dots
    coords = [
      [26, 12, 2.0], [33, 19, 2.2], [40, 26, 2.4], [47, 19, 2.2], [54, 12, 2.0],
      [40, 34, 2.1], [40, 41, 1.7], [24, 41, 1.3], [56, 41, 1.3],
    ];
  } else {
    // Note / Default / Abstract / Summary / TLDR / Info / Todo: Blue-Shark dorsal fin halftone cluster
    coords = [
      [46, 11, 2.3], [38, 16, 2.2], [45, 18, 2.5], [31, 23, 2.0], [39, 24, 2.4], [46, 25, 2.3],
      [24, 31, 1.8], [32, 31, 2.2], [40, 32, 2.5], [48, 32, 2.2],
      [18, 39, 1.5], [27, 39, 1.9], [36, 39, 2.2], [45, 39, 2.1], [54, 39, 1.7],
    ];
  }
  const circles = coords
    .map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>`)
    .join("");
  return encodeSvgToDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 76 48" width="76" height="48" fill="none">${circles}</svg>`
  );
}

/**
 * Craft 5: Mini shark dorsal fin fold indicator for collapsible callouts.
 */
export function buildSharkFoldFinDataUri(color: string): string {
  return encodeSvgToDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" width="14" height="14" fill="none"><path d="M3 11C4.2 5.4 7.6 2.6 11.2 2.2C9.8 5.8 10 8.6 11.6 11Z" fill="${color}" fill-opacity="0.88" stroke="${color}" stroke-width="1" stroke-linejoin="round"/></svg>`
  );
}

export const SHARK_MOTION_CSS = `
.shark-icon [data-shark-layer] {
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease;
}
.shark-icon:hover [data-shark-layer="fin"],
[data-kubai-trigger]:hover .shark-icon [data-shark-layer="fin"],
.nav-folder-title:hover .shark-icon [data-shark-layer="fin"],
.nav-file-title:hover .shark-icon [data-shark-layer="fin"],
.clickable-icon:hover .shark-icon [data-shark-layer="fin"],
.callout-title:hover .shark-icon [data-shark-layer="fin"],
.icon-card:hover .shark-icon [data-shark-layer="fin"] {
  transform: translate(1.4px, -1.8px) rotate(-3deg);
}
.shark-icon:hover [data-shark-layer="front"],
[data-kubai-trigger]:hover .shark-icon [data-shark-layer="front"],
.nav-folder-title:hover .shark-icon [data-shark-layer="front"],
.icon-card:hover .shark-icon [data-shark-layer="front"] {
  transform: translateY(1.1px) scale(1.02);
}
.shark-icon:hover [data-shark-layer="tail"],
[data-kubai-trigger]:hover .shark-icon [data-shark-layer="tail"],
.clickable-icon:hover .shark-icon [data-shark-layer="tail"],
.icon-card:hover .shark-icon [data-shark-layer="tail"] {
  transform: rotate(7deg) translateY(-1px);
}
.shark-icon:hover [data-shark-layer="wave"],
[data-kubai-trigger]:hover .shark-icon [data-shark-layer="wave"],
.clickable-icon:hover .shark-icon [data-shark-layer="wave"],
.icon-card:hover .shark-icon [data-shark-layer="wave"] {
  transform: translateX(1.6px) scale(1.04);
}
@media (prefers-reduced-motion: reduce) {
  .shark-icon [data-shark-layer] {
    transition: none !important;
    transform: none !important;
  }
}
`.trim();

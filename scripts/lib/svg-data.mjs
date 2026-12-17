import {
  CALLOUT_SEVERITY,
  CALLOUT_SONAR_PATTERN,
  SHARK_POSES,
  SHARK_SPECIES,
  buildCalloutWatermarkDataUri,
  buildPulseDotsBarDataUri,
  buildSeverityDotsDataUri,
  buildSharkFinBarDataUri,
  buildSharkFoldFinDataUri,
  buildStaticDotTileDataUri,
  sharkSvgToDataUri,
} from "../../packages/shark-icons/catalog.ts";

/**
 * Compile every { pose, species } entry in tokens/icons.json into
 * light + dark resolved Kubai-grammar Shark SVG data URIs.
 */
export function buildSharkIconDataMap(iconsConfig, palette) {
  const speciesTable = palette.sharks || SHARK_SPECIES;
  const map = {};

  function resolveEntry(key, entry) {
    const pose = entry?.pose;
    const species = entry?.species || "blue";
    if (!SHARK_POSES.includes(pose)) {
      throw new Error(`Unknown shark pose "${pose}" for "${key}"`);
    }
    const spec = speciesTable[species];
    if (!spec) {
      throw new Error(`Unknown shark species "${species}" for "${key}"`);
    }
    const uidBase = key.replace(/[^a-z0-9]/gi, "");
    return {
      key,
      pose,
      species,
      lightColor: spec.light,
      darkColor: spec.dark,
      lightUri: sharkSvgToDataUri(pose, spec.light, `kl-${uidBase}`),
      darkUri: sharkSvgToDataUri(pose, spec.dark, `kd-${uidBase}`),
    };
  }

  for (const [k, v] of Object.entries(iconsConfig.calloutIcons || {})) {
    map[`callout:${k}`] = resolveEntry(`callout-${k}`, v);
  }
  for (const [k, v] of Object.entries(iconsConfig.typoraUiIcons || {})) {
    map[`typora:${k}`] = resolveEntry(`typora-${k}`, v);
  }
  for (const [k, v] of Object.entries(iconsConfig.obsidianLucideMap || {})) {
    map[`obsidian:${k}`] = resolveEntry(`obs-${k}`, v);
  }

  const anks = iconsConfig.anksExplorerIcons || {};
  for (const [k, v] of Object.entries(anks.exactPaths || {})) {
    map[`anks:exact:${k}`] = resolveEntry(`anks-exact-${k}`, v);
  }
  if (anks.topicChild) {
    map["anks:topicChild"] = resolveEntry("anks-topic-child", anks.topicChild);
  }
  for (const [k, v] of Object.entries(anks.topicSubfolders || {})) {
    map[`anks:topicSub:${k}`] = resolveEntry(`anks-topicsub-${k}`, v);
  }
  for (const [k, v] of Object.entries(anks.prefixFolders || {})) {
    map[`anks:prefix:${k}`] = resolveEntry(`anks-prefix-${k}`, v);
  }
  for (const [k, v] of Object.entries(anks.fileExtensions || {})) {
    map[`anks:ext:${k}`] = resolveEntry(`anks-ext-${k}`, v);
  }

  return map;
}

/**
 * Compile Craft 1 (5-dot severity scale), Craft 2 (corner halftone watermark),
 * Craft 4 (sonar pattern), and Craft 5 (fold fin) data URIs for every callout kind.
 */
export function buildCalloutCraftMap(iconsConfig, palette) {
  const speciesTable = palette.sharks || SHARK_SPECIES;
  const out = {};

  for (const [kind, entry] of Object.entries(iconsConfig.calloutIcons || {})) {
    const spec = speciesTable[entry.species] || speciesTable.blue;
    const severity = CALLOUT_SEVERITY[kind] ?? 3;
    const sonarPattern = CALLOUT_SONAR_PATTERN[kind] ?? "breathe";

    out[kind] = {
      kind,
      species: entry.species,
      severity,
      sonarPattern,
      lightColor: spec.light,
      darkColor: spec.dark,
      light: {
        severityUri: buildSeverityDotsDataUri(severity, spec.light),
        finBarUri: buildSharkFinBarDataUri(spec.light),
        pulseBarUri: buildPulseDotsBarDataUri(spec.light),
        staticDotUri: buildStaticDotTileDataUri(spec.light),
        watermarkUri: buildCalloutWatermarkDataUri(kind, spec.light),
        foldFinUri: buildSharkFoldFinDataUri(spec.light),
      },
      dark: {
        severityUri: buildSeverityDotsDataUri(severity, spec.dark),
        finBarUri: buildSharkFinBarDataUri(spec.dark),
        pulseBarUri: buildPulseDotsBarDataUri(spec.dark),
        staticDotUri: buildStaticDotTileDataUri(spec.dark),
        watermarkUri: buildCalloutWatermarkDataUri(kind, spec.dark),
        foldFinUri: buildSharkFoldFinDataUri(spec.dark),
      },
    };
  }

  return out;
}

/**
 * Generate a lightweight pure-SVG full-page diagonal multi-color shark school
 * watermark for pure CSS themes (Typora 1.x, Typora 2.0, Obsidian CSS).
 */
export function buildStaticDiagonalSharkSvgDataUri(dark, palette) {
  const sharks = palette.sharks || SHARK_SPECIES;
  const blue = dark ? sharks.blue.dark : sharks.blue.light;
  const reef = dark ? sharks.reef.dark : sharks.reef.light;
  const indigo = dark ? sharks.indigo.dark : sharks.indigo.light;

  function sharkShape(cx, cy, scale, angle, color, opacity, id) {
    return `<g transform="translate(${cx} ${cy}) rotate(${angle}) scale(${scale})" opacity="${opacity}">
      <defs>
        <pattern id="dots-${id}" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="3.4" fill="${color}"/>
        </pattern>
      </defs>
      <g fill="url(#dots-${id})">
        <path d="M135 0 C104 -32 45 -40 -14 -24 C-60 -14 -92 -8 -116 0 C-92 8 -60 14 -14 24 C45 40 104 32 135 0 Z"/>
        <path d="M32 -14 Q6 -74 -44 -92 Q-26 -42 -14 -18 Z"/>
        <path d="M32 14 Q6 74 -44 92 Q-26 42 -14 18 Z"/>
        <path d="M-108 0 Q-146 -42 -176 -60 Q-148 -18 -136 0 Q-148 18 -172 54 Q-142 36 -108 0 Z"/>
      </g>
      <g fill="none" stroke="${color}" stroke-width="2.5" stroke-dasharray="2 10" stroke-linecap="round" opacity="0.55">
        <path d="M-158 -26 A36 36 0 0 1 -158 26"/>
        <path d="M-192 -42 A56 56 0 0 1 -192 42"/>
      </g>
    </g>`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 760" width="1200" height="760" fill="none">
    ${sharkShape(600, 380, 1.95, -27, blue, dark ? "0.26" : "0.22", "hero")}
    ${sharkShape(945, 190, 0.92, -28, reef, dark ? "0.24" : "0.20", "reef")}
    ${sharkShape(260, 585, 0.85, -26, indigo, dark ? "0.22" : "0.18", "indigo")}
  </svg>`;

  const compact = svg.replace(/\r?\n/g, " ").replace(/>\s+</g, "><").trim();
  const encoded = encodeURIComponent(compact).replace(/'/g, "%27").replace(/"/g, "%22");
  return `data:image/svg+xml;charset=utf-8,${encoded}`;
}

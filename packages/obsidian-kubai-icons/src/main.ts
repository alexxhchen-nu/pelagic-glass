import { App, MarkdownRenderChild, Plugin, PluginSettingTab, Setting } from "obsidian";
import {
  DOT_MATRIX_DOTS,
  DOT_MATRIX_LATTICES,
  DOT_MATRIX_PATTERNS,
  mountDotMatrix,
  type DotMatrixDot,
  type DotMatrixHandle,
  type DotMatrixLatticeName,
  type DotMatrixMorph,
  type DotMatrixPatternName,
} from "../../dots-engine-core/host";
import {
  mountArtOverlay,
  type ArtOverlayHandle,
  type ArtOverlayMode,
  type ArtSharkColor,
} from "../../dots-engine-core/art-overlay";
import { renderSharkSvg, type SharkPose } from "../../shark-icons/catalog";
import {
  ANKS_EXACT_PATH_TO_SHARK,
  ANKS_PREFIX_FOLDER_TO_SHARK,
  ANKS_TOPIC_CHILD_SHARK,
  ANKS_TOPIC_SUBFOLDER_TO_SHARK,
  CALLOUT_TO_SHARK,
  FILE_EXT_TO_SHARK,
  OBSIDIAN_LUCIDE_TO_SHARK,
  OBSIDIAN_SKIP_ICON_CLASSES,
  SHARK_SPECIES_PALETTE,
  type SharkIconSpec,
} from "./icons.generated";

interface KubaiIconsSettings {
  enableMotion: boolean;
  replaceRibbonAndTabs: boolean;
  replaceCallouts: boolean;
  showExplorerFileIcons: boolean;
  respectReducedMotion: boolean;
  enableStatusPulse: boolean;
  enableDotsCodeBlock: boolean;
  dotsMorphStyle: DotMatrixMorph;
  artOverlay: ArtOverlayMode;
  artSharkColor: ArtSharkColor;
  artAnimated: boolean;
}

const DEFAULT_SETTINGS: KubaiIconsSettings = {
  enableMotion: true,
  replaceRibbonAndTabs: true,
  replaceCallouts: true,
  showExplorerFileIcons: true,
  respectReducedMotion: true,
  enableStatusPulse: true,
  enableDotsCodeBlock: true,
  dotsMorphStyle: "wave",
  artOverlay: "shark-dots",
  artSharkColor: "school",
  artAnimated: false,
};

const LIGHT_DOTS_COLORS = ["#2B5C9E", "#3E638B", "#5282B8"] as const;
const DARK_DOTS_COLORS = ["#7FA8D6", "#8EB7E6", "#B3D1F2"] as const;

let colorProbeCtx: CanvasRenderingContext2D | null | undefined;
const colorRgbCache = new Map<string, [number, number, number] | null>();

function parseCssToRgb(
  doc: Document,
  cssColor: string
): [number, number, number] | null {
  const key = cssColor.trim();
  if (!key) return null;
  if (colorRgbCache.has(key)) return colorRgbCache.get(key) ?? null;

  if (colorProbeCtx === undefined) {
    colorProbeCtx =
      doc.createElement("canvas").getContext("2d", { willReadFrequently: true }) ??
      null;
  }
  const ctx = colorProbeCtx;
  if (!ctx) return null;

  ctx.fillStyle = "#000000";
  ctx.fillStyle = key;
  const first = ctx.fillStyle;
  ctx.fillStyle = "#ffffff";
  ctx.fillStyle = key;
  if (ctx.fillStyle !== first) {
    colorRgbCache.set(key, null);
    return null;
  }

  ctx.clearRect(0, 0, 1, 1);
  ctx.fillRect(0, 0, 1, 1);
  const data = ctx.getImageData(0, 0, 1, 1).data;
  if (data[3] === 0) {
    colorRgbCache.set(key, null);
    return null;
  }
  const rgb: [number, number, number] = [data[0], data[1], data[2]];
  colorRgbCache.set(key, rgb);
  return rgb;
}

function mixRgb(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}

function rgbCss(rgb: [number, number, number]): string {
  return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

function buildTonalRamp(
  baseRgb: [number, number, number],
  isDark: boolean
): readonly string[] {
  const c1 = rgbCss(baseRgb);
  const c2 = rgbCss(
    isDark
      ? mixRgb(baseRgb, [224, 240, 255], 0.24)
      : mixRgb(baseRgb, [18, 42, 74], 0.16)
  );
  const c3 = rgbCss(
    isDark
      ? mixRgb(baseRgb, [242, 248, 255], 0.46)
      : mixRgb(baseRgb, [220, 236, 255], 0.34)
  );
  return [c1, c2, c3];
}

interface ReplacedSvgRecord {
  hostSvg: SVGSVGElement;
  originalClass: string;
  originalViewBox: string | null;
  originalMarkup: string;
}

interface ParsedDotsSpec {
  pattern: DotMatrixPatternName;
  lattice: DotMatrixLatticeName;
  dot: DotMatrixDot;
  label: string;
  status: string;
  progress: number | null;
  size: number;
  speed: number;
  color?: string;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function parseDotsBlock(source: string): ParsedDotsSpec {
  const fields: Record<string, string> = {};
  for (const rawLine of source.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim().toLowerCase();
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
    if (key) fields[key] = val;
  }

  const rawPattern = fields.pattern || "orbit";
  const pattern: DotMatrixPatternName =
    rawPattern in DOT_MATRIX_PATTERNS ? (rawPattern as DotMatrixPatternName) : "orbit";

  const rawLattice = fields.lattice || "circle";
  const lattice: DotMatrixLatticeName = (DOT_MATRIX_LATTICES as readonly string[]).includes(rawLattice)
    ? (rawLattice as DotMatrixLatticeName)
    : "circle";

  const rawDot = fields.dot || "round";
  const dot: DotMatrixDot = (DOT_MATRIX_DOTS as readonly string[]).includes(rawDot)
    ? (rawDot as DotMatrixDot)
    : "round";

  let progress: number | null = null;
  if (fields.progress !== undefined) {
    const raw = fields.progress.endsWith("%")
      ? Number.parseFloat(fields.progress.slice(0, -1)) / 100
      : Number.parseFloat(fields.progress);
    if (Number.isFinite(raw)) {
      progress = clamp(raw > 1 ? raw / 100 : raw, 0, 1);
    }
  }

  const parsedSize = Number.parseFloat(fields.size || "32");
  const size = Number.isFinite(parsedSize) ? clamp(Math.round(parsedSize), 16, 96) : 32;

  const parsedSpeed = Number.parseFloat(fields.speed || "1");
  const speed = Number.isFinite(parsedSpeed) ? clamp(parsedSpeed, 0.2, 3) : 1;

  return {
    pattern,
    lattice,
    dot,
    label: fields.label || `${pattern} matrix`,
    status: fields.status || pattern,
    progress,
    size,
    speed,
    color: fields.color || undefined,
  };
}

class DotsBlockChild extends MarkdownRenderChild {
  private handle: DotMatrixHandle | null = null;

  constructor(
    containerEl: HTMLElement,
    private mountFn: () => DotMatrixHandle,
    private onUnmount?: (handle: DotMatrixHandle) => void
  ) {
    super(containerEl);
  }

  onload(): void {
    this.handle = this.mountFn();
  }

  onunload(): void {
    if (this.handle) {
      this.onUnmount?.(this.handle);
      this.handle.destroy();
      this.handle = null;
    }
  }
}

interface DotsBlockRecord {
  el: HTMLElement;
  handle: DotMatrixHandle;
  override?: string;
}

export default class KubaiSlateIconsPlugin extends Plugin {
  settings: KubaiIconsSettings = { ...DEFAULT_SETTINGS };
  private observer: MutationObserver | null = null;
  private refreshTimer: number | null = null;
  private replacedSvgs = new Map<SVGSVGElement, ReplacedSvgRecord>();
  private injectedExplorerNodes = new Set<HTMLElement>();
  private dotsBlockRecords: DotsBlockRecord[] = [];

  private statusBarEl: HTMLElement | null = null;
  private statusTextEl: HTMLElement | null = null;
  private statusHandle: DotMatrixHandle | null = null;
  private statusResetTimer: number | null = null;
  private statusState: "idle" | "writing" | "saved" = "idle";
  private artOverlayEl: HTMLElement | null = null;
  private artHandle: ArtOverlayHandle | null = null;

  async onload(): Promise<void> {
    await this.loadSettings();
    this.addSettingTab(new KubaiIconsSettingTab(this.app, this));

    this.registerMarkdownCodeBlockProcessor("dots", (source, el, ctx) => {
      if (!this.settings.enableDotsCodeBlock) {
        const pre = el.createEl("pre");
        pre.createEl("code", { text: source });
        return;
      }

      const spec = parseDotsBlock(source);
      const card = el.createDiv({ cls: "kubai-dots-card" });
      const visual = card.createDiv({ cls: "kubai-dots-visual" });
      const meta = card.createDiv({ cls: "kubai-dots-meta" });
      meta.createDiv({ cls: "kubai-dots-title", text: spec.label });

      const sub = meta.createDiv({ cls: "kubai-dots-sub" });
      sub.createSpan({ cls: "kubai-dots-pill", text: spec.status });
      if (spec.progress !== null) {
        sub.createSpan({ text: `${Math.round(spec.progress * 100)}%` });
      }
      sub.createSpan({ text: `${spec.lattice} · ${spec.dot}` });

      const child = new DotsBlockChild(
        card,
        () => {
          const handle = mountDotMatrix(visual, {
            pattern: spec.pattern,
            lattice: spec.lattice,
            dot: spec.dot,
            size: spec.size,
            speed: spec.speed,
            input: spec.progress ?? 0.5,
            colors: this.resolveDotsColors(spec.color),
            reducedMotion: this.isMotionReduced(),
            ariaLabel: spec.label,
          });
          this.dotsBlockRecords.push({ el: card, handle, override: spec.color });
          return handle;
        },
        (handle) => {
          this.dotsBlockRecords = this.dotsBlockRecords.filter((rec) => rec.handle !== handle);
        }
      );
      ctx.addChild(child);
    });

    this.app.workspace.onLayoutReady(() => {
      this.applyAll();
      this.setupStatusPulse();
      this.setupArtOverlay();
      this.startObserver();
    });

    this.registerEvent(
      this.app.workspace.on("layout-change", () => this.scheduleRefresh())
    );
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", () => this.scheduleRefresh())
    );
    this.registerEvent(
      this.app.workspace.on("css-change", () => {
        this.syncPulseAndDotsColors();
        this.artHandle?.setDark(document.body.classList.contains("theme-dark"));
        this.restoreAll();
        this.applyAll();
      })
    );
    this.registerEvent(
      this.app.workspace.on("editor-change", () => this.pulseWriting())
    );
    this.registerEvent(
      this.app.vault.on("modify", () => this.pulseSaved())
    );
  }

  onunload(): void {
    if (this.refreshTimer !== null) {
      window.clearTimeout(this.refreshTimer);
      this.refreshTimer = null;
    }
    this.teardownStatusPulse();
    this.dotsBlockRecords = [];
    this.teardownArtOverlay();
    this.observer?.disconnect();
    this.observer = null;
    this.restoreAll();
  }

  async loadSettings(): Promise<void> {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }

  async saveSettings(): Promise<void> {
    await this.saveData(this.settings);
    this.restoreAll();
    this.teardownStatusPulse();
    this.teardownArtOverlay();
    this.applyAll();
    this.setupStatusPulse();
    this.syncPulseAndDotsColors();
    this.setupArtOverlay();
  }

  private isMotionReduced(): boolean {
    if (!this.settings.enableMotion) return true;
    return (
      this.settings.respectReducedMotion &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  private resolveSpeciesColor(spec: SharkIconSpec): string {
    const isDark = document.body.classList.contains("theme-dark");
    const entry = SHARK_SPECIES_PALETTE[spec.species] || SHARK_SPECIES_PALETTE.blue;
    return isDark ? entry.dark : entry.light;
  }

  private resolveThemeAccentHex(): string | null {
    const style = getComputedStyle(document.body);
    const props = [
      "--interactive-accent",
      "--color-accent",
      "--text-accent",
      "--kubai-pulse-accent",
    ];
    for (const prop of props) {
      const val = style.getPropertyValue(prop).trim();
      if (val && parseCssToRgb(document, val)) {
        return val;
      }
    }
    return null;
  }

  private resolveDotsColors(override?: string): readonly string[] {
    if (override) return [override];
    const isDark = document.body.classList.contains("theme-dark");

    if (this.settings.artSharkColor !== "school") {
      const entry =
        SHARK_SPECIES_PALETTE[this.settings.artSharkColor] ||
        SHARK_SPECIES_PALETTE.blue;
      const speciesHex = isDark ? entry.dark : entry.light;
      const rgb = parseCssToRgb(document, speciesHex);
      if (rgb) return buildTonalRamp(rgb, isDark);
    }

    const themeAccent = this.resolveThemeAccentHex();
    if (themeAccent) {
      const rgb = parseCssToRgb(document, themeAccent);
      if (rgb) return buildTonalRamp(rgb, isDark);
    }

    return isDark ? DARK_DOTS_COLORS : LIGHT_DOTS_COLORS;
  }

  private syncPulseAndDotsColors(): void {
    const colors = this.resolveDotsColors();
    this.statusHandle?.setColors(colors);
    this.statusBarEl?.style.setProperty("--kubai-pulse-accent", colors[0]);
    this.dotsBlockRecords = this.dotsBlockRecords.filter((rec) => rec.el.isConnected);
    for (const rec of this.dotsBlockRecords) {
      if (!rec.override) {
        rec.handle.setColors(colors);
      }
    }
  }

  private setupStatusPulse(): void {
    if (!this.settings.enableStatusPulse || this.statusBarEl) return;

    const item = this.addStatusBarItem();
    item.addClass("kubai-status-pulse");
    item.setAttribute("data-pulse-state", "idle");
    const visual = item.createSpan();
    const label = item.createSpan({ cls: "kubai-status-pulse-text", text: "Idle" });

    this.statusBarEl = item;
    this.statusTextEl = label;
    this.statusState = "idle";
    const colors = this.resolveDotsColors();
    item.style.setProperty("--kubai-pulse-accent", colors[0]);
    this.statusHandle = mountDotMatrix(visual, {
      pattern: "breathe",
      lattice: "circle",
      dot: "round",
      size: 16,
      maxDensity: 5,
      colors,
      reducedMotion: this.isMotionReduced(),
      ariaLabel: "Writing pulse",
    });
  }

  private teardownStatusPulse(): void {
    if (this.statusResetTimer !== null) {
      window.clearTimeout(this.statusResetTimer);
      this.statusResetTimer = null;
    }
    this.statusHandle?.destroy();
    this.statusHandle = null;
    this.statusBarEl?.remove();
    this.statusBarEl = null;
    this.statusTextEl = null;
    this.statusState = "idle";
  }

  private setupArtOverlay(): void {
    if (this.settings.artOverlay === "none" || this.artOverlayEl) return;
    const host = document.body.querySelector(".workspace") || document.body;
    const layer = document.createElement("div");
    layer.className = "kubai-art-overlay";
    host.prepend(layer);
    this.artOverlayEl = layer;
    this.artHandle = mountArtOverlay(layer, {
      mode: this.settings.artOverlay,
      color: this.settings.artSharkColor,
      animated: this.settings.artAnimated,
      dark: document.body.classList.contains("theme-dark"),
      opacity: 0.44,
      reducedMotion: this.isMotionReduced(),
    });
  }

  private teardownArtOverlay(): void {
    this.artHandle?.destroy();
    this.artHandle = null;
    this.artOverlayEl?.remove();
    this.artOverlayEl = null;
  }

  private pulseWriting(): void {
    if (!this.statusHandle || !this.settings.enableStatusPulse) return;
    if (this.statusState !== "writing") {
      this.statusState = "writing";
      this.statusBarEl?.setAttribute("data-pulse-state", "writing");
      if (this.statusTextEl) this.statusTextEl.setText("Writing");
      void this.statusHandle.setPattern("typing", this.settings.dotsMorphStyle);
    }
    this.scheduleStatusReset(2200);
  }

  private pulseSaved(): void {
    if (!this.statusHandle || !this.settings.enableStatusPulse) return;
    this.statusState = "saved";
    this.statusBarEl?.setAttribute("data-pulse-state", "saved");
    if (this.statusTextEl) this.statusTextEl.setText("Saved");
    void this.statusHandle.setPattern("check", this.settings.dotsMorphStyle);
    this.scheduleStatusReset(1100);
  }

  private scheduleStatusReset(delayMs: number): void {
    if (this.statusResetTimer !== null) {
      window.clearTimeout(this.statusResetTimer);
    }
    this.statusResetTimer = window.setTimeout(() => {
      this.statusResetTimer = null;
      if (!this.statusHandle) return;
      this.statusState = "idle";
      this.statusBarEl?.setAttribute("data-pulse-state", "idle");
      if (this.statusTextEl) this.statusTextEl.setText("Idle");
      void this.statusHandle.setPattern("breathe", this.settings.dotsMorphStyle);
    }, delayMs);
  }

  private scheduleRefresh(): void {
    if (this.refreshTimer !== null) return;
    this.refreshTimer = window.setTimeout(() => {
      this.refreshTimer = null;
      this.applyAll();
    }, 60);
  }

  private startObserver(): void {
    if (this.observer) return;
    this.observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "attributes" && m.target instanceof HTMLElement) {
          if (m.target.classList.contains("nav-folder")) {
            this.scheduleRefresh();
            return;
          }
          continue;
        }
        for (const node of Array.from(m.addedNodes)) {
          if (!(node instanceof HTMLElement)) continue;
          if (
            node.matches(".svg-icon, .callout, .nav-folder, .nav-file, .workspace-tab-header") ||
            node.querySelector(".svg-icon, .callout-icon, .nav-folder-title, .nav-file-title")
          ) {
            this.scheduleRefresh();
            return;
          }
        }
      }
    });

    this.observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });
  }

  private applyAll(): void {
    if (this.settings.replaceCallouts) {
      this.applyCalloutIcons();
    }
    if (this.settings.replaceRibbonAndTabs) {
      this.applyLucideUiIcons();
    }
    if (this.settings.showExplorerFileIcons) {
      this.applyExplorerIcons();
    }
  }

  private applyCalloutIcons(): void {
    const callouts = document.querySelectorAll<HTMLElement>(".callout[data-callout]");
    for (const callout of Array.from(callouts)) {
      const kind = (callout.getAttribute("data-callout") || "note").toLowerCase();
      const spec = CALLOUT_TO_SHARK[kind] || CALLOUT_TO_SHARK.note;
      const svg = callout.querySelector<SVGSVGElement>(".callout-icon > svg.svg-icon");
      if (spec && svg) {
        this.upgradeSvgElement(svg, spec, 18);
      }
    }
  }

  private applyLucideUiIcons(): void {
    const selectors = [
      ".workspace-ribbon svg.svg-icon",
      ".sidebar-toggle-button svg.svg-icon",
      ".workspace-tab-header-container svg.svg-icon",
      ".workspace-drawer-vault-actions svg.svg-icon",
      ".workspace-sidedock-vault-actions svg.svg-icon",
      ".view-header svg.svg-icon",
      ".nav-header svg.svg-icon",
      ".vertical-tab-nav-item-icon svg.svg-icon",
      ".setting-item-control .clickable-icon svg.svg-icon",
      ".status-bar-item-icon svg.svg-icon",
      ".metadata-property-icon svg.svg-icon",
      ".search-result-container svg.svg-icon",
      ".search-input-container svg.svg-icon",
      ".crisp-fe-browser-icon svg.svg-icon",
      ".crisp-fe-browser-toggle svg.svg-icon",
      ".launchpad-topbar-icon-btn svg.svg-icon",
    ].join(", ");

    const svgs = document.querySelectorAll<SVGSVGElement>(selectors);
    for (const svg of Array.from(svgs)) {
      if (svg.dataset.kubaiIcon) continue;
      const spec = this.resolveLucideSpec(svg);
      if (!spec) continue;
      const isCompact = Boolean(
        svg.closest(
          ".status-bar-item-icon, .metadata-property-icon, .workspace-tab-header-inner-icon, .vertical-tab-nav-item-icon"
        )
      );
      this.upgradeSvgElement(svg, spec, isCompact ? 16 : 18);
    }
  }

  private resolveExplorerSpec(
    titleEl: HTMLElement,
    isFolder: boolean,
    isExpanded: boolean
  ): SharkIconSpec {
    const dataPath = (titleEl.getAttribute("data-path") || "").trim();
    if (dataPath && ANKS_EXACT_PATH_TO_SHARK[dataPath]) {
      return ANKS_EXACT_PATH_TO_SHARK[dataPath];
    }

    if (isFolder && dataPath) {
      if (dataPath.startsWith("Topics/")) {
        const parts = dataPath.split("/");
        if (parts.length === 2) {
          return ANKS_TOPIC_CHILD_SHARK;
        }
        if (parts.length === 3 && ANKS_TOPIC_SUBFOLDER_TO_SHARK[parts[2]]) {
          return ANKS_TOPIC_SUBFOLDER_TO_SHARK[parts[2]];
        }
      }

      for (const [prefix, spec] of Object.entries(ANKS_PREFIX_FOLDER_TO_SHARK)) {
        if (dataPath.startsWith(prefix)) {
          return spec;
        }
      }

      return isExpanded
        ? { pose: "shark-folder-open", species: "reef" }
        : { pose: "shark-folder", species: "blue" };
    }

    if (!isFolder && dataPath) {
      const extMatch = dataPath.toLowerCase().match(/\.[a-z0-9]+$/);
      if (extMatch && FILE_EXT_TO_SHARK[extMatch[0]]) {
        return FILE_EXT_TO_SHARK[extMatch[0]];
      }
    }

    return isFolder
      ? isExpanded
        ? { pose: "shark-folder-open", species: "reef" }
        : { pose: "shark-folder", species: "blue" }
      : { pose: "shark-doc", species: "silver" };
  }

  private applyExplorerIcons(): void {
    const folderTitles = document.querySelectorAll<HTMLElement>(".nav-files-container .nav-folder-title");
    for (const titleEl of Array.from(folderTitles)) {
      const folderEl = titleEl.closest(".nav-folder");
      const isExpanded = folderEl ? !folderEl.classList.contains("is-collapsed") : false;
      const spec = this.resolveExplorerSpec(titleEl, true, isExpanded);
      this.ensureExplorerBadge(titleEl, spec);
    }

    const fileTitles = document.querySelectorAll<HTMLElement>(".nav-files-container .nav-file-title");
    for (const titleEl of Array.from(fileTitles)) {
      const spec = this.resolveExplorerSpec(titleEl, false, false);
      this.ensureExplorerBadge(titleEl, spec);
    }
  }

  private ensureExplorerBadge(titleEl: HTMLElement, spec: SharkIconSpec): void {
    let badge = titleEl.querySelector<HTMLElement>(":scope > .kubai-explorer-icon");
    const key = `${spec.pose}:${spec.species}`;
    if (badge && badge.dataset.kubaiIcon === key) {
      return;
    }

    if (!badge) {
      badge = document.createElement("span");
      badge.className = "kubai-explorer-icon";
      const contentEl = titleEl.querySelector(":scope > .nav-folder-title-content, :scope > .nav-file-title-content");
      if (contentEl) {
        titleEl.insertBefore(badge, contentEl);
      } else {
        titleEl.prepend(badge);
      }
      this.injectedExplorerNodes.add(badge);
    }

    badge.dataset.kubaiIcon = key;
    badge.innerHTML = renderSharkSvg(spec.pose, {
      size: 17,
      color: this.resolveSpeciesColor(spec),
    });
  }

  private resolveLucideSpec(svg: SVGSVGElement): SharkIconSpec | null {
    if (svg.closest(".collapse-icon, .titlebar-button")) {
      return null;
    }
    const classes = Array.from(svg.classList);
    for (const cls of classes) {
      if (OBSIDIAN_SKIP_ICON_CLASSES.has(cls)) {
        return null;
      }
    }
    for (const cls of classes) {
      if (OBSIDIAN_LUCIDE_TO_SHARK[cls]) {
        return OBSIDIAN_LUCIDE_TO_SHARK[cls];
      }
    }
    return { pose: "shark-fin" as SharkPose, species: "blue" };
  }

  private upgradeSvgElement(
    hostSvg: SVGSVGElement,
    spec: SharkIconSpec,
    size: number
  ): void {
    if (this.replacedSvgs.has(hostSvg)) return;

    const record: ReplacedSvgRecord = {
      hostSvg,
      originalClass: hostSvg.getAttribute("class") || "",
      originalViewBox: hostSvg.getAttribute("viewBox"),
      originalMarkup: hostSvg.innerHTML,
    };

    const rendered = renderSharkSvg(spec.pose, {
      size,
      color: this.resolveSpeciesColor(spec),
    });
    const parser = new DOMParser();
    const doc = parser.parseFromString(rendered, "image/svg+xml");
    const parsedSvg = doc.documentElement;
    if (!parsedSvg || parsedSvg.tagName.toLowerCase() !== "svg") return;

    hostSvg.setAttribute("viewBox", parsedSvg.getAttribute("viewBox") || "0 -1 31 29");
    hostSvg.setAttribute(
      "class",
      `${record.originalClass} kubai-icon shark-icon ${spec.pose}`.trim()
    );
    hostSvg.dataset.kubaiIcon = spec.pose;
    hostSvg.innerHTML = parsedSvg.innerHTML;

    this.replacedSvgs.set(hostSvg, record);
  }

  private restoreAll(): void {
    for (const record of this.replacedSvgs.values()) {
      try {
        record.hostSvg.setAttribute("class", record.originalClass);
        if (record.originalViewBox !== null) {
          record.hostSvg.setAttribute("viewBox", record.originalViewBox);
        } else {
          record.hostSvg.removeAttribute("viewBox");
        }
        delete record.hostSvg.dataset.kubaiIcon;
        record.hostSvg.innerHTML = record.originalMarkup;
      } catch {
        // Ignore nodes already detached by Obsidian workspace changes.
      }
    }
    this.replacedSvgs.clear();

    for (const badge of this.injectedExplorerNodes) {
      badge.remove();
    }
    this.injectedExplorerNodes.clear();
  }
}

class KubaiIconsSettingTab extends PluginSettingTab {
  constructor(app: App, private plugin: KubaiSlateIconsPlugin) {
    super(app, plugin);
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();

    new Setting(containerEl)
      .setName("Shark hover motion")
      .setDesc("Play layered Shark Icon hover micro-motion and Dots Engine animations.")
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.enableMotion).onChange(async (value) => {
          this.plugin.settings.enableMotion = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("Explorer shark folder & doc icons")
      .setDesc("Show multi-color layered shark folder and document icons in File Explorer.")
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.showExplorerFileIcons).onChange(async (value) => {
          this.plugin.settings.showExplorerFileIcons = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("Ribbon & tab shark icons")
      .setDesc("Replace Obsidian ribbon, tab header, and navigation Lucide icons with multi-color sharks.")
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.replaceRibbonAndTabs).onChange(async (value) => {
          this.plugin.settings.replaceRibbonAndTabs = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("Callout shark icons")
      .setDesc("Upgrade callout icons with multi-color shark species badges.")
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.replaceCallouts).onChange(async (value) => {
          this.plugin.settings.replaceCallouts = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("Status bar writing pulse")
      .setDesc("Show a compact 16px Dots Engine indicator that morphs between idle, typing, and saved.")
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.enableStatusPulse).onChange(async (value) => {
          this.plugin.settings.enableStatusPulse = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("Markdown dots code blocks")
      .setDesc("Render ```dots``` code blocks as live Dots Engine status cards.")
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.enableDotsCodeBlock).onChange(async (value) => {
          this.plugin.settings.enableDotsCodeBlock = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("Dots morph style")
      .setDesc("Transition style used when the status bar writing pulse switches states.")
      .addDropdown((dd) =>
        dd
          .addOption("wave", "Wave")
          .addOption("sweep", "Sweep")
          .addOption("dissolve", "Dissolve")
          .addOption("flow", "Flow")
          .setValue(this.plugin.settings.dotsMorphStyle)
          .onChange(async (value) => {
            this.plugin.settings.dotsMorphStyle = value as DotMatrixMorph;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("Liquid glass shark watermark")
      .setDesc("Render a full-page diagonal shark watermark behind translucent workspace panels.")
      .addDropdown((dd) =>
        dd
          .addOption("shark-dots", "Dots Matrix Shark")
          .addOption("shark-ascii", "ASCII Text-Shader Shark")
          .addOption("none", "Off (Clean #DBE4F0)")
          .setValue(this.plugin.settings.artOverlay)
          .onChange(async (value) => {
            this.plugin.settings.artOverlay = value as ArtOverlayMode;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("Shark watermark coloration")
      .setDesc("Choose the multi-color shark school or a single species color.")
      .addDropdown((dd) =>
        dd
          .addOption("school", "Multi-Color Shark School")
          .addOption("blue", "Blue Shark")
          .addOption("reef", "Reef Jade")
          .addOption("amber", "Leopard Amber")
          .addOption("coral", "Coral Crimson")
          .addOption("indigo", "Whale Indigo")
          .addOption("silver", "Mako Silver")
          .setValue(this.plugin.settings.artSharkColor)
          .onChange(async (value) => {
            this.plugin.settings.artSharkColor = value as ArtSharkColor;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("Gentle swim animation")
      .setDesc("Keep the diagonal shark watermark static (default) or enable gentle swimming motion.")
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.artAnimated).onChange(async (value) => {
          this.plugin.settings.artAnimated = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("Respect reduced motion")
      .setDesc("Disable hover and matrix animations automatically when OS prefers-reduced-motion is enabled.")
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.respectReducedMotion).onChange(async (value) => {
          this.plugin.settings.respectReducedMotion = value;
          await this.plugin.saveSettings();
        })
      );
  }
}

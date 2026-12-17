import { bakeSoon } from "./vendor/dot-matrix-bake-pool";
import { canvasRenderer } from "./vendor/dot-matrix-canvas";
import { DOT_MATRIX_DOTS, type DotMatrixDot } from "./vendor/dot-matrix-dots";
import {
  boxOf,
  densityFor,
  DOT_MATRIX_LATTICES,
  latticeFor,
  type DotMatrixLattice,
  type DotMatrixLatticeName,
} from "./vendor/dot-matrix-lattice";
import {
  DOT_MATRIX_MORPHS,
  morphTrack,
  type DotMatrixMorph,
  type DotMatrixShowing,
} from "./vendor/dot-matrix-morph";
import {
  DOT_MATRIX_PATTERN_NAMES,
  DOT_MATRIX_PATTERNS,
  patternOf,
  type DotMatrixPatternName,
} from "./vendor/dot-matrix-patterns";
import type { DotMatrixPlayer } from "./vendor/dot-matrix-renderer";
import type { DotMatrixTrack } from "./vendor/dot-matrix-track";

export {
  DOT_MATRIX_DOTS,
  DOT_MATRIX_LATTICES,
  DOT_MATRIX_MORPHS,
  DOT_MATRIX_PATTERNS,
  DOT_MATRIX_PATTERN_NAMES,
};

export type {
  DotMatrixDot,
  DotMatrixLatticeName,
  DotMatrixMorph,
  DotMatrixPatternName,
};

export interface DotMatrixMountOptions {
  pattern?: DotMatrixPatternName;
  lattice?: DotMatrixLatticeName;
  dot?: DotMatrixDot;
  size?: number;
  maxDensity?: number;
  colors?: readonly string[];
  floor?: number;
  glow?: number;
  speed?: number;
  input?: number;
  reducedMotion?: boolean;
  ariaLabel?: string;
}

export interface DotMatrixHandle {
  setPattern(next: DotMatrixPatternName, morph?: DotMatrixMorph): Promise<void>;
  setInput(value: number): void;
  setColors(colors: readonly string[]): void;
  setSpeed(speed: number): void;
  destroy(): void;
}

const MORPH_DURATION_MS = 280;

export function mountDotMatrix(
  container: HTMLElement,
  options: DotMatrixMountOptions = {},
): DotMatrixHandle {
  const doc = container.ownerDocument;
  const size = options.size ?? 24;
  const dot: DotMatrixDot = options.dot ?? "round";
  const latticeName: DotMatrixLatticeName = options.lattice ?? "circle";
  const maxDensity = options.maxDensity ?? (size <= 20 ? 5 : 9);
  const lattice: DotMatrixLattice = latticeFor(latticeName, densityFor(size, maxDensity));
  const box = boxOf(lattice, size);

  const layer = doc.createElement("span");
  layer.className = "kubai-dot-matrix-layer";
  layer.style.position = "relative";
  layer.style.display = "inline-block";
  layer.style.width = `${box.width}px`;
  layer.style.height = `${box.height}px`;
  layer.style.lineHeight = "0";
  layer.style.flexShrink = "0";
  if (options.ariaLabel) {
    layer.setAttribute("role", "img");
    layer.setAttribute("aria-label", options.ariaLabel);
  } else {
    layer.setAttribute("aria-hidden", "true");
  }
  container.appendChild(layer);

  let pattern: DotMatrixPatternName = options.pattern ?? "breathe";
  let colors = options.colors ? [...options.colors] : undefined;
  let floor = options.floor ?? 0.14;
  let glow = options.glow ?? 0.35;
  let speed = options.speed ?? 1;
  let input = options.input ?? 0.5;
  const reducedMotion = Boolean(options.reducedMotion);

  let destroyed = false;
  let generation = 0;
  let player: DotMatrixPlayer | null = null;
  let currentTrack: DotMatrixTrack | null = null;
  let trackStart: number | undefined = undefined;
  let morphTimer: number | null = null;

  function clearMorphTimer(): void {
    if (morphTimer !== null) {
      window.clearTimeout(morphTimer);
      morphTimer = null;
    }
  }

  function mountTrack(track: DotMatrixTrack, startedAt: number | undefined): void {
    if (destroyed) return;
    player?.destroy();
    player = canvasRenderer.mount(layer, {
      track,
      dot,
      glow,
      floor,
      speed,
      size,
      colors,
      input,
    });
    currentTrack = track;
    trackStart = startedAt;
    if (reducedMotion) {
      player.pause();
    } else {
      player.play();
    }
  }

  async function init(): Promise<void> {
    const gen = ++generation;
    const track = await bakeSoon(patternOf(pattern), lattice);
    if (destroyed || gen !== generation) return;
    mountTrack(track, track.once ? performance.now() : undefined);
  }

  void init();

  return {
    async setPattern(next: DotMatrixPatternName, morph: DotMatrixMorph = "wave"): Promise<void> {
      if (destroyed) return;
      if (next === pattern && currentTrack !== null) return;

      pattern = next;
      const gen = ++generation;
      clearMorphTimer();

      const nextTrack = await bakeSoon(patternOf(next), lattice);
      if (destroyed || gen !== generation) return;

      if (reducedMotion || currentTrack === null) {
        mountTrack(nextTrack, nextTrack.once ? performance.now() : undefined);
        return;
      }

      const now = performance.now();
      const showing: DotMatrixShowing = {
        track: currentTrack,
        start: trackStart,
        input,
      };
      const transitionTrack = morphTrack(showing, nextTrack, {
        now,
        speed,
        kind: morph,
        duration: MORPH_DURATION_MS,
        input,
      });

      mountTrack(transitionTrack, now);
      morphTimer = window.setTimeout(() => {
        morphTimer = null;
        if (destroyed || gen !== generation) return;
        mountTrack(nextTrack, nextTrack.once ? performance.now() : undefined);
      }, MORPH_DURATION_MS);
    },

    setInput(value: number): void {
      input = value;
      player?.setInput(value);
    },

    setColors(nextColors: readonly string[]): void {
      colors = [...nextColors];
      if (currentTrack && !destroyed) {
        mountTrack(currentTrack, trackStart);
      }
    },

    setSpeed(nextSpeed: number): void {
      speed = nextSpeed;
      player?.setSpeed(nextSpeed);
    },

    destroy(): void {
      destroyed = true;
      generation += 1;
      clearMorphTimer();
      player?.destroy();
      player = null;
      currentTrack = null;
      layer.remove();
    },
  };
}

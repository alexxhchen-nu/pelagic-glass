export type ArtOverlayMode = "none" | "shark-dots" | "shark-ascii";

export type ArtSharkColor =
  | "school"
  | "blue"
  | "reef"
  | "amber"
  | "coral"
  | "indigo"
  | "silver";

export interface ArtOverlayOptions {
  mode?: ArtOverlayMode;
  color?: ArtSharkColor;
  animated?: boolean;
  dark?: boolean;
  opacity?: number;
  reducedMotion?: boolean;
}

export interface ArtOverlayHandle {
  setMode(mode: ArtOverlayMode): void;
  setColor(color: ArtSharkColor): void;
  setAnimated(animated: boolean): void;
  setDark(dark: boolean): void;
  setOpacity(opacity: number): void;
  destroy(): void;
}

const ASCII_RAMP = " .·:-=+*#";
const BUF_W = 160;
const BUF_H = 100;

const SPECIES_RGB: Readonly<
  Record<Exclude<ArtSharkColor, "school">, { light: string; dark: string }>
> = {
  blue: { light: "62, 99, 139", dark: "127, 168, 214" },
  reef: { light: "43, 122, 114", dark: "102, 190, 178" },
  amber: { light: "166, 110, 36", dark: "221, 169, 89" },
  coral: { light: "177, 72, 82", dark: "224, 125, 134" },
  indigo: { light: "83, 78, 150", dark: "158, 152, 224" },
  silver: { light: "86, 106, 130", dark: "148, 168, 194" },
};

function drawSingleShark(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  angle: number,
  phase: number,
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  const tailSwing = Math.sin(phase * 2.1) * 4.2;
  const midSwing = Math.sin(phase * 2.1 - 0.85) * 1.8;

  // Soft wake rings trailing the shark
  for (let i = 1; i <= 3; i += 1) {
    ctx.beginPath();
    ctx.arc(-28 - i * 11, midSwing * 0.4, 7 + i * 5.2, -0.72, 0.72);
    ctx.strokeStyle = `rgba(255, 255, 255, ${(0.28 - i * 0.06).toFixed(2)})`;
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  // Swept pectoral fins
  ctx.fillStyle = "rgba(255, 255, 255, 0.74)";
  ctx.beginPath();
  ctx.moveTo(9, -4);
  ctx.quadraticCurveTo(2, -20, -12, -25);
  ctx.quadraticCurveTo(-7, -11, -4, -5);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(9, 4);
  ctx.quadraticCurveTo(2, 20, -12, 25);
  ctx.quadraticCurveTo(-7, 11, -4, 5);
  ctx.closePath();
  ctx.fill();

  // Pelvic fins
  ctx.fillStyle = "rgba(255, 255, 255, 0.56)";
  ctx.beginPath();
  ctx.moveTo(-14, -2.5);
  ctx.quadraticCurveTo(-18, -9, -23, -10);
  ctx.quadraticCurveTo(-20, -4, -19, -2.5);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-14, 2.5);
  ctx.quadraticCurveTo(-18, 9, -23, 10);
  ctx.quadraticCurveTo(-20, 4, -19, 2.5);
  ctx.closePath();
  ctx.fill();

  // Crescent caudal tail fin
  ctx.fillStyle = "rgba(255, 255, 255, 0.86)";
  ctx.beginPath();
  ctx.moveTo(-29, midSwing * 0.6);
  ctx.quadraticCurveTo(-39, -11 + tailSwing, -47, -16 + tailSwing * 1.12);
  ctx.quadraticCurveTo(-39, tailSwing * 0.55, -36, tailSwing * 0.45);
  ctx.quadraticCurveTo(-39, 9 + tailSwing, -45, 14 + tailSwing * 1.12);
  ctx.quadraticCurveTo(-37, 5 + tailSwing * 0.5, -29, midSwing * 0.6);
  ctx.closePath();
  ctx.fill();

  // Torpedo body
  const bodyGrad = ctx.createLinearGradient(-30, 0, 36, 0);
  bodyGrad.addColorStop(0, "rgba(255, 255, 255, 0.72)");
  bodyGrad.addColorStop(0.55, "rgba(255, 255, 255, 0.98)");
  bodyGrad.addColorStop(1, "rgba(255, 255, 255, 0.88)");

  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(36, 0);
  ctx.bezierCurveTo(28, -8.8, 12, -10.8, -4, -6.5 + midSwing * 0.25);
  ctx.bezierCurveTo(-16, -4 + midSwing * 0.5, -24, -2.2 + midSwing * 0.6, -31, midSwing * 0.65);
  ctx.bezierCurveTo(-24, 2.2 + midSwing * 0.6, -16, 4 + midSwing * 0.5, -4, 6.5 + midSwing * 0.25);
  ctx.bezierCurveTo(12, 10.8, 28, 8.8, 36, 0);
  ctx.closePath();
  ctx.fill();

  // Dorsal spine highlight
  ctx.fillStyle = "rgba(255, 255, 255, 1)";
  ctx.beginPath();
  ctx.ellipse(2, midSwing * 0.15, 11, 2.3, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

interface SharkLayerSpec {
  species: Exclude<ArtSharkColor, "school">;
  cx: number;
  cy: number;
  scale: number;
  angle: number;
  phaseOffset: number;
}

function getFormation(color: ArtSharkColor): SharkLayerSpec[] {
  if (color === "school") {
    return [
      // Hero Blue Shark gliding along the main diagonal
      { species: "blue", cx: BUF_W * 0.50, cy: BUF_H * 0.50, scale: 1.32, angle: -0.46, phaseOffset: 0.4 },
      // Companion Reef Jade leading upper-right
      { species: "reef", cx: BUF_W * 0.80, cy: BUF_H * 0.24, scale: 0.64, angle: -0.48, phaseOffset: 1.9 },
      // Companion Whale Indigo trailing lower-left
      { species: "indigo", cx: BUF_W * 0.22, cy: BUF_H * 0.78, scale: 0.58, angle: -0.44, phaseOffset: 3.1 },
    ];
  }
  return [
    { species: color, cx: BUF_W * 0.50, cy: BUF_H * 0.50, scale: 1.36, angle: -0.46, phaseOffset: 0.5 },
  ];
}

export function mountArtOverlay(
  container: HTMLElement,
  options: ArtOverlayOptions = {},
): ArtOverlayHandle {
  const doc = container.ownerDocument;
  const canvas = doc.createElement("canvas");
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.display = "block";
  canvas.style.pointerEvents = "none";
  canvas.setAttribute("aria-hidden", "true");
  container.appendChild(canvas);

  const offscreen = doc.createElement("canvas");
  offscreen.width = BUF_W;
  offscreen.height = BUF_H;
  const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
  const outCtx = canvas.getContext("2d");

  let mode: ArtOverlayMode = options.mode ?? "shark-dots";
  let color: ArtSharkColor = options.color ?? "school";
  let animated = Boolean(options.animated);
  let dark = Boolean(options.dark);
  let opacity = options.opacity ?? 0.65;
  const reducedMotion = Boolean(options.reducedMotion);

  let destroyed = false;
  let rafId = 0;
  let lastRender = 0;
  let cssWidth = 0;
  let cssHeight = 0;
  let dpr = 1;

  function syncSize(): void {
    const rect = container.getBoundingClientRect();
    cssWidth = Math.max(1, Math.round(rect.width));
    cssHeight = Math.max(1, Math.round(rect.height));
    dpr = Math.min(2, doc.defaultView?.devicePixelRatio ?? 1);
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);
  }

  const ro = typeof ResizeObserver === "function"
    ? new ResizeObserver(() => {
        syncSize();
        renderFrame(performance.now());
      })
    : null;
  ro?.observe(container);
  syncSize();

  function renderFrame(now: number): void {
    if (destroyed || !outCtx || !offCtx) return;

    outCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    outCtx.clearRect(0, 0, cssWidth, cssHeight);

    if (mode === "none") return;

    const isStill = !animated || reducedMotion;
    const t = isStill ? 0.85 : now * 0.0011;
    const step = mode === "shark-ascii" ? 13 : 11;
    const cols = Math.floor(cssWidth / step);
    const rows = Math.floor(cssHeight / step);

    if (mode === "shark-ascii") {
      outCtx.font = `600 ${step - 1}px "JetBrains Mono", "Cascadia Code", Consolas, monospace`;
      outCtx.textAlign = "center";
      outCtx.textBaseline = "middle";
    }

    // Subtle ambient ocean dot matrix floor
    if (mode === "shark-dots") {
      const floorRgb = dark ? "110, 148, 198" : "93, 113, 152";
      outCtx.fillStyle = `rgba(${floorRgb}, ${(0.065 * opacity).toFixed(3)})`;
      for (let r = 0; r < rows; r += 1) {
        const cy = (r + 0.5) * step;
        for (let c = (r & 1); c < cols; c += 2) {
          const cx = (c + 0.5) * step;
          outCtx.beginPath();
          outCtx.arc(cx, cy, 1.1, 0, Math.PI * 2);
          outCtx.fill();
        }
      }
    }

    const formation = getFormation(color);

    for (const shark of formation) {
      offCtx.clearRect(0, 0, BUF_W, BUF_H);
      const driftX = isStill ? 0 : Math.sin(t * 0.45 + shark.phaseOffset) * 5;
      const driftY = isStill ? 0 : Math.cos(t * 0.55 + shark.phaseOffset) * 3.5;

      drawSingleShark(
        offCtx,
        shark.cx + driftX,
        shark.cy + driftY,
        shark.scale,
        shark.angle,
        t + shark.phaseOffset,
      );

      const pixels = offCtx.getImageData(0, 0, BUF_W, BUF_H).data;
      const rgb = dark ? SPECIES_RGB[shark.species].dark : SPECIES_RGB[shark.species].light;

      for (let r = 0; r < rows; r += 1) {
        const sy = Math.min(BUF_H - 1, Math.floor(((r + 0.5) / rows) * BUF_H));
        const cy = (r + 0.5) * step;

        for (let c = 0; c < cols; c += 1) {
          const sx = Math.min(BUF_W - 1, Math.floor(((c + 0.5) / cols) * BUF_W));
          const idx = (sy * BUF_W + sx) * 4;
          const luma = (pixels[idx + 3] ?? 0) / 255;
          if (luma < 0.05) continue;

          const cx = (c + 0.5) * step;
          if (mode === "shark-dots") {
            const radius = 1.35 + luma * (step * 0.36);
            const alpha = Math.min(0.92, (0.24 + luma * 0.68) * opacity);
            outCtx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            outCtx.beginPath();
            outCtx.arc(cx, cy, radius, 0, Math.PI * 2);
            outCtx.fill();
          } else {
            const rampIdx = Math.min(
              ASCII_RAMP.length - 1,
              Math.max(1, Math.round(luma * (ASCII_RAMP.length - 1))),
            );
            const ch = ASCII_RAMP[rampIdx] ?? "*";
            const alpha = Math.min(0.94, (0.30 + luma * 0.68) * opacity);
            outCtx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            outCtx.fillText(ch, cx, cy);
          }
        }
      }
    }
  }

  function loop(now: number): void {
    if (destroyed) return;
    if (mode !== "none" && animated && !reducedMotion) {
      if (now - lastRender >= 33) {
        lastRender = now;
        renderFrame(now);
      }
      rafId = window.requestAnimationFrame(loop);
    }
  }

  function ensureRunning(): void {
    window.cancelAnimationFrame(rafId);
    rafId = 0;
    renderFrame(performance.now());
    if (mode !== "none" && animated && !reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }
  }

  ensureRunning();

  return {
    setMode(next: ArtOverlayMode): void {
      if (destroyed) return;
      mode = next;
      ensureRunning();
    },
    setColor(nextColor: ArtSharkColor): void {
      if (destroyed) return;
      color = nextColor;
      renderFrame(performance.now());
    },
    setAnimated(nextAnimated: boolean): void {
      if (destroyed) return;
      animated = nextAnimated;
      ensureRunning();
    },
    setDark(nextDark: boolean): void {
      if (destroyed) return;
      dark = nextDark;
      renderFrame(performance.now());
    },
    setOpacity(nextOpacity: number): void {
      if (destroyed) return;
      opacity = nextOpacity;
      renderFrame(performance.now());
    },
    destroy(): void {
      destroyed = true;
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      canvas.remove();
    },
  };
}

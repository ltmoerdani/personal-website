/**
 * Miniature CanvasTexture "screens" for the isometric hero illustration.
 *
 * Each screen is drawn once per (kind, size) pair and cached. Drawings use
 * big flat shapes only (no text, no thin details) so they still read when the
 * parent object is only ~60-120 CSS px on screen.
 *
 * Exports: ScreenKind, makeScreen(kind, w, h), disposeScreens().
 */
import * as THREE from 'three';

export type ScreenKind = 'shop' | 'chat' | 'paper' | 'note' | 'blank';

/** The UI palette every screen drawing shares. */
export const C = {
  white: '#FFFFFF',
  screen: '#EEF2FF',
  paleBlue: '#D6DDFB',
  midBlue: '#9AA9F2',
  accent: '#2B45D4',
  pencil: '#C3CBD6',
  ink: '#33415A',
  note: '#FFFDF6',
} as const;

const cache = new Map<string, THREE.CanvasTexture>();

export function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.arcTo(x + w, y, x + w, y + rr, rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.arcTo(x + w, y + h, x + w - rr, y + h, rr);
  ctx.lineTo(x + rr, y + h);
  ctx.arcTo(x, y + h, x, y + h - rr, rr);
  ctx.lineTo(x, y + rr);
  ctx.arcTo(x, y, x + rr, y, rr);
  ctx.closePath();
}

export function fillRound(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  color: string,
): void {
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

function drawBase(ctx: CanvasRenderingContext2D, w: number, h: number, color: string): void {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, w, h);
}

function drawShop(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  drawBase(ctx, w, h, C.screen);
  const m = w * 0.05;
  const barH = h * 0.14;
  const r = Math.min(w, h) * 0.06;

  // Top bar with three tiny dots at the left.
  fillRound(ctx, m, m, w - m * 2, barH, r, C.paleBlue);
  const dotR = barH * 0.16;
  const dotY = m + barH / 2;
  ctx.fillStyle = C.midBlue;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(m + barH * 0.5 + i * dotR * 3, dotY, dotR, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3x2 grid of product cards.
  const gridTop = m + barH + h * 0.06;
  const gridBottom = h - m;
  const gap = w * 0.04;
  const cols = 3;
  const rows = 2;
  const cardW = (w - m * 2 - gap * (cols - 1)) / cols;
  const cardH = (gridBottom - gridTop - gap * (rows - 1)) / rows;
  const cardR = Math.min(cardW, cardH) * 0.14;
  const photoH = cardH * 0.52;
  const barBarH = cardH * 0.12;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = m + col * (cardW + gap);
      const y = gridTop + row * (cardH + gap);
      fillRound(ctx, x, y, cardW, cardH, cardR, C.white);

      const pad = cardW * 0.12;
      const pw = cardW - pad * 2;
      fillRound(ctx, x + pad, y + pad, pw, photoH, cardR * 0.6, C.paleBlue);

      const labelY = y + pad + photoH + cardH * 0.1;
      fillRound(ctx, x + pad, labelY, pw * 0.8, barBarH, barBarH / 2, C.pencil);

      // One card carries a small accent-blue button bar.
      if (row === 1 && col === 2) {
        const btnY = labelY + barBarH + cardH * 0.08;
        fillRound(ctx, x + pad, btnY, pw, barBarH * 1.3, barBarH * 0.65, C.accent);
      }
    }
  }
}

function drawChat(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  drawBase(ctx, w, h, C.screen);
  const headerH = h * 0.14;
  ctx.fillStyle = C.accent;
  ctx.fillRect(0, 0, w, headerH);

  // White avatar circle at the left of the header.
  const r = headerH * 0.3;
  ctx.fillStyle = C.white;
  ctx.beginPath();
  ctx.arc(w * 0.12, headerH / 2, r, 0, Math.PI * 2);
  ctx.fill();
}

function drawPaper(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  drawBase(ctx, w, h, C.white);
  const m = w * 0.1;
  const innerW = w - m * 2;

  // Short dark-ink title bar.
  const titleH = h * 0.1;
  let y = h * 0.12;
  fillRound(ctx, m, y, innerW * 0.5, titleH, titleH / 2, C.ink);
  y += titleH + h * 0.08;

  // 5-6 grey line bars of varied length.
  const lengths = [1, 0.82, 0.92, 0.66, 0.86, 0.5];
  const lineH = h * 0.06;
  const lineGap = h * 0.075;
  for (const f of lengths) {
    fillRound(ctx, m, y, innerW * f, lineH, lineH / 2, C.pencil);
    y += lineH + lineGap;
  }

  // Thin accent-blue total bar near the bottom.
  const totalH = h * 0.05;
  const totalY = h - h * 0.14 - totalH;
  fillRound(ctx, m + innerW * 0.45, totalY, innerW * 0.55, totalH, totalH / 2, C.accent);
}

function drawNote(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  drawBase(ctx, w, h, C.note);
  const m = w * 0.14;
  const lineW = h * 0.04;
  const amp = h * 0.012;
  const rows = [0.36, 0.52, 0.68];
  const endFactor = [0.9, 0.78, 0.6];

  ctx.strokeStyle = C.pencil;
  ctx.lineWidth = lineW;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  rows.forEach((ry, i) => {
    const y0 = h * ry;
    const x0 = m;
    const x1 = m + (w - m * 2) * endFactor[i];
    const steps = 24;
    ctx.beginPath();
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const x = x0 + (x1 - x0) * t;
      const y = y0 + Math.sin(t * Math.PI * 4 + i) * amp;
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  });
}

function drawBlank(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  drawBase(ctx, w, h, C.screen);
  const bw = Math.max(2, Math.round(Math.min(w, h) * 0.035));
  const inset = bw / 2 + Math.min(w, h) * 0.04;
  ctx.strokeStyle = C.paleBlue;
  ctx.lineWidth = bw;
  roundRect(ctx, inset, inset, w - inset * 2, h - inset * 2, Math.min(w, h) * 0.08);
  ctx.stroke();
}

const DRAWERS: Record<ScreenKind, (ctx: CanvasRenderingContext2D, w: number, h: number) => void> = {
  shop: drawShop,
  chat: drawChat,
  paper: drawPaper,
  note: drawNote,
  blank: drawBlank,
};

export function makeScreen(kind: ScreenKind, w = 256, h = 160): THREE.CanvasTexture {
  const key = `${kind}:${w}x${h}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('makeScreen: 2D canvas context unavailable');

  DRAWERS[kind](ctx, w, h);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  cache.set(key, texture);
  return texture;
}

/**
 * A screen of your own: draw it once into a canvas and use it as a texture.
 * `key` must be unique per drawing (it is the cache key, like 'dash:512x320').
 * Draw big flat shapes only: the parent object is 60-150 CSS px wide on screen.
 */
export function makeCanvasTexture(
  key: string,
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
): THREE.CanvasTexture {
  const cached = cache.get(key);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('makeCanvasTexture: 2D canvas context unavailable');

  draw(ctx, w, h);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  cache.set(key, texture);
  return texture;
}

export function disposeScreens(): void {
  cache.forEach((texture) => texture.dispose());
  cache.clear();
}

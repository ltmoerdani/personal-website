/**
 * CanvasTexture helpers shared by the hero scene's printed surfaces.
 *
 * Each drawing is cached per key, so it is drawn once and reused until
 * disposeScreens() clears the cache. Draw big flat shapes only: the parent
 * object is often 50-150 CSS px wide on screen.
 *
 * Exports: C, roundRect, fillRound, makeCanvasTexture, disposeScreens.
 */
import * as THREE from 'three';

/** The UI palette every screen drawing shares. */
export const C = {
  white: '#FFFFFF',
  screen: '#EEF2FF',
  paleBlue: '#D6DDFB',
  midBlue: '#9AA9F2',
  accent: '#2B45D4',
  pencil: '#C3CBD6',
  ink: '#33415A',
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

/**
 * A texture of your own: draw it once into a canvas and use it as a map.
 * `key` must be unique per drawing (it is the cache key, like 'doc:brief').
 * Draw big flat shapes only: the parent object is 50-150 CSS px wide.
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

import { Easing, interpolate, spring } from 'remotion';

/** Shared motion vocabulary for every exhibit. Frames are at 30 fps. */
export const FPS = 30;
export const W = 1600;
export const H = 1000;

export const EASE_OUT = Easing.bezier(0.2, 0.7, 0.2, 1); // same curve as the site (--ease-out)
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

/** Clamped interpolate: value goes from `from` to `to` between frames a and b. */
export const t = (f: number, a: number, b: number, from = 0, to = 1, easing = EASE_OUT) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing });

/** Entrance spring that starts at `delay`; returns 0..1 (can overshoot slightly). */
export const pop = (f: number, delay: number, fps = FPS, damping = 18) =>
  spring({ frame: f - delay, fps, config: { damping, mass: 0.7, stiffness: 140 } });

/** Seconds to frames. */
export const s = (sec: number) => Math.round(sec * FPS);

/**
 * Loop fade: every exhibit must loop seamlessly on the site. Use this as the
 * opacity of a full-frame overlay in the exhibit's base colour, so the last
 * `len` frames fade to the same state the first frame shows.
 */
export const loopOut = (f: number, total: number, len = 12) => t(f, total - len, total, 0, 1, EASE_IN_OUT);

/** Keyframed cursor path: [[frame, x, y], ...] -> {x, y}. */
export const path = (f: number, keys: [number, number, number][]) => {
  const fr = keys.map((k) => k[0]);
  const opts = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IN_OUT } as const;
  return { x: interpolate(f, fr, keys.map((k) => k[1]), opts), y: interpolate(f, fr, keys.map((k) => k[2]), opts) };
};

/** Count-up number formatted id-ID (dots for thousands), e.g. 12.480. */
export const countUp = (f: number, a: number, b: number, to: number, locale = 'id-ID') =>
  Math.round(t(f, a, b, 0, to)).toLocaleString(locale);

/** Indonesian rupiah: Rp 4.500.000 */
export const rp = (n: number) => 'Rp ' + Math.round(n).toLocaleString('id-ID');

import React from 'react';
import { useCurrentFrame } from 'remotion';
import { SITE_DISPLAY } from './fonts';
import { t, EASE_IN_OUT } from './motion';

/**
 * The site's "Redline" device, drawn over real product UI: the editor's blue
 * pencil. Same accent as the homepage (--accent / --accent-on-ink).
 * Every mark draws itself in (stroke-dashoffset), never fades in.
 */
export const PENCIL = '#2B45D4';
export const PENCIL_ON_DARK = '#9DB0FF';

type Common = { start: number; dur?: number; color?: string; width?: number };

/** Hand-drawn loose ellipse around a box (x,y,w,h in px). Slightly overshoots like a real pencil loop. */
export const Circle: React.FC<Common & { x: number; y: number; w: number; h: number }> = ({ x, y, w, h, start, dur = 18, color = PENCIL, width = 3.5 }) => {
  const f = useCurrentFrame();
  const p = t(f, start, start + dur, 0, 1, EASE_IN_OUT);
  const cx = x + w / 2, cy = y + h / 2, rx = w / 2 + 14, ry = h / 2 + 12;
  // Two-pass ellipse with a small offset on the second loop: reads as hand-drawn.
  const d = `M ${cx - rx} ${cy + 4}
    C ${cx - rx} ${cy - ry}, ${cx + rx} ${cy - ry - 6}, ${cx + rx + 2} ${cy}
    C ${cx + rx + 4} ${cy + ry + 2}, ${cx - rx - 2} ${cy + ry + 4}, ${cx - rx + 6} ${cy - 2}
    C ${cx - rx + 10} ${cy - ry * 0.6}, ${cx - rx * 0.2} ${cy - ry - 4}, ${cx + rx * 0.15} ${cy - ry - 3}`;
  const len = 2 * Math.PI * Math.max(rx, ry) * 1.6;
  return (
    <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }} width="100%" height="100%">
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
    </svg>
  );
};

/** Underline under a span (x,y = left baseline). */
export const Underline: React.FC<Common & { x: number; y: number; w: number }> = ({ x, y, w, start, dur = 12, color = PENCIL, width = 3.5 }) => {
  const f = useCurrentFrame();
  const p = t(f, start, start + dur, 0, 1, EASE_IN_OUT);
  const d = `M ${x - 4} ${y + 2} Q ${x + w * 0.5} ${y + 6}, ${x + w + 6} ${y - 1}`;
  return (
    <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }} width="100%" height="100%">
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={w + 20} strokeDashoffset={(w + 20) * (1 - p)} />
    </svg>
  );
};

/** Strike-through across a span (x,y = vertical middle of the text). */
export const Strike: React.FC<Common & { x: number; y: number; w: number }> = ({ x, y, w, start, dur = 10, color = PENCIL, width = 3.5 }) => {
  const f = useCurrentFrame();
  const p = t(f, start, start + dur, 0, 1, EASE_IN_OUT);
  const d = `M ${x - 6} ${y + 3} L ${x + w + 6} ${y - 3}`;
  return (
    <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }} width="100%" height="100%">
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={w + 20} strokeDashoffset={(w + 20) * (1 - p)} />
    </svg>
  );
};

/** Arrow drawn from (x1,y1) to (x2,y2) with a slight curve and a two-stroke head. */
export const Arrow: React.FC<Common & { x1: number; y1: number; x2: number; y2: number; bend?: number }> = ({ x1, y1, x2, y2, bend = 40, start, dur = 14, color = PENCIL, width = 3 }) => {
  const f = useCurrentFrame();
  const p = t(f, start, start + dur, 0, 1, EASE_IN_OUT);
  const head = t(f, start + dur - 2, start + dur + 6, 0, 1);
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - bend;
  const ang = Math.atan2(y2 - my, x2 - mx);
  const hl = 16;
  const h1 = `M ${x2} ${y2} L ${x2 - hl * Math.cos(ang - 0.45)} ${y2 - hl * Math.sin(ang - 0.45)}`;
  const h2 = `M ${x2} ${y2} L ${x2 - hl * Math.cos(ang + 0.45)} ${y2 - hl * Math.sin(ang + 0.45)}`;
  const len = Math.hypot(x2 - x1, y2 - y1) * 1.3;
  return (
    <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }} width="100%" height="100%">
      <path d={`M ${x1} ${y1} Q ${mx} ${my}, ${x2} ${y2}`} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
      <path d={h1} stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={hl} strokeDashoffset={hl * (1 - head)} />
      <path d={h2} stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={hl} strokeDashoffset={hl * (1 - head)} />
    </svg>
  );
};

/**
 * Margin note in the site's voice: Newsreader italic, written in letter by
 * letter (like the hero's "clarity"). Keep notes under ~8 words.
 */
export const Note: React.FC<{ x: number; y: number; text: string; start: number; color?: string; size?: number; maxWidth?: number; align?: 'left' | 'right' }> = ({ x, y, text, start, color = PENCIL, size = 30, maxWidth = 360, align = 'left' }) => {
  const f = useCurrentFrame();
  const n = Math.floor(t(f, start, start + Math.max(10, text.length * 1.2), 0, text.length, (v) => v));
  return (
    <div style={{ position: 'absolute', left: x, top: y, maxWidth, fontFamily: SITE_DISPLAY, fontStyle: 'italic', fontSize: size, lineHeight: 1.15, color, textAlign: align, whiteSpace: 'pre-wrap' }}>
      <span>{text.slice(0, n)}</span>
      <span style={{ opacity: 0 }}>{text.slice(n)}</span>
    </div>
  );
};

'use client';

import { useEffect, useRef } from 'react';

/**
 * The hero's living layer: construction lines, the way a plan gets drawn.
 * Guidelines and compass arcs snap to the 32px drafting grid, draw in, hold,
 * and fade; some pass through the pointer, so the drawing answers you.
 *
 * Budget: ≤ 9 strokes on screen, 30 fps, DPR capped at 1.5, paused when the
 * hero is off screen or the tab is hidden. Reduced motion: one still drawing.
 */

type Stroke = {
  kind: 'h' | 'v' | 'd' | 'arc';
  x1: number; y1: number; x2: number; y2: number;
  r: number; a0: number; a1: number;
  born: number; draw: number; hold: number; fade: number;
  label: string | null;
  alpha: number;
};

const G = 32;
const snap = (v: number) => Math.round(v / G) * G;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export function DraftCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext('2d');
    if (!c || !ctx) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    let colour = '#9DB0FF';
    const strokes: Stroke[] = [];
    const ptr = { x: -1, y: -1, t: 0 };

    const resize = () => {
      const r = c.getBoundingClientRect();
      w = r.width;
      h = r.height;
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      colour = getComputedStyle(c).color || colour;
      if (calm) paint(performance.now());
    };

    const spawn = (now: number, settled = false) => {
      const nearPtr = fine && ptr.x >= 0 && now - ptr.t < 2500 && Math.random() < 0.45;
      const px = nearPtr ? snap(ptr.x) : snap(rnd(0, w));
      const py = nearPtr ? snap(ptr.y) : snap(rnd(0, h));
      const roll = Math.random();
      const kind: Stroke['kind'] = roll < 0.36 ? 'h' : roll < 0.68 ? 'v' : roll < 0.9 ? 'arc' : 'd';
      const s: Stroke = {
        kind, x1: px, y1: py, x2: px, y2: py, r: 0, a0: 0, a1: 0,
        born: settled ? now - 99999 : now,
        draw: rnd(1400, 2600), hold: rnd(2600, 5200), fade: rnd(1600, 2600),
        label: null,
        alpha: rnd(0.22, 0.42),
      };
      if (kind === 'h') {
        const len = snap(rnd(w * 0.25, w * 0.6));
        s.x1 = snap(rnd(-G, w - len)); s.x2 = s.x1 + len;
        if (Math.random() < 0.55) s.label = String(len);
      } else if (kind === 'v') {
        const len = snap(rnd(h * 0.3, h * 0.75));
        s.y1 = snap(rnd(-G, h - len)); s.y2 = s.y1 + len;
        if (Math.random() < 0.4) s.label = String(len);
      } else if (kind === 'd') {
        const len = snap(rnd(160, 360));
        s.x2 = px + len; s.y2 = py - len;
      } else {
        s.r = snap(rnd(96, Math.min(320, h * 0.5)));
        s.a0 = rnd(0, Math.PI * 2);
        s.a1 = s.a0 + rnd(Math.PI * 0.5, Math.PI * 1.6);
      }
      strokes.push(s);
    };

    const tick = (x: number, y: number, vertical: boolean) => {
      if (vertical) { ctx.moveTo(x - 5, y); ctx.lineTo(x + 5, y); }
      else { ctx.moveTo(x, y - 5); ctx.lineTo(x, y + 5); }
    };

    function paint(now: number) {
      ctx!.clearRect(0, 0, w, h);
      ctx!.strokeStyle = colour;
      ctx!.fillStyle = colour;
      ctx!.lineWidth = 1;
      ctx!.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';

      for (let i = strokes.length - 1; i >= 0; i--) {
        const s = strokes[i];
        const age = now - s.born;
        const life = s.draw + s.hold + s.fade;
        if (!calm && age > life) { strokes.splice(i, 1); continue; }
        const p = calm ? 1 : ease(Math.min(1, age / s.draw));
        const fadeT = calm ? 0 : Math.max(0, (age - s.draw - s.hold) / s.fade);
        ctx!.globalAlpha = s.alpha * (1 - fadeT);
        ctx!.beginPath();
        if (s.kind === 'arc') {
          ctx!.arc(s.x1, s.y1, s.r, s.a0, s.a0 + (s.a1 - s.a0) * p);
          // the compass point
          ctx!.moveTo(s.x1 - 4, s.y1); ctx!.lineTo(s.x1 + 4, s.y1);
          ctx!.moveTo(s.x1, s.y1 - 4); ctx!.lineTo(s.x1, s.y1 + 4);
        } else {
          const ex = s.x1 + (s.x2 - s.x1) * p;
          const ey = s.y1 + (s.y2 - s.y1) * p;
          ctx!.moveTo(s.x1, s.y1);
          ctx!.lineTo(ex, ey);
          if (s.kind !== 'd') {
            tick(s.x1, s.y1, s.kind === 'v');
            if (p >= 1) tick(s.x2, s.y2, s.kind === 'v');
          }
        }
        ctx!.stroke();
        if (s.label && p >= 1) {
          ctx!.globalAlpha *= 0.85;
          if (s.kind === 'h') ctx!.fillText(s.label, (s.x1 + s.x2) / 2 - 10, s.y1 - 6);
          else ctx!.fillText(s.label, s.x1 + 6, (s.y1 + s.y2) / 2);
        }
      }

      // the pointer: a hairline crosshair and its position on the grid
      if (fine && !calm && ptr.x >= 0 && now - ptr.t < 4000) {
        const a = Math.max(0, 1 - (now - ptr.t - 2500) / 1500);
        ctx!.globalAlpha = 0.1 * Math.min(1, a);
        ctx!.beginPath();
        ctx!.moveTo(0, ptr.y); ctx!.lineTo(w, ptr.y);
        ctx!.moveTo(ptr.x, 0); ctx!.lineTo(ptr.x, h);
        ctx!.stroke();
        ctx!.globalAlpha = 0.55 * Math.min(1, a);
        ctx!.beginPath();
        ctx!.arc(ptr.x, ptr.y, 5, 0, Math.PI * 2);
        ctx!.stroke();
        ctx!.fillText(`${snap(ptr.x) / G}·${snap(ptr.y) / G}`, ptr.x + 10, ptr.y - 10);
      }
      ctx!.globalAlpha = 1;
    }

    const ro = new ResizeObserver(resize);
    ro.observe(c);
    resize();

    if (calm) {
      for (let i = 0; i < 7; i++) spawn(performance.now(), true);
      paint(performance.now());
      return () => ro.disconnect();
    }

    // open with a few strokes already under way, so the hero is never empty
    const t0 = performance.now();
    for (let i = 0; i < 4; i++) {
      spawn(t0);
      strokes[strokes.length - 1].born = t0 - i * 700;
    }

    let raf = 0;
    let last = 0;
    let nextSpawn = t0 + 900;
    let running = false;

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return; // ~30 fps is plenty for slow lines
      last = now;
      if (now > nextSpawn && strokes.length < 9) {
        spawn(now);
        nextSpawn = now + rnd(700, 1500);
      }
      paint(now);
    };
    const start = () => {
      if (running || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    let onScreen = false;
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    io.observe(c);
    const onVis = () => (document.hidden ? stop() : onScreen && start());
    document.addEventListener('visibilitychange', onVis);

    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      ptr.x = e.clientX - r.left;
      ptr.y = e.clientY - r.top;
      ptr.t = performance.now();
    };
    if (fine) window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={ref} className="h-atmos__canvas" aria-hidden="true" />;
}

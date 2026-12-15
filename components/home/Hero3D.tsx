'use client';

import { useEffect, useRef } from 'react';
import { detectTier } from './hero3d/tier';
import type { HeroScene } from './hero3d/scene';

/**
 * Mounts the hero's WebGL scene (./hero3d/scene.ts) behind the headline.
 *
 * Progressive: the page paints with the CSS stage first; three.js is fetched
 * when the browser is idle, and the canvas fades in over the stage only after
 * its first frame. Devices without WebGL2, software renderers and Save-Data
 * keep the CSS stage alone. Rendering runs only while the hero is on screen
 * and the tab is visible; reduced motion gets one still frame.
 */
export function Hero3D() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const tier = detectTier();
    if (tier === 'none') return;

    const stage = host.closest('.h-stage');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let scene: HeroScene | null = null;
    let cancelled = false;
    let visible = true;
    const off: Array<() => void> = [];

    const sync = () => {
      if (!scene) return;
      if (visible && !document.hidden) scene.start();
      else scene.stop();
    };

    const boot = async () => {
      const { createHeroScene } = await import('./hero3d/scene');
      if (cancelled) return;
      try {
        scene = createHeroScene(host, {
          tier,
          still,
          onReady: () => {
            host.classList.add('is-on');
            stage?.classList.add('has-3d');
          },
          onLost: () => {
            host.classList.remove('is-on');
            stage?.classList.remove('has-3d');
          },
        });
      } catch {
        return; // no context: the CSS stage stays
      }
      const s = scene;

      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        sync();
      });
      io.observe(host);
      off.push(() => io.disconnect());

      const onVis = () => sync();
      document.addEventListener('visibilitychange', onVis);
      off.push(() => document.removeEventListener('visibilitychange', onVis));

      let rq = 0;
      const ro = new ResizeObserver(() => {
        cancelAnimationFrame(rq);
        rq = requestAnimationFrame(() => s.resize());
      });
      ro.observe(host);
      off.push(() => {
        ro.disconnect();
        cancelAnimationFrame(rq);
      });

      if (!still) {
        if (fine) {
          const onMove = (e: PointerEvent) =>
            s.pointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
          const onLeave = () => s.pointer(0, 0);
          window.addEventListener('pointermove', onMove, { passive: true });
          document.documentElement.addEventListener('pointerleave', onLeave);
          off.push(() => {
            window.removeEventListener('pointermove', onMove);
            document.documentElement.removeEventListener('pointerleave', onLeave);
          });
        }
        const onScroll = () => s.scroll(window.scrollY / Math.max(1, host.offsetHeight));
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        off.push(() => window.removeEventListener('scroll', onScroll));
      }

      sync();
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const idle = w.requestIdleCallback
      ? w.requestIdleCallback(() => void boot().catch(() => {}), { timeout: 1200 })
      : window.setTimeout(() => void boot().catch(() => {}), 250);

    return () => {
      cancelled = true;
      if (w.cancelIdleCallback) w.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      off.forEach((fn) => fn());
      scene?.dispose();
      host.classList.remove('is-on');
      stage?.classList.remove('has-3d');
    };
  }, []);

  return <div ref={ref} className="h-hero__gl" aria-hidden="true" />;
}

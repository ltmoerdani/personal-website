'use client';

import { useEffect } from 'react';

/**
 * One pointer listener for the whole page. Every visible `[data-lamp]` layer
 * gets the pointer position in its own coordinates (--lx, --ly) and --lo = 1
 * while the pointer is over the page. At most one write per frame; nothing
 * runs on touch screens or with reduced motion.
 */
export function Lamp() {
  // Pause the ambient loops (aurora, compass, button ring) in sections
  // that are off screen: they cost nothing while nobody can see them.
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle('is-off', !e.isIntersecting));
    });
    document.querySelectorAll('.has-atmos').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || calm) return;

    const visible = new Set<HTMLElement>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) visible.add(el);
        else {
          visible.delete(el);
          el.style.setProperty('--lo', '0');
        }
      });
    });
    document.querySelectorAll<HTMLElement>('[data-lamp]').forEach((el) => io.observe(el));

    let x = -1;
    let y = -1;
    let on = false;
    let raf = 0;
    const apply = () => {
      raf = 0;
      visible.forEach((el) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--lx', `${x - r.left}px`);
        el.style.setProperty('--ly', `${y - r.top}px`);
        el.style.setProperty('--lo', on ? '1' : '0');
      });
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      on = true;
      schedule();
    };
    const onLeave = () => {
      on = false;
      schedule();
    };
    const onScroll = () => {
      if (on) schedule();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return null;
}

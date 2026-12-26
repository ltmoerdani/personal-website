'use client';

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  ReactNode,
  ElementType,
} from 'react';

type RevealProps = {
  children: ReactNode;
  /** Stagger index — multiplied by 110ms for the delay. */
  index?: number;
  as?: ElementType;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
};

// Arm before paint on the client so the hidden state never flashes; fall back
// to a plain effect during server rendering.
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Wraps children in an element that fades up when scrolled into view.
 * Mirrors the IntersectionObserver effect from the original v3 site.
 *
 * The content is never a hostage of the script: `data-reveal` (the thing that
 * hides it) is only added once the effect has confirmed it can animate, so
 * server HTML, a failed observer, a slow bundle and reduced-motion readers all
 * show the content. Only opacity and transform animate — no layout shift.
 */
export function Reveal({
  children,
  index = 0,
  as: Tag = 'div',
  className,
  style,
  id,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  // Armed = the script can animate, so hiding it is safe.
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const calm =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Reader asked for less motion, or there is no observer: just show it.
    if (calm || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    // Already on screen (first paint, or a slow bundle that mounted late):
    // reveal it now, before the hidden state is ever applied, so it never flashes.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVisible(true);
      return;
    }

    let io: IntersectionObserver | null = null;
    let reported = false;
    try {
      io = new IntersectionObserver(
        (entries) => {
          reported = true;
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisible(true);
              io?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      );
      io.observe(el);
      setArmed(true);
    } catch {
      // Observer unavailable: never hide the content.
      io?.disconnect();
      setVisible(true);
      return;
    }

    // Safety net: an observer that never reports at all (throttled tab, odd
    // scroll container) must not leave the content invisible for good.
    const failsafe = window.setTimeout(() => {
      if (!reported) setVisible(true);
    }, 2000);

    return () => {
      window.clearTimeout(failsafe);
      io?.disconnect();
    };
  }, []);

  return (
    <Tag
      ref={ref as never}
      id={id}
      data-reveal={armed ? '' : undefined}
      data-reveal-index={index}
      className={`${visible ? 'is-visible' : ''} ${className ?? ''}`}
      style={{ ...style, ['--reveal-index' as string]: index } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';

/** True once the element has entered the viewport; never flips back. */
export function useInView<T extends Element>(threshold = 0.35, rootMargin = '0px') {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin, inView]);

  return { ref, inView };
}

/** Adds .is-in to an element when it scrolls into view. */
export function InView({
  as: Tag = 'div',
  className = '',
  children,
  threshold,
  ...rest
}: {
  as?: 'div' | 'li' | 'section' | 'figure' | 'p';
  className?: string;
  children: React.ReactNode;
  threshold?: number;
} & React.HTMLAttributes<HTMLElement>) {
  const { ref, inView } = useInView<HTMLElement>(threshold ?? 0.2);
  return (
    <Tag ref={ref as never} className={`${className} ${inView ? 'is-in' : ''}`} {...rest}>
      {children}
    </Tag>
  );
}

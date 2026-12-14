'use client';

import './styles/redline.css';

/**
 * The site's one highlight idea: an editor's blue pencil. The vague word is
 * struck through with a hand-drawn stroke, a caret marks the insertion, and
 * the precise word is written in. Purely visual; the parent supplies the
 * readable sentence for assistive tech.
 *
 * `play` starts the sequence; `delay` (ms) offsets it.
 */
export function Redline({
  from,
  to,
  play,
  delay = 0,
}: {
  from: string;
  to: string;
  play: boolean;
  delay?: number;
}) {
  return (
    <span className="h-red" aria-hidden="true">
      <RedlineFrom from={from} play={play} delay={delay} />
      <RedlineTo to={to} play={play} delay={delay} />
    </span>
  );
}

type PartProps = { play: boolean; delay?: number };

/**
 * The two halves of an edit, for when the strike and the correction have to sit
 * on different lines (the hero headline sets its lines by hand). Each half
 * carries its own `is-on`, so they animate as one sequence either way.
 */
export function RedlineFrom({ from, caret = false, play, delay = 0 }: PartProps & { from: string; caret?: boolean }) {
  return (
    <span
      className={`h-red ${play ? 'is-on' : ''}`}
      style={{ ['--red-delay' as string]: `${delay}ms` }}
      aria-hidden="true"
    >
      <span className="h-red__from">
        {from}
        <svg className="h-red__strike" viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false">
          <path d="M1 13 C 22 9, 41 14, 60 10 S 88 8, 99 9" pathLength={1} />
        </svg>
      </span>
      {caret && <span className="h-red__caret">‸</span>}
    </span>
  );
}

export function RedlineTo({ to, caret = true, play, delay = 0 }: PartProps & { to: string; caret?: boolean }) {
  return (
    <span
      className={`h-red ${play ? 'is-on' : ''}`}
      style={{ ['--red-delay' as string]: `${delay}ms` }}
      aria-hidden="true"
    >
      {caret && <span className="h-red__caret">‸</span>}
      <span className="h-red__to">{to}</span>
    </span>
  );
}

/** Pencil underline for a single word (used once, in the closing). */
export function PencilUnderline({ children, play }: { children: React.ReactNode; play: boolean }) {
  return (
    <span className={`h-under ${play ? 'is-on' : ''}`}>
      {children}
      <svg className="h-under__line" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M2 8 C 25 4, 50 10, 75 6 S 95 5, 98 7" pathLength={1} />
      </svg>
    </span>
  );
}

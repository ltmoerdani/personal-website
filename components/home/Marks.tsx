import type { SVGProps } from 'react';

/**
 * Small shared marks for the home page: language and country flags, the
 * VS Code product mark, and the pencil tick used on "done before" evidence.
 * All are inline SVG: no icon dependency, no emoji flags (which render as
 * letters on Windows). Decorative only; the surrounding text always names
 * the language, country or product.
 */
type IconProps = SVGProps<SVGSVGElement>;

function Frame() {
  return (
    <rect
      x="0.5"
      y="0.5"
      width="23"
      height="15"
      rx="1.5"
      fill="none"
      stroke="currentColor"
      strokeOpacity="0.28"
    />
  );
}

export function FlagId(props: IconProps) {
  return (
    <svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true" focusable="false" {...props}>
      <rect width="24" height="8" fill="#CE1126" />
      <rect y="8" width="24" height="8" fill="#FFFFFF" />
      <Frame />
    </svg>
  );
}

export function FlagEn(props: IconProps) {
  return (
    <svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true" focusable="false" {...props}>
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0l24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.2" />
      <path d="M12 0v16M0 8h24" stroke="#FFFFFF" strokeWidth="5" />
      <path d="M12 0v16M0 8h24" stroke="#C8102E" strokeWidth="2.6" />
      <Frame />
    </svg>
  );
}

export function FlagNo(props: IconProps) {
  return (
    <svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true" focusable="false" {...props}>
      <rect width="24" height="16" fill="#BA0C2F" />
      <rect x="6.5" width="5" height="16" fill="#FFFFFF" />
      <rect y="5.5" width="24" height="5" fill="#FFFFFF" />
      <rect x="8" width="2" height="16" fill="#00205B" />
      <rect y="7" width="24" height="2" fill="#00205B" />
      <Frame />
    </svg>
  );
}

export function FlagUs(props: IconProps) {
  const stripes = [0, 2.46, 4.92, 7.38, 9.85, 12.31, 14.77];
  return (
    <svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true" focusable="false" {...props}>
      <rect width="24" height="16" fill="#FFFFFF" />
      {stripes.map((y) => (
        <rect key={y} y={y} width="24" height="1.23" fill="#B22234" />
      ))}
      <rect width="10.2" height="8.62" fill="#3C3B6E" />
      <g fill="#FFFFFF">
        <circle cx="2" cy="2" r="0.55" />
        <circle cx="5" cy="1.6" r="0.55" />
        <circle cx="8" cy="2" r="0.55" />
        <circle cx="3.5" cy="4.2" r="0.55" />
        <circle cx="6.6" cy="4.2" r="0.55" />
        <circle cx="2" cy="6.6" r="0.55" />
        <circle cx="5" cy="6.4" r="0.55" />
        <circle cx="8" cy="6.6" r="0.55" />
      </g>
      <Frame />
    </svg>
  );
}

/** Visual Studio Code mark (Simple Icons path, brand blue). */
export function VsCodeMark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" {...props}>
      <path
        fill="#007ACC"
        d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z"
      />
    </svg>
  );
}

/** Hand-drawn tick: the editor's blue pencil marking evidence. */
export function PencilTick(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M2.6 10.8c2.1 1.4 3.8 3 5 4.9 2.6-4.1 5.9-7.7 10-10.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

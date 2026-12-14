import React from 'react';

/**
 * Renders a product's real icon from its verbatim SVG source, so icons are the
 * library's own paths, not look-alikes.
 *
 * `svg` is the inner markup copied from the icon library, e.g. lucide-react's
 * `<path d="..."/><circle cx="12" cy="12" r="3"/>`. Defaults follow lucide /
 * tabler outline icons (24 viewBox, stroke 2, round caps). For filled sets
 * (heroicons solid, codicons, MUI) pass `fill` and `stroke="none"`.
 */
export const Icon: React.FC<{
  svg: string;
  size?: number;
  color?: string;
  strokeWidth?: number;
  viewBox?: string;
  fill?: string;
  stroke?: string;
  style?: React.CSSProperties;
}> = ({ svg, size = 16, color = 'currentColor', strokeWidth = 2, viewBox = '0 0 24 24', fill = 'none', stroke, style }) => (
  <svg
    width={size}
    height={size}
    viewBox={viewBox}
    fill={fill === 'currentColor' ? color : fill}
    stroke={stroke ?? color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: 'block', flex: 'none', color, ...style }}
    dangerouslySetInnerHTML={{ __html: svg }}
  />
);

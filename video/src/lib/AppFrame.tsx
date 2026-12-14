import React from 'react';
import { W, H } from './motion';

/**
 * Lays a product screen out in its own CSS pixels, then scales it to fill the
 * 1600x1000 canvas. Write the UI with the exact px values from the product's
 * source (Tailwind classes, CSS variables) and they stay true.
 *
 * Default viewport 1280x800 (x1.25): a real desktop breakpoint, and the scale
 * keeps 14px product text at 17.5px on the canvas so it survives the downscale
 * on the site. Use 1440x900 (x1.111) only if the layout needs the room.
 *
 * Scene coordinates for the Redline layer, Cursor and portrait Camera are still
 * canvas px: canvas = app px * (1600 / width). Use `toCanvas` to convert.
 */
export const AppFrame: React.FC<{
  width?: number;
  background: string;
  fontFamily: string;
  color?: string;
  children: React.ReactNode;
}> = ({ width = 1280, background, fontFamily, color, children }) => {
  const scale = W / width;
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, overflow: 'hidden', background }}>
      <div
        style={{
          position: 'absolute', left: 0, top: 0, width, height: H / scale,
          transform: `scale(${scale})`, transformOrigin: '0 0',
          fontFamily, color, WebkitFontSmoothing: 'antialiased', overflow: 'hidden',
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** App px -> canvas px for an AppFrame of the given width. */
export const toCanvas = (px: number, width = 1280) => px * (W / width);

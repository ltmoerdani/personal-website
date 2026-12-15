import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { EASE_IN_OUT, W, H } from './motion';

/** Portrait (phone) canvas. 4:5 reads well in a single column on a phone. */
export const PW = 1080;
export const PH = 1350;

/**
 * One camera key: at `frame`, centre the view on scene point (x, y) at `zoom`
 * (scene px -> portrait px). Scene coordinates are the 1600x1000 exhibit canvas.
 * zoom must be >= PH / H (1.35) so the scene always fills the frame; the camera
 * clamps x/y so it never shows past the scene's edges.
 */
export type CamKey = [frame: number, x: number, y: number, zoom: number];

const lerp = (f: number, keys: CamKey[], i: 1 | 2 | 3) =>
  interpolate(
    f,
    keys.map((k) => k[0]),
    keys.map((k) => k[i]),
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IN_OUT },
  );

/**
 * Renders a 1600x1000 exhibit scene inside the portrait canvas and moves a
 * virtual camera over it. Hold each framing long enough to read (>= 1.5 s);
 * camera moves take 12 to 20 frames. Keep the first and last key identical so
 * the loop stays seamless.
 */
export const Camera: React.FC<{ keys: CamKey[]; background: string; children: React.ReactNode }> = ({ keys, background, children }) => {
  const f = useCurrentFrame();
  const z = Math.max(PH / H, lerp(f, keys, 3));
  const halfW = PW / 2 / z;
  const halfH = PH / 2 / z;
  const cx = Math.min(W - halfW, Math.max(halfW, lerp(f, keys, 1)));
  const cy = Math.min(H - halfH, Math.max(halfH, lerp(f, keys, 2)));
  return (
    <AbsoluteFill style={{ background, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: W,
          height: H,
          transformOrigin: '0 0',
          transform: `translate(${PW / 2 - cx * z}px, ${PH / 2 - cy * z}px) scale(${z})`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

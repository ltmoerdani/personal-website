import React from 'react';
import { useCurrentFrame } from 'remotion';
import { path } from './motion';

/** macOS-style pointer following keyframes [[frame,x,y],...]; `clicks` = frames where it presses. */
export const Cursor: React.FC<{ keys: [number, number, number][]; clicks?: number[]; dark?: boolean }> = ({ keys, clicks = [], dark }) => {
  const f = useCurrentFrame();
  const { x, y } = path(f, keys);
  const pressed = clicks.some((c) => f >= c && f < c + 5);
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `scale(${pressed ? 0.86 : 1})`, transformOrigin: '4px 4px', zIndex: 50 }}>
      <svg width="30" height="36" viewBox="0 0 30 36">
        <path d="M3 2 L3 28 L10 21 L15 33 L20 31 L15 19 L25 19 Z" fill={dark ? '#fff' : '#111'} stroke={dark ? '#111' : '#fff'} strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

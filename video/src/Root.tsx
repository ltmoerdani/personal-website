import React from 'react';
import { Composition } from 'remotion';
import { EXHIBITS } from './exhibits';
import { FPS, W, H } from './lib/motion';
import { PORTRAITS } from './portrait';
import { PW, PH } from './lib/Camera';

export const Root: React.FC = () => (
  <>
    {EXHIBITS.map((e) => (
      <Composition key={e.id} id={e.id} component={e.component} durationInFrames={Math.round(e.seconds * FPS)} fps={FPS} width={W} height={H} />
    ))}
    {PORTRAITS.map((e) => (
      <Composition key={e.id} id={e.id} component={e.component} durationInFrames={Math.round(e.seconds * FPS)} fps={FPS} width={PW} height={PH} />
    ))}
  </>
);

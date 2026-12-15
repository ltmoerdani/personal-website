// Portrait (phone) cuts: the same scenes, framed by a moving camera.
// Each exhibit's camera path lives in src/portrait/<id>.ts so it can be tuned alone.
import React from 'react';
import { Camera, CamKey } from './lib/Camera';
import { EXHIBITS } from './exhibits';
import { keys as proArchery, background as proArcheryBg } from './portrait/pro-archery';
import { keys as proArcheryShop, background as proArcheryShopBg } from './portrait/pro-archery-shop';
import { keys as myArchery, background as myArcheryBg } from './portrait/myarchery';
import { keys as campaignForge, background as campaignForgeBg } from './portrait/campaignforge';
import { keys as openCode, background as openCodeBg } from './portrait/opencode';
import { keys as blazz, background as blazzBg } from './portrait/blazz';

const CAMS: Record<string, { keys: CamKey[]; background: string }> = {
  'pro-archery': { keys: proArchery, background: proArcheryBg },
  'pro-archery-shop': { keys: proArcheryShop, background: proArcheryShopBg },
  myarchery: { keys: myArchery, background: myArcheryBg },
  campaignforge: { keys: campaignForge, background: campaignForgeBg },
  opencode: { keys: openCode, background: openCodeBg },
  blazz: { keys: blazz, background: blazzBg },
};

export const PORTRAITS = EXHIBITS.map((e) => {
  const cam = CAMS[e.id];
  const Scene = e.component;
  const Portrait: React.FC = () => (
    <Camera keys={cam.keys} background={cam.background}>
      <Scene />
    </Camera>
  );
  return { id: `${e.id}-m`, component: Portrait, seconds: e.seconds };
});

import type { CamKey } from '../lib/Camera';

// Camera path for the 1080x1350 phone cut of the Blazz inbox (scene: src/exhibits/Blazz.tsx).
// Scene coordinates are canvas px (AppFrame app px * 1.25).
// Beats at 30 fps:
//   0-40    list: Dinda Ayu row + its unread badge (Raka row below)
//   40-56   move to the thread as the inbound message arrives (T_IN=34)
//   56-96   thread: inbound bubble, cursor travels to Sparkles
//   96-120  popover opens (POPOVER=100, loading) framed with the composer
//   120-158 suggestion shown, "Pakai" inside frame
//   158-216 composer filled ("Pakai" press at 158), Send press at 214
//   216-242 sent bubble + ticks + pencil circle (CIRCLE_IN=224)
//   228-284 note writes (NOTE_IN=228, complete ~258, held to 283)
//   284-294 hold the finished state while the veil closes
//   294-300 flat base colour (screen reset hidden, looping into frame 0)
export const background = '#f8fafc';
export const keys: CamKey[] = [
  [0, 440, 470, 1.85],
  [40, 440, 470, 1.85],
  [56, 1000, 600, 1.7],
  [96, 1000, 600, 1.7],
  [120, 1180, 890, 1.8],
  [158, 1180, 890, 1.8],
  [176, 1250, 935, 1.55],
  [294, 1250, 935, 1.55],
];

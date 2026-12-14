import type { CamKey } from '../lib/Camera';

// Portrait cut for the pro-archery exhibit (12 s, 360 frames). Scene timings from
// src/exhibits/ProArchery.tsx: inventory holds 0-150; the Easton row flips Draft ->
// Publish at 128-136; slide to POS 150-164; clicks into the cart at 166/186, qty plus
// at 204; GRAND TOTAL counts up from 166 and settles at 230 (holds to 346); pencil
// circle 236-256, note from 246; return to inventory 346-358; loop fade 350-360.
// Scene coords are canvas px = app px * 1.111.
export const background = '#FFFFFF';
export const keys: CamKey[] = [
  [0, 842, 440, 1.7], // inventory rows: SKU through status (scene x 524-1160)
  [56, 842, 440, 1.7],
  [74, 720, 610, 1.8], // the Easton Draft row about to flip (SKU, name, status)
  [120, 720, 610, 1.8],
  [132, 720, 610, 1.8], // hold through the flip and status change
  [150, 460, 500, 1.72], // slide lands; POS left panel (branch, scanner, products)
  [186, 460, 500, 1.72],
  [198, 520, 560, 1.7], // products clicked into the cart
  [214, 520, 560, 1.7],
  [226, 1200, 800, 1.38], // count-up settles; note + GRAND TOTAL label/amount + circle inside
  [346, 1200, 800, 1.38],
  [356, 842, 440, 1.7], // back to the frame-0 framing
  [360, 842, 440, 1.7],
];

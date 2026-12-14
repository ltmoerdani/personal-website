import type { CamKey } from '../lib/Camera';

// Portrait cut for the pro-archery exhibit (12 s, 360 frames). Scene timings from src/exhibits/ProArchery.tsx:
// rows 30-106, footer count 30-120, slide to POS 150-172, clicks 196/222/246, cart total 199-260,
// redline circle 286-304, note 296+.
export const background = '#000';
export const keys: CamKey[] = [
  [0, 1108, 625, 1.8], // inventory rows: product names + status pills
  [60, 1108, 625, 1.8],
  [80, 528, 625, 1.8], // footer count "Showing 1 to 5 of 709"
  [140, 528, 625, 1.8],
  [160, 532, 590, 1.8], // POS product cards being clicked
  [262, 532, 590, 1.8],
  [282, 1208, 560, 1.38], // cart amounts + GRAND TOTAL + circle + note (scene right edge)
  [332, 1208, 560, 1.38],
  [352, 1108, 625, 1.8], // back to frame-0 framing
  [360, 1108, 625, 1.8],
];

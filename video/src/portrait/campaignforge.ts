import type { CamKey } from '../lib/Camera';

// Portrait framing for the CampaignForge exhibit (10 s = 300 frames).
// Scene geometry (1600x1000): brief panel x 300-1300, output panel x 300-1300 y 110-870,
// tab strip y 110-170, ad cards start y 190, pencil circle x 280-1120 y 92-186, note x 1322.
// Story: form (0-120) -> generate + output + tab strip/cards (120-215) -> pencil circle on
// the tab counts (225-243) -> pan to the note (244-250) -> hold on note -> back to frame 0.
export const background = '#0a0a0a';
export const keys: CamKey[] = [
  [0, 662, 500, 1.6],     // brief form: labels, typed fields, Generate button
  [214, 662, 500, 1.6],   // hold through generating line, output, cards cascade, tab switches
  [232, 720, 500, 1.6],   // circle on tab-strip counts (draws 225-243), "3 emails" count kept in frame
  [250, 1262, 500, 1.6],  // pan right so the note (x 1322+) is fully in frame while it writes
  [278, 1262, 500, 1.6],  // hold on note
  [294, 662, 500, 1.6],   // return to frame-0 framing
  [300, 662, 500, 1.6],   // identical to frame 0 for a seamless loop
];

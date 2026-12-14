import type { CamKey } from '../lib/Camera';

// Portrait framing for the CampaignForge exhibit (12 s = 360 frames).
//
// Scene geometry (1600x1000 canvas; app px x1.25, AppFrame width 1280):
// - Nav: y 0..71. Content column: app x 88..1192 -> canvas x 110..1490.
// - Brief form: app x 88..780 y 187..801 -> canvas x 110..975 y 234..1001.
// - Generating column: app x 300..980, y 120.. -> canvas x 375..1225, y 150..1210.
// - Results: consistency bar canvas y 111..169; tab strip canvas y 185..241;
//   cards start canvas y 327.
// - Note "one brief, whole campaign": app x 826..~1185, y 158..187 ->
//   canvas x 1032..1481, y 198..234 (types 288-306). It sits at the right end of
//   the tab strip, so the camera frames it while the tab strip reveals left to right.
// - Pencil ring on the tab counts: app x 146..666 y 145..185 -> canvas x 182..832
//   y 181..231 (draws 320-337).
// - The two marks are far apart, so the camera shows the note during its write and
//   then moves to the tab row for the ring. Each mark is held >= 40 frames at a hold.
export const background = '#0a0a0a';
export const keys: CamKey[] = [
  [0, 470, 560, 1.6],      // brief form: labels, typed fields, Generate button
  [134, 470, 560, 1.6],    // hold while the brief finishes typing
  [150, 760, 520, 1.7],    // Generate click; card swaps to the generating column
  [250, 760, 520, 1.7],    // hold through the three sections and the locked Deploy Hub
  [282, 1252, 430, 1.7],   // pan right: the note (canvas x 1032..1481) fully in view
  [310, 1252, 430, 1.7],   // hold through the whole note (types 288-306)
  [326, 500, 415, 1.95],   // pan left to the tab counts for the ring (draws 320-337)
  [352, 500, 415, 1.95],   // hold on the ring
  [360, 500, 415, 1.95],   // hold
  [372, 500, 415, 1.95],   // hold through the Email Sequence tab
  [388, 730, 620, 1.7],    // Landing Page tab: pills + white preview panel
  [408, 730, 620, 1.7],    // hold
  [420, 470, 560, 1.6],    // identical to frame 0 for a seamless loop
];

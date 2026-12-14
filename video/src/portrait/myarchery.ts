import type { CamKey } from '../lib/Camera';

// Portrait cut for the MyArchery exhibit (myarchery-m). Scene: src/exhibits/MyArchery.tsx.
// Timeline: taps 36-120, save press 138, row move 150-184, circle 240-258, note 261-289, fade 318-330.
export const background = '#EEF1F4';
export const keys: CamKey[] = [
  [0, 300, 542, 1.8], // phone keypad, slots, total, save button all in frame (view x 0-600 keeps the board out)
  [138, 300, 542, 1.8], // hold through the last tap and the save press
  [150, 995, 578, 1.6], // pan to leaderboard rows 1-5 + LIVE badge; arrives as the row move starts
  [218, 995, 578, 1.6], // hold on the row move
  [232, 1040, 500, 1.35], // settle on row 2 before the circle draws at 240; 1.35 is the widest the camera allows
  [300, 1040, 500, 1.35], // hold on circle + note
  [320, 300, 542, 1.8], // back to the frame-0 framing as the fade starts
  [330, 300, 542, 1.8], // identical to frame 0 for a seamless loop
];

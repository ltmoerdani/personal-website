import type { CamKey } from '../lib/Camera';

// Portrait cut for the MyArchery exhibit (myarchery-m). Scene: src/exhibits/MyArchery.tsx.
// Layout: phone (scoring app) x 24-395, y 36-838; live page x 390+ (card x 724-1541);
// pencil loop round Raka's row (rank 2) x ~739-1258 at y 449-491; note x 724-1144 at y 814.
// Timeline: taps 30-106, 6th arrow -> Ringkasan Rambahan at 106, save 130, next end 136,
// row move 145-179, Circle 210-228, Note 219-254 (fully typed by 254, held to the fade).
export const background = '#EEF1F4';
export const keys: CamKey[] = [
  [0, 209, 437, 1.66], // phone: header, keypad, save button in frame (view 651x813)
  [150, 209, 437, 1.66], // hold through the taps, the summary switch and the save press
  // z 1.6 (brief minimum): view x 653-1328, y 156-1000 — circled row (449-491) and full
  // note (814-850, ends at x 1144) are both inside with margin.
  [170, 991, 578, 1.6], // pan to the card before the rank move
  [215, 991, 578, 1.6], // hold on the rank move and the loop drawing over row 2
  [292, 991, 578, 1.6], // hold while the note types out (complete by 254) and is read
  [318, 209, 437, 1.66], // back to the frame-0 framing as the fade begins
  [330, 209, 437, 1.66], // identical to frame 0 for a seamless loop
];

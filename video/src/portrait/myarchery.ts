import type { CamKey } from '../lib/Camera';

// Portrait cut for the MyArchery admin exhibit (myarchery-m). Scene: src/exhibits/MyArchery.tsx.
// Scene px (1600x1000): chevron of Raka Pratama's row ~ (1464, 722); score editor x 935-1487,
// y 417-841; end-6 shot row y ~ 778; close X ~ (1458, 450); after the save the Total cell is
// x 1073-1221 on row 3 (y 552-591); toast x 694-904, y 89-115; note x 1000-1260, y 831-900.
// Timeline: chevron click 36 (editor 37), shots 70-160, close click 184 (toast 188),
// rows reorder 192-206, circle 214-232, note 222-260.
export const background = '#F8F8FB';
export const keys: CamKey[] = [
  [0, 1200, 475, 1.6], // full width: table, chevron, editor on open (view x 862-1537)
  [55, 1200, 475, 1.6], // hold on the chevron click and the editor opening
  [70, 1200, 560, 1.8], // zoom to the score grid before the first shot (view x 900-1500)
  [170, 1200, 560, 1.8], // hold: six shots, footer X+10 / X / Total count up
  [186, 1000, 490, 1.6], // move as the panel closes: toast, Total 266, row reorder, circle, note
  [344, 1000, 490, 1.6], // hold (view x 662-1338, y 68-912): toast, circle and two-line note fully in
  [360, 1200, 475, 1.6], // back to the frame-0 framing, identical to frame 0 (the loop fade hides the move)
];

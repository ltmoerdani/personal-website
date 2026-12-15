import type { CamKey } from '../lib/Camera';

// Portrait cut for the pro-archery exhibit (13 s, 390 frames). Scene timings from
// src/exhibits/ProArchery.tsx: cursor onto the PSE row's CloudUpload by 56, click 62;
// "Publish to E-commerce" dialog 66-108, confirm 102; badge Active -> Publish and the
// "Product Published" toast 114-160; "Open POS" click 156; POS 160-376 (products clicked
// 192/212, qty plus 230, GRAND TOTAL counts up to 256, circle 254, underline 262, note
// typed from 234); return 376-390.
// Scene coords are canvas px (1600x1000). Portrait view = 1080/zoom by 1350/zoom.
// Key framings (view x range, y range at the zoom shown):
//   F0  (1224,520,1.6): x 886-1561 - status column + actions of the PSE row, cursor path.
//   FD  (870,430,1.6):  x 532-1207 - whole dialog, confirm button, badge, toast.
//   FP  (1256,422,1.6): x 919-1593 - header "Open POS" and the cursor's path to it.
//   FPr (560,560,1.6):  x 222-897  - POS product cards (clicks 192/212).
//   FC  (1200,500,1.38): x 809-1591 - cart, GRAND TOTAL, circle, underline, note. 1.38 is
//                       needed: the note starts at x 818 and the circle ends near x 1583.
export const background = '#FFFFFF';
export const keys: CamKey[] = [
  [0, 1224, 520, 1.6], // F0: PSE row status and actions; cursor path from row 3 down
  [58, 1224, 520, 1.6], // hold to the CloudUpload click at 62
  [70, 870, 430, 1.6], // FD: dialog opens (66); whole dialog + confirm button + badge + toast
  [120, 870, 430, 1.6], // hold: confirm at 102, badge flip 110-120, toast 114
  [132, 1256, 422, 1.6], // FP: pan right to the header "Open POS" (click 156)
  [160, 1256, 422, 1.6], // hold; POS fades in 160-165
  [180, 560, 560, 1.6], // FPr: product cards (clicks 192 and 212); cursor enters from top right
  [214, 560, 560, 1.6], // hold through the second card click (212)
  [226, 1200, 500, 1.38], // FC: pan tracks the cursor's trip to qty plus (230); cart + total + note inside
  [374, 1200, 500, 1.38], // hold through the count-up, circle, underline and note
  [388, 1224, 520, 1.6], // back to F0 as the inventory returns (fade 376-388)
  [390, 1224, 520, 1.6], // same as frame 0: seamless loop
];

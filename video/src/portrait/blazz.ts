import type { CamKey } from '../lib/Camera';

// Camera path for the 1080x1350 phone cut of the Blazz inbox (scene: src/exhibits/Blazz.tsx).
// Beats (frames, 30 fps):
//   0-8     list at 2.0x: Dinda Ayu row and its unread badge
//   8-22    move to the thread (lands before the bubble arrives at 30)
//   22-80   thread at 1.6x, incoming bubble + unread badge (x~410-436) still visible
//   80-92   move to the thread centre, settled before the draft card at 100
//   92-266  centre thread: draft typing, approve click at 212, sent bubble, circle + note (note done ~265)
//   266-282 move back to the list
//   282-300 list, looping into frame 0
export const background = '#f6f9fc';
export const keys: CamKey[] = [
  [0, 270, 338, 2.0],
  [8, 270, 338, 2.0],
  [22, 600, 422, 1.6],
  [80, 600, 422, 1.6],
  [92, 806, 540, 1.6],
  [266, 806, 540, 1.6],
  [282, 270, 338, 2.0],
  [300, 270, 338, 2.0],
];

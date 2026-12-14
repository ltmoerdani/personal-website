import type { CamKey } from '../lib/Camera';

// Portrait cut for the OpenCode exhibit (scene: src/exhibits/OpenCode.tsx, 9 s = 270 frames).
// Story: chat input (0-52) -> model picker (68-114) -> streamed reply (130-175)
// -> status-bar meter with the redline circle and note (190-240) -> back to frame 0.
// Frame-0 and last-frame keys are identical so the loop is seamless.
export const background = '#1f1f1f';
export const keys: CamKey[] = [
  [0, 1150, 625, 1.8], // chat input, typing "Refactor this into a hook"
  [52, 1150, 625, 1.8], // hold; picker opens at 60
  [68, 1230, 650, 2.0], // model picker list (OpenCode Go / Zen), scrolls, glm-5.3 picked ~136
  [114, 1230, 650, 2.0],
  [130, 1258, 470, 1.6], // user bubble (146) + streamed reply (150-212) at top of chat
  [175, 1258, 470, 1.6],
  [190, 1300, 662.5, 2.0], // status bar meter (bottom right) + circle (195-213) + note (200)
  [240, 1300, 662.5, 2.0],
  [258, 1150, 625, 1.8], // back to start while the scene fades (258-270)
  [270, 1150, 625, 1.8],
];

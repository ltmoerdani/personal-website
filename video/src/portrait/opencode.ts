import type { CamKey } from '../lib/Camera';

// Portrait cut for the OpenCode exhibit (scene: src/exhibits/OpenCode.tsx, 10 s = 300 frames).
// Scene boxes in canvas px (app px x 1.25): composer + banner 938-1588 x 708-932, picker
// 940-1600 x 162-710, hover card 615-942 x 370-750, usage + meter 882-1345 x 972-1000,
// note 700-900 x 600-660 (editor margin, above the composer).
// Story: composer at rest (0-60) -> picker (70-174) -> hover card, the per-model cost beat
// (124-178) -> pick / prompt / streamed reply (176-238) -> usage + ring + note (240-290)
// -> dissolve back to frame 0.
export const background = '#181818';
export const keys: CamKey[] = [
  [0, 1262, 620, 1.5], // composer + tip banner, Auto pill, footer, usage item in the bar
  [54, 1262, 620, 1.5], // hold; pointer clicks the pill at 60
  [66, 1271, 400, 1.5], // picker, opens 60-70, list scrolls to Mimo V2.5 (76-108)
  [112, 1271, 400, 1.5], // hold; pointer settles on the Mimo V2.5 row at 104
  [124, 788, 560, 1.75], // hover card: name, modalities, Cost (per 1M tokens), credits, thinking
  [172, 788, 560, 1.75], // hold through the click; picker closes at 174-182
  [184, 1262, 620, 1.5], // pill shows OpenCode Go / Mimo V2.5; prompt typed, sent, reply streams
  [228, 1262, 620, 1.5],
  [240, 1020, 550, 1.5], // status bar usage (21k->118 tok, Go pct) + ring 240-258; note 214-240, held to 290
  [288, 1020, 550, 1.5],
  [300, 1262, 620, 1.5], // back to the start while the scene dissolves (287-298)
];

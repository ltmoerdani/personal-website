/**
 * Large, cached CanvasTexture "documents" for the hero 3D card cluster.
 *
 * Every document is a flat editorial illustration: thick blocks, generous
 * margins, no readable text, no gradients and no shadows. The parent cards are
 * only ~70-100 CSS px wide, so each shape is sized to survive heavy downscale.
 *
 * Five kinds: `brief` and `wireframe`/`dashboard` are landscape planning
 * screens; `spec` and `roadmap` are portrait sheets, sharing the 512x720 size.
 * The roadmap is a vertical four-step flow with a single blue progress path.
 *
 * The 2D-context guard lives in `makeCanvasTexture` (it throws when the
 * context is unavailable), so every `draw` closure below receives a non-null
 * context. Cache keys are `doc:<kind>`; repeated `makeDoc` calls reuse the
 * same texture until `disposeScreens()` clears the shared cache.
 */
import type * as THREE from 'three';
import { fillRound, makeCanvasTexture, roundRect } from './screens';

export type DocKind = 'brief' | 'wireframe' | 'dashboard' | 'spec' | 'roadmap';

/** Muted blueprint palette: one saturated accent per card, the rest neutral. */
const P = {
  white: '#FFFFFF',
  paper: '#F7F9FD',
  well: '#EEF2FF',
  pale: '#DCE4FB',
  mid: '#9AA9F2',
  accent: '#2B45D4',
  ink: '#33415A',
  deep: '#1B2940',
  rule: '#CBD4E2',
  pencil: '#C3CBD6',
} as const;

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

/** Full-bleed ground, including the corners of the rounded card face. */
function ground(ctx: CanvasRenderingContext2D, w: number, h: number, color: string): void {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, w, h);
}

/** Pill-shaped text/number bar; height is always >= 18px. */
function bar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
): void {
  fillRound(ctx, x, y, w, h, h / 2, color);
}

/** Soft-cornered surface (panel, tile, image placeholder). */
function panel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  r = 18,
): void {
  fillRound(ctx, x, y, w, h, r, color);
}

/** Broad stroke used for selection frames and empty states. */
function outline(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  width: number,
  r: number,
): void {
  roundRect(ctx, x, y, w, h, r);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function strokeLine(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width: number,
): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function dot(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string): void {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
}

/** Checked item: solid blue chip with a chunky white check. */
function tick(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number): void {
  fillRound(ctx, cx - size / 2, cy - size / 2, size, size, size * 0.3, P.accent);
  ctx.strokeStyle = P.white;
  ctx.lineWidth = Math.max(10, size * 0.34);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - size * 0.24, cy);
  ctx.lineTo(cx - size * 0.05, cy + size * 0.17);
  ctx.lineTo(cx + size * 0.25, cy - size * 0.22);
  ctx.stroke();
}

/** Pending item: outlined square, no saturated fill. */
function pending(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number): void {
  const x = cx - size / 2;
  const y = cy - size / 2;
  fillRound(ctx, x, y, size, size, size * 0.22, P.white);
  outline(ctx, x, y, size, size, P.rule, 14, size * 0.22);
}

/**
 * brief (768x560): product planning workspace. Header and sidebar frame a
 * mini page wireframe plus a chunky three-node flow; the bottom checklist is
 * the single blue focal point, with a small progress fill.
 */
function drawBrief(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  ground(ctx, w, h, P.paper);

  // Header: app tile, title bars, neutral action pill.
  panel(ctx, 36, 36, 696, 80, P.white, 18);
  panel(ctx, 56, 48, 56, 56, P.mid, 16);
  bar(ctx, 70, 64, 28, 24, P.white);
  bar(ctx, 132, 52, 232, 28, P.deep);
  bar(ctx, 132, 90, 164, 20, P.pencil);
  bar(ctx, 548, 58, 160, 40, P.mid);

  // Sidebar: active nav pill, three nav bars, small muted progress fill.
  panel(ctx, 36, 136, 180, 248, P.well, 18);
  bar(ctx, 52, 152, 148, 46, P.mid);
  bar(ctx, 70, 166, 72, 18, P.white);
  bar(ctx, 52, 216, 124, 24, P.pencil);
  bar(ctx, 52, 254, 140, 24, P.pencil);
  bar(ctx, 52, 292, 108, 24, P.pencil);
  bar(ctx, 52, 336, 148, 18, P.pale);
  bar(ctx, 52, 336, 96, 18, P.mid);

  // Center: miniature page wireframe with a big pale hero and dark title bars.
  panel(ctx, 236, 136, 300, 248, P.well, 18);
  panel(ctx, 250, 150, 272, 220, P.white, 14);
  bar(ctx, 262, 162, 248, 22, P.pale);
  bar(ctx, 262, 194, 220, 28, P.deep);
  panel(ctx, 262, 232, 248, 70, P.pale, 12);
  bar(ctx, 262, 314, 188, 22, P.pencil);
  bar(ctx, 262, 346, 140, 22, P.pencil);

  // Right: three-node flow with very thick connectors and chunky nodes.
  panel(ctx, 552, 136, 180, 248, P.well, 18);
  bar(ctx, 570, 158, 144, 48, P.mid);
  strokeLine(ctx, 642, 206, 642, 236, P.mid, 22);
  bar(ctx, 570, 242, 144, 48, P.pale);
  strokeLine(ctx, 642, 290, 642, 320, P.mid, 22);
  bar(ctx, 570, 326, 144, 48, P.mid);

  // Bottom checklist: oversized tick chips, one pending, tiny progress fill.
  panel(ctx, 36, 404, 696, 120, P.white, 18);
  tick(ctx, 82, 464, 44);
  bar(ctx, 112, 450, 120, 28, P.ink);
  tick(ctx, 276, 464, 44);
  bar(ctx, 306, 450, 120, 28, P.ink);
  pending(ctx, 470, 464, 44);
  bar(ctx, 500, 450, 104, 28, P.pencil);
  bar(ctx, 634, 450, 74, 20, P.pale);
  bar(ctx, 634, 450, 50, 20, P.accent);
}

/**
 * wireframe (768x480): browser wireframe — oversized browser chrome, a hero
 * block inside a bold blue selection frame, and three large column cards.
 */
function drawWireframe(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  ground(ctx, w, h, P.white);

  // Browser chrome: big dots, wide address pill, trailing chip.
  panel(ctx, 36, 36, 696, 76, P.well, 18);
  dot(ctx, 84, 74, 16, P.pencil);
  dot(ctx, 140, 74, 16, P.mid);
  dot(ctx, 196, 74, 16, P.rule);
  bar(ctx, 268, 56, 320, 36, P.pale);
  bar(ctx, 620, 56, 84, 36, P.mid);

  // Hero: bold blue selection outline, big headline bars, large blue button.
  outline(ctx, 56, 132, 656, 184, P.accent, 22, 24);
  panel(ctx, 76, 152, 616, 144, P.paper, 16);
  bar(ctx, 104, 174, 296, 36, P.deep);
  bar(ctx, 104, 222, 236, 36, P.deep);
  bar(ctx, 104, 268, 180, 20, P.pencil);
  bar(ctx, 528, 214, 144, 56, P.accent);

  // Card row: three oversized cards, each with an image block and one bar.
  for (const x of [72, 292, 512]) {
    panel(ctx, x, 340, 184, 104, P.well, 16);
    panel(ctx, x + 14, 354, 156, 44, P.pale, 10);
    bar(ctx, x + 14, 406, 132, 24, P.ink);
  }
}

/**
 * dashboard (768x480): analytics dashboard — KPI tiles and a line chart with
 * bolder grid bands, line and dots so it stays unmistakable at small size.
 */
function drawDashboard(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  ground(ctx, w, h, P.paper);

  // Header: title bars and blue-tinted action pill.
  bar(ctx, 36, 50, 210, 32, P.deep);
  bar(ctx, 36, 92, 150, 20, P.pencil);
  bar(ctx, 584, 54, 124, 40, P.mid);

  // KPI row: middle number bar is the card's saturated focal accent.
  const tiles = [36, 275, 514];
  for (let i = 0; i < tiles.length; i++) {
    const x = tiles[i];
    panel(ctx, x, 124, 218, 112, P.white, 16);
    bar(ctx, x + 18, 142, 100, 20, P.pencil);
    bar(ctx, x + 18, 174, 130, 40, i === 1 ? P.accent : P.deep);
    bar(ctx, x + 168, 180, 32, 24, P.pale);
  }

  // Chart panel: broad grid bands, shaded area, thick blue line and dots.
  panel(ctx, 36, 254, 452, 190, P.white, 18);
  ctx.fillStyle = P.well;
  ctx.fillRect(60, 296, 404, 18);
  ctx.fillRect(60, 350, 404, 18);
  ctx.fillRect(60, 404, 404, 18);

  const points: ReadonlyArray<readonly [number, number]> = [
    [84, 392],
    [176, 336],
    [272, 362],
    [364, 298],
    [448, 312],
  ];
  ctx.beginPath();
  ctx.moveTo(points[0][0], 420);
  for (const [px, py] of points) ctx.lineTo(px, py);
  ctx.lineTo(448, 420);
  ctx.closePath();
  ctx.fillStyle = P.pale;
  ctx.fill();

  ctx.strokeStyle = P.accent;
  ctx.lineWidth = 20;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  points.forEach(([px, py], i) => {
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.stroke();

  for (const i of [0, 2, 4]) dot(ctx, points[i][0], points[i][1], 18, P.accent);

  // Right panel: four ranking bars, one in accent blue.
  panel(ctx, 508, 254, 224, 190, P.white, 18);
  bar(ctx, 528, 276, 184, 24, P.pencil);
  bar(ctx, 528, 316, 150, 24, P.pale);
  bar(ctx, 528, 356, 170, 24, P.mid);
  bar(ctx, 528, 396, 120, 24, P.pencil);
}

/**
 * spec (512x720): portrait checklist / spec sheet — header accent bar, two
 * sections with two oversized rows each, and a bold bottom progress bar.
 */
function drawSpec(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  ground(ctx, w, h, P.white);

  // Header: strong accent bar plus two title bars.
  bar(ctx, 36, 36, 440, 34, P.accent);
  bar(ctx, 36, 92, 300, 34, P.deep);
  bar(ctx, 36, 142, 220, 26, P.pencil);

  // Section one: big checked row, big pending row.
  panel(ctx, 36, 188, 440, 212, P.well, 20);
  bar(ctx, 60, 208, 180, 30, P.ink);
  tick(ctx, 90, 282, 54);
  bar(ctx, 134, 266, 296, 32, P.ink);
  pending(ctx, 90, 350, 54);
  bar(ctx, 134, 334, 250, 32, P.pencil);

  // Section two: same oversized rhythm, fewer rows.
  panel(ctx, 36, 420, 440, 200, P.well, 20);
  bar(ctx, 60, 440, 160, 30, P.ink);
  tick(ctx, 90, 514, 54);
  bar(ctx, 134, 498, 310, 32, P.ink);
  pending(ctx, 90, 580, 54);
  bar(ctx, 134, 564, 240, 32, P.pencil);

  // Bottom progress: bold accent fill over a pale track.
  bar(ctx, 36, 650, 96, 24, P.pencil);
  bar(ctx, 148, 650, 328, 24, P.pale);
  bar(ctx, 148, 650, 210, 24, P.accent);
}

/**
 * roadmap (512x720): portrait step flow — a thick vertical spine with four
 * oversized node chips, stacked step cards and one blue completed-progress run.
 */
function drawRoadmap(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  ground(ctx, w, h, P.paper);

  // Header: accent bar plus two title bars, matching the spec sheet rhythm.
  bar(ctx, 36, 36, 440, 34, P.accent);
  bar(ctx, 36, 92, 300, 34, P.deep);
  bar(ctx, 36, 142, 220, 26, P.pencil);

  const centers = [222, 350, 478, 606];

  // Spine: neutral track, with the completed top half in the single blue accent.
  strokeLine(ctx, 88, centers[0], 88, centers[3], P.rule, 24);
  strokeLine(ctx, 88, centers[0], 88, centers[1], P.accent, 24);

  for (let i = 0; i < centers.length; i++) {
    const cy = centers[i];

    // Short link from each node into its step card.
    strokeLine(ctx, 120, cy, 144, cy, P.rule, 20);

    // Step card: dark title bar, short pencil sub-bar and a small status chip.
    panel(ctx, 144, cy - 50, 332, 100, P.white, 18);
    bar(ctx, 168, cy - 26, 232, 30, i < 2 ? P.deep : P.ink);
    bar(ctx, 168, cy + 18, 156, 20, P.pencil);
    bar(ctx, 420, cy - 16, 36, 32, i < 2 ? P.pale : P.rule);

    // Node chip: the two reached steps are blue, the rest stay neutral.
    fillRound(ctx, 56, cy - 32, 64, 64, 18, i < 2 ? P.accent : P.deep);
    bar(ctx, 72, cy - 9, 32, 18, P.white);
  }
}

const DOCS: Record<DocKind, { w: number; h: number; draw: Draw }> = {
  brief: { w: 768, h: 560, draw: drawBrief },
  wireframe: { w: 768, h: 480, draw: drawWireframe },
  dashboard: { w: 768, h: 480, draw: drawDashboard },
  spec: { w: 512, h: 720, draw: drawSpec },
  roadmap: { w: 512, h: 720, draw: drawRoadmap },
};

/** Return the cached CanvasTexture for one document kind. */
export function makeDoc(kind: DocKind): THREE.CanvasTexture {
  const doc = DOCS[kind];
  return makeCanvasTexture(`doc:${kind}`, doc.w, doc.h, doc.draw);
}

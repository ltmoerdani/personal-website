import * as THREE from 'three';
import { FACE, type ModuleSpec, type Part, type PartKind } from '../kit';
import { LAYER_NO_AO } from '../stage';
import { C, fillRound, makeCanvasTexture } from '../screens';

/* the dashboard: numbers that move when the business moves. A thin-bezel
   monitor on a weighted foot. The screen is built in layers rather than being
   one picture: a raised sidebar, a top bar, three KPI cards standing proud of
   the glass, a live badge, and real bars rising out of the chart zone. */

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const damp = (a: number, b: number, rate: number, dt: number) => a + (b - a) * (1 - Math.exp(-rate * dt));

/** Seeded so every visit plays the same: the module keeps its own stream. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* The screen's drawing space. Everything the texture draws and every raised
   piece of UI is placed in these units, so the two always line up. */
const TEX_W = 512;
const TEX_H = 288;
/** the world size of the screen, and its scale from texture pixels */
const SCR_W = 1.4;
const SCR_H = 0.7875;
const PX = SCR_W / TEX_W;

/** Pixel-space sheets: the drawing and the raised UI share these rects. */
const SIDE = { x: 8, y: 8, w: 96, h: 272 };
const TOP = { x: 112, y: 8, w: 392, h: 44 };
const CARD_Y = 62;
const CARD_H = 72;
const CARD_W = 122;
const CARD_X = [112, 246, 380];
const CHART = { x: 112, y: 148, w: 286, h: 132 };
const DONUT = { x: 372, y: 148, w: 152, h: 132 };

/** The dashboard drawing: a real one — nav, top bar, KPIs, chart, donut. */
function drawUI(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // the glass: a pale blue field, so the white panels standing on it read
  ctx.fillStyle = C.screen;
  ctx.fillRect(0, 0, w, h);

  const panel = (x: number, y: number, pw: number, ph: number, r: number) => {
    fillRound(ctx, x, y, pw, ph, r, C.white);
    // a hairline border, so each zone has an edge even when flat
    ctx.strokeStyle = C.paleBlue;
    ctx.lineWidth = 1;
    ctx.beginPath();
    const rr = Math.min(r, pw / 2, ph / 2);
    ctx.moveTo(x + rr, y + 0.5);
    ctx.lineTo(x + pw - rr, y + 0.5);
    ctx.arcTo(x + pw - 0.5, y + 0.5, x + pw - 0.5, y + rr, rr);
    ctx.lineTo(x + pw - 0.5, y + ph - rr);
    ctx.arcTo(x + pw - 0.5, y + ph - 0.5, x + pw - rr, y + ph - 0.5, rr);
    ctx.lineTo(x + rr, y + ph - 0.5);
    ctx.arcTo(x + 0.5, y + ph - 0.5, x + 0.5, y + ph - rr, rr);
    ctx.lineTo(x + 0.5, y + rr);
    ctx.arcTo(x + 0.5, y + 0.5, x + rr, y + 0.5, rr);
    ctx.stroke();
  };

  // ── sidebar: the workspace mark, the active item and the nav ──
  panel(SIDE.x, SIDE.y, SIDE.w, SIDE.h, 14);
  fillRound(ctx, SIDE.x + 14, SIDE.y + 14, 26, 26, 8, C.accent);
  fillRound(ctx, SIDE.x + 46, SIDE.y + 20, 38, 6, 3, C.ink);
  fillRound(ctx, SIDE.x + 46, SIDE.y + 31, 24, 5, 2.5, C.pencil);
  fillRound(ctx, SIDE.x + 10, SIDE.y + 60, SIDE.w - 20, 26, 8, C.accent);
  fillRound(ctx, SIDE.x + 20, SIDE.y + 68, 11, 10, 3, C.white);
  fillRound(ctx, SIDE.x + 38, SIDE.y + 69, 40, 8, 4, C.white);
  for (let i = 0; i < 4; i++) {
    fillRound(ctx, SIDE.x + 20, SIDE.y + 104 + i * 32, 12, 12, 4, C.paleBlue);
    fillRound(ctx, SIDE.x + 38, SIDE.y + 106 + i * 32, 42 - (i % 2) * 10, 8, 4, C.pencil);
  }
  // a small user block at the foot of the sidebar, drawn flat
  fillRound(ctx, SIDE.x + 10, SIDE.y + SIDE.h - 52, SIDE.w - 20, 42, 10, C.screen);
  ctx.fillStyle = C.midBlue;
  ctx.beginPath();
  ctx.arc(SIDE.x + 26, SIDE.y + SIDE.h - 31, 9, 0, Math.PI * 2);
  ctx.fill();
  fillRound(ctx, SIDE.x + 42, SIDE.y + SIDE.h - 38, 30, 5, 2.5, C.pencil);
  fillRound(ctx, SIDE.x + 42, SIDE.y + SIDE.h - 29, 22, 4, 2, C.pencil);

  // ── top bar: title, search, avatar ──
  panel(TOP.x, TOP.y, TOP.w, TOP.h, 14);
  fillRound(ctx, TOP.x + 16, TOP.y + 11, 100, 12, 5, C.ink);
  fillRound(ctx, TOP.x + 16, TOP.y + 27, 58, 6, 3, C.pencil);
  fillRound(ctx, TOP.x + 190, TOP.y + 10, 122, 24, 12, C.screen);
  ctx.strokeStyle = C.midBlue;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(TOP.x + 204, TOP.y + 21, 4.5, 0, Math.PI * 2);
  ctx.stroke();
  fillRound(ctx, TOP.x + 216, TOP.y + 19, 48, 5, 2.5, C.pencil);
  ctx.fillStyle = C.paleBlue;
  ctx.beginPath();
  ctx.arc(TOP.x + TOP.w - 24, TOP.y + 22, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = C.accent;
  ctx.beginPath();
  ctx.arc(TOP.x + TOP.w - 17, TOP.y + 30, 4, 0, Math.PI * 2);
  ctx.fill();
  // a divider under it, so the bar reads as a bar
  ctx.fillStyle = C.paleBlue;
  ctx.fillRect(TOP.x + 1, TOP.y + TOP.h, TOP.w - 2, 1);

  // ── KPI cards: their well is drawn, the raised slab lands on it ──
  for (const x of CARD_X) {
    panel(x, CARD_Y, CARD_W, CARD_H, 12);
    fillRound(ctx, x + 12, CARD_Y + 12, 58, 6, 3, C.pencil);
    fillRound(ctx, x + 12, CARD_Y + 26, 40, 5, 2.5, C.paleBlue);
  }

  // ── chart zone: title, range pills, an area chart above the bars' lane ──
  panel(CHART.x, CHART.y, CHART.w, CHART.h, 14);
  fillRound(ctx, CHART.x + 16, CHART.y + 14, 80, 8, 4, C.ink);
  fillRound(ctx, CHART.x + 16, CHART.y + 27, 50, 5, 2.5, C.pencil);
  for (let i = 0; i < 3; i++) {
    fillRound(ctx, CHART.x + CHART.w - 104 + i * 32, CHART.y + 12, 28, 16, 8, i === 2 ? C.accent : C.screen);
  }
  // the trend, drawn as an area over the top of the zone
  const pts = [0.3, 0.5, 0.42, 0.62, 0.54, 0.76, 0.68, 0.88, 0.8, 0.96];
  const x0 = CHART.x + 20;
  const x1 = CHART.x + CHART.w - 20;
  const areaTop = CHART.y + 44;
  const areaH = 46;
  const yAt = (v: number) => areaTop + areaH - v * areaH;
  ctx.beginPath();
  pts.forEach((v, i) => {
    const x = x0 + ((x1 - x0) * i) / (pts.length - 1);
    if (i === 0) ctx.moveTo(x, yAt(v));
    else ctx.lineTo(x, yAt(v));
  });
  ctx.lineTo(x1, areaTop + areaH);
  ctx.lineTo(x0, areaTop + areaH);
  ctx.closePath();
  ctx.globalAlpha = 0.26;
  ctx.fillStyle = C.midBlue;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeStyle = C.accent;
  ctx.beginPath();
  pts.forEach((v, i) => {
    const x = x0 + ((x1 - x0) * i) / (pts.length - 1);
    if (i === 0) ctx.moveTo(x, yAt(v));
    else ctx.lineTo(x, yAt(v));
  });
  ctx.stroke();

  // the bars' lane: a recessed strip with a baseline, so the real bars have
  // somewhere to stand
  fillRound(ctx, CHART.x + 16, CHART.y + CHART.h - 52, CHART.w - 32, 40, 8, C.screen);
  ctx.fillStyle = C.paleBlue;
  ctx.fillRect(CHART.x + 18, CHART.y + CHART.h - 13, CHART.w - 36, 1.5);

  // ── donut zone ──
  panel(DONUT.x, DONUT.y, DONUT.w, DONUT.h, 14);
  fillRound(ctx, DONUT.x + 16, DONUT.y + 14, 58, 8, 4, C.ink);
  fillRound(ctx, DONUT.x + 16, DONUT.y + 27, 36, 5, 2.5, C.pencil);
  const dx = DONUT.x + 62;
  const dy = DONUT.y + 76;
  const dr = 38;
  const arcs: Array<[number, string]> = [
    [0.44, C.accent],
    [0.26, C.midBlue],
    [0.18, C.paleBlue],
    [0.12, C.pencil],
  ];
  let a0 = -Math.PI / 2;
  ctx.lineWidth = 15;
  for (const [frac, color] of arcs) {
    const a1 = a0 + frac * Math.PI * 2;
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.arc(dx, dy, dr, a0 + 0.06, a1 - 0.06);
    ctx.stroke();
    a0 = a1;
  }
  fillRound(ctx, dx - 20, dy - 5, 40, 8, 4, C.ink);
  fillRound(ctx, dx - 13, dy + 5, 26, 5, 2.5, C.pencil);
  // the legend
  const legend: Array<[number, string]> = [
    [0, C.accent],
    [1, C.midBlue],
    [2, C.paleBlue],
  ];
  for (const [i, color] of legend) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(DONUT.x + 114, DONUT.y + 58 + i * 18, 4.5, 0, Math.PI * 2);
    ctx.fill();
    fillRound(ctx, DONUT.x + 124, DONUT.y + 55 + i * 18, 30 - i * 5, 5, 2.5, C.pencil);
  }
  // and a small table at its foot
  ctx.fillStyle = C.paleBlue;
  ctx.fillRect(DONUT.x + 16, DONUT.y + 104, DONUT.w - 32, 1);
  for (let i = 0; i < 2; i++) {
    fillRound(ctx, DONUT.x + 16, DONUT.y + 112 + i * 11, 30 - i * 6, 4, 2, C.pencil);
    fillRound(ctx, DONUT.x + DONUT.w - 40, DONUT.y + 112 + i * 11, 24, 4, 2, i === 0 ? C.midBlue : C.paleBlue);
  }
}

/** Place a raised slab at a pixel rect on the glass. */
const spec: ModuleSpec = {
  key: 'dash',
  x: 2.1,
  z: -2.3,
  padW: 1.75,
  padD: 1.1,
  h: 1.5,
  build(k) {
    const root = new THREE.Group();
    const parts: Part[] = [];
    const reg = (obj: THREE.Object3D, at: number, kind: PartKind) => {
      parts.push({ obj, at, kind });
      return obj;
    };
    const rand = rng(0x4e21);

    const g = new THREE.Group();
    g.rotation.y = FACE - 0.32;
    root.add(g);

    /** The glass's local frame: pixel rect → a slab standing proud of it. */
    const px = (x: number, w: number) => (x + w / 2) * PX - SCR_W / 2;
    const py = (y: number, h: number) => SCR_H / 2 - (y + h / 2) * PX;

    /* ── the weighted foot, the neck and the hinge ────────────────────── */

    const foot = k.plate(0.6, 0.42, 0.04, k.mats.white, 0.09, 0.01);
    g.add(reg(foot, 0.1, 'grow'));
    const footWell = k.plate(0.5, 0.33, 0.012, k.mats.recess, 0.07, 0.004);
    footWell.position.y = 0.039;
    g.add(reg(footWell, 0.18, 'pop'));
    const footTop = k.plate(0.45, 0.29, 0.016, k.mats.offwhite, 0.065, 0.006);
    footTop.position.y = 0.048;
    g.add(reg(footTop, 0.24, 'drop'));

    const neck = k.box(0.095, 0.4, 0.07, k.mats.grey, 0.02);
    neck.position.y = 0.064;
    g.add(reg(neck, 0.3, 'grow'));
    const neckCollar = k.box(0.12, 0.026, 0.094, k.mats.metal, 0.011);
    neckCollar.position.y = 0.2;
    g.add(reg(neckCollar, 0.42, 'pop'));

    // a cable clip: a clamp on the neck with a small blue grip
    const clamp = k.box(0.122, 0.04, 0.09, k.mats.metal, 0.013);
    clamp.position.y = 0.125;
    g.add(reg(clamp, 0.5, 'pop'));
    const grip = k.slab(0.026, 0.022, 0.014, k.mats.blue, 0.007, 0.002);
    grip.position.set(0.062, 0.138, 0.028);
    k.detail(grip);
    g.add(reg(grip, 0.55, 'pop'));

    const hinge = k.box(0.16, 0.05, 0.056, k.mats.metal, 0.022);
    hinge.position.y = 0.432;
    g.add(reg(hinge, 0.36, 'pop'));
    const hingePin = k.cyl(0.017, 0.012, k.mats.ink, 16);
    hingePin.rotation.z = Math.PI / 2;
    hingePin.position.set(-0.08, 0.455, 0);
    k.detail(hingePin);
    g.add(reg(hingePin, 0.4, 'pop'));

    // the cable leaves the back of the panel and tucks behind the foot
    const cable = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.15, 0.5, -0.07),
      new THREE.Vector3(0.24, 0.3, -0.13),
      new THREE.Vector3(0.22, 0.1, -0.14),
      new THREE.Vector3(0.13, 0.052, -0.12),
    ]);
    const cableMesh = new THREE.Mesh(new THREE.TubeGeometry(cable, 24, 0.0075, 6, false), k.mats.ink);
    cableMesh.castShadow = false;
    cableMesh.receiveShadow = true;
    g.add(reg(cableMesh, 0.7, 'pop'));

    /* ── the panel: a white shell with a thin bezel and a chin ────────── */

    const panel = new THREE.Group();
    panel.position.y = 0.46;
    panel.rotation.x = -0.05;
    g.add(panel);

    const shell = k.box(1.5, 0.96, 0.07, k.mats.white, 0.045);
    panel.add(reg(shell, 0.44, 'grow'));

    const backPod = k.slab(0.44, 0.42, 0.045, k.mats.offwhite, 0.06, 0.01);
    backPod.position.set(0, 0.44, -0.055);
    panel.add(reg(backPod, 0.5, 'pop'));

    const tex = makeCanvasTexture('dash:ui', TEX_W, TEX_H, drawUI);
    const screenOff = k.mats.screen(tex, 0.1);
    const screenOn = k.mats.screen(tex, 0.26);
    const screen = k.plane(SCR_W, SCR_H, screenOff);
    screen.position.set(0, 0.53, 0.036);
    panel.add(reg(screen, 0.62, 'pop'));
    /** the glass's front face, in panel space */
    const GLASS = 0.036;

    // the raised UI lives in a group locked to the glass, so its pixel-space
    // coordinates need no offset arithmetic. These pieces are too thin for
    // real shadows: the bezel's lip would put them all in shade, so they take
    // no shadow at all and read as lit panels on the glass.
    const ui = new THREE.Group();
    ui.position.set(0, 0.53, GLASS);
    panel.add(ui);

    // a lit white for the raised panels: the glass sits at a glancing angle to
    // the sun, so a plain white slab in front of it would read darker than the
    // screen behind it. A touch of self-light keeps the cards above the glass.
    const litWhite = k.mats.white.clone() as THREE.MeshPhysicalMaterial;
    litWhite.emissive = new THREE.Color('#FFFFFF');
    litWhite.emissiveIntensity = 0.16;

    // bezel: a thin white frame, with a fine recess line set behind it
    const bezelRecess = k.frame(SCR_W + 0.05, SCR_H + 0.05, 0.012, 0.006, k.mats.recess, 0.045, 0.002);
    bezelRecess.position.set(0, 0.53, 0.034);
    bezelRecess.castShadow = false;
    panel.add(reg(bezelRecess, 0.66, 'pop'));
    const bezel = k.frame(SCR_W + 0.04, SCR_H + 0.04, 0.026, 0.018, k.mats.white, 0.04, 0.006);
    bezel.position.set(0, 0.53, 0.046);
    panel.add(reg(bezel, 0.7, 'pop'));

    // chin: a groove, a brand bar, three buttons, and the indicator
    const chinGroove = k.slab(1.25, 0.004, 0.003, k.mats.recess, 0.002, 0.001);
    chinGroove.position.set(0, 0.104, 0.037);
    k.detail(chinGroove);
    panel.add(reg(chinGroove, 0.86, 'pop'));
    const brand = k.slab(0.1, 0.007, 0.004, k.mats.recess, 0.003, 0.001);
    brand.position.set(-0.4, 0.068, 0.038);
    k.detail(brand);
    panel.add(reg(brand, 0.88, 'pop'));
    const btnGeo = k.discGeo(0.011, 0, 0.006, 0.002, 18);
    for (let i = 0; i < 3; i++) {
      const btn = new THREE.Mesh(btnGeo, k.mats.ink);
      btn.rotation.x = -Math.PI / 2;
      btn.position.set(0.32 + i * 0.04, 0.068, 0.04);
      k.detail(btn);
      panel.add(reg(btn, 0.9 + i * 0.02, 'pop'));
    }
    const ledMat = k.mats.glow.clone();
    ledMat.emissiveIntensity = 0.15;
    const led = new THREE.Mesh(k.discGeo(0.01, 0, 0.006, 0.002, 18), ledMat);
    led.rotation.x = -Math.PI / 2;
    led.position.set(0.47, 0.068, 0.04);
    k.detail(led);
    panel.add(reg(led, 0.98, 'pop'));

    /* ── the UI in layers, placed from the same rects the texture uses ── */

    // The sidebar and top bar are drawn flat in the texture: at this size a
    // large raised slab only reads as a grey patch under the sun, while the
    // texture stays crisp. The depth is carried by the cards, the badge and
    // the bars, which are small enough to catch an edge.
    // KPI cards: raised white slabs, each with a label, a figure, a spark
    CARD_X.forEach((x, i) => {
      const card = k.slab(CARD_W * PX, CARD_H * PX, 0.012, litWhite, 0.022, 0.003);
      card.position.set(px(x, CARD_W), py(CARD_Y, CARD_H), 0.01);
      card.castShadow = false;
      card.receiveShadow = false;
      ui.add(reg(card, 0.88 + i * 0.04, 'pop'));
      // label: a short grey bar
      const label = k.slab(0.085, 0.009, 0.005, k.mats.recess, 0.003, 0.001);
      label.position.set(px(x + 12, 88), py(CARD_Y + 12, 12), 0.02);
      k.detail(label);
      ui.add(reg(label, 0.94 + i * 0.04, 'pop'));
      // figure: the number, as a solid bar (the first is the accent)
      const figure = k.slab(i === 0 ? 0.11 : 0.085, 0.024, 0.008, i === 0 ? k.mats.blue : k.mats.ink, 0.008, 0.0015);
      figure.position.set(px(x + 12, 70), py(CARD_Y + 34, 24), 0.021);
      k.detail(figure);
      ui.add(reg(figure, 0.96 + i * 0.04, 'pop'));
      // a small delta pill
      const delta = k.slab(0.038, 0.012, 0.005, i === 2 ? k.mats.recess : k.mats.pale, 0.006, 0.001);
      delta.position.set(px(x + 12, 34), py(CARD_Y + 58, 12), 0.02);
      k.detail(delta);
      ui.add(reg(delta, 0.98 + i * 0.04, 'pop'));
      // the sparkline: three tiny raised steps
      for (let s = 0; s < 3; s++) {
        const h = 0.008 + s * 0.005 + (i === 1 ? 0.004 : 0);
        const step = k.slab(0.016, h, 0.004, i === 0 ? k.mats.blue : k.mats.pale, 0.003, 0.001);
        step.position.set(px(x + CARD_W - 44 + s * 12, 16), py(CARD_Y + 44 - h / PX, 8), 0.02);
        k.detail(step);
        ui.add(reg(step, 1.0 + s * 0.02, 'pop'));
      }
    });

    // the live badge, in the chart zone's header
    const badge = k.slab(0.132, 0.04, 0.009, litWhite, 0.02, 0.003);
    badge.position.set(px(CHART.x + 118, 76), py(CHART.y + 9, 26), 0.011);
    badge.castShadow = false;
    badge.receiveShadow = false;
    ui.add(reg(badge, 1.05, 'pop'));
    const badgeDot = k.slab(0.016, 0.016, 0.006, k.mats.blue, 0.008, 0.0015);
    badgeDot.position.set(px(CHART.x + 126, 16), py(CHART.y + 14, 16), 0.02);
    k.detail(badgeDot);
    ui.add(reg(badgeDot, 1.07, 'pop'));
    const badgeBar = k.slab(0.056, 0.008, 0.004, k.mats.ink, 0.004, 0.001);
    badgeBar.position.set(px(CHART.x + 148, 40), py(CHART.y + 18, 8), 0.02);
    k.detail(badgeBar);
    ui.add(reg(badgeBar, 1.08, 'pop'));

    /* ── the real bars: they rise out of the chart's baseline ─────────── */

    const vals = [0.34, 0.5, 0.42, 0.64, 0.56, 0.78];
    const shown = vals.map(() => 0);
    const bars: THREE.Mesh[] = [];
    // the bars stand on the baseline drawn in the texture
    const baseY = py(CHART.y + CHART.h - 14, 0);
    const barW = 0.05;
    const barGap = 0.108;
    const barStart = px(CHART.x + 28, 0);
    vals.forEach((_, i) => {
      const bar = k.box(barW, 1, 0.02, i === vals.length - 1 ? k.mats.blue : k.mats.soft, 0.008);
      bar.position.set(barStart + i * barGap, baseY, 0.012);
      bar.scale.y = 0.001;
      bar.castShadow = false;
      bar.receiveShadow = false;
      ui.add(reg(bar, 1.1 + i * 0.03, 'grow'));
      bars.push(bar);
    });

    // The occlusion pass reads the hairline gap between a card and the glass
    // as a deep crevice and dulls every card, so the raised UI is kept out of
    // it. Set once the group is full: a traverse on an empty group does nothing.
    ui.traverse((o) => o.layers.set(LAYER_NO_AO));

    /* ── activity ─────────────────────────────────────────────────────── */

    let on = false;
    let hit = 0;

    return {
      root,
      parts,
      // the bars rise and the screen swaps material when the module wakes
      dynamic: [screen, ...bars],
      activate() {
        on = true;
        screen.material = screenOn;
      },
      receive() {
        hit = 1;
        vals.shift();
        const last = vals[vals.length - 1];
        vals.push(Math.min(0.95, Math.max(0.22, last + (rand() - 0.44) * 0.24)));
        shown.shift();
        shown.push(0.02);
      },
      tick(dt, t, s) {
        if (!s.settled) return;
        for (let i = 0; i < bars.length; i++) {
          const target = on ? vals[i] * 0.23 : 0;
          shown[i] = damp(shown[i], target, 6, dt);
          bars[i].scale.y = Math.max(0.001, shown[i]);
          bars[i].visible = shown[i] > 0.004;
        }
        // the live dot and the chin light breathe slowly, and flare on an event
        hit = Math.max(0, hit - dt * 1.6);
        const breathe = 0.75 + 0.25 * Math.sin(t * 0.9);
        ledMat.emissiveIntensity = on ? 0.8 * breathe + hit * 1.3 : 0.12;
      },
    };
  },
};

export default spec;

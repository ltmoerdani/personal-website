/**
 * The hero scene: a plan on paper grows into a working system.
 *
 * Seen from above at an isometric angle, on the page's own paper (the canvas
 * is transparent, so the CSS background shows through):
 *
 *   plan      a street grid draws itself outward from one point, the way a
 *             site plan is laid out before anything is built
 *   build     plot outlines are drawn in blue, then white modules rise out of
 *             them; while they rise their edges are still blueprint blue,
 *             once they stand they turn to soft pencil grey
 *   connect   each new module is wired to its nearest neighbour, so the
 *             modules form one network rather than a pile of boxes
 *   run       small blue packets travel the wires; a module lights up when
 *             one arrives: the system is working, not just standing there
 *   grow      afterwards something is always being built: an empty plot is
 *             planned and raised every few seconds; once the lot is full, an
 *             old outlying module is taken down to its plan and rebuilt
 *
 * One module is solid blue: the need, in the same blue as the pencil that
 * corrects the headline. Everything else is white, lit by a sky light and a
 * soft sun whose shadow is tinted blue-slate, never black.
 *
 *   pointer   the view turns a few degrees toward you
 *   scroll    the camera rises toward plan view and the modules sink back
 *             into their outlines: leaving the hero returns it to the drawing
 */

import * as THREE from 'three';
import { TIER_DPR, type Tier } from './tier';

export type HeroScene = {
  start(): void;
  stop(): void;
  resize(): void;
  pointer(x: number, y: number): void;
  scroll(p: number): void;
  dispose(): void;
};

type Options = {
  tier: Exclude<Tier, 'none'>;
  still: boolean;
  onReady(): void;
  onLost(): void;
};

/* ── constants ─────────────────────────────────────────────────────────── */

const COLS = 7;
const ROWS = 6;
const CELL = 1;
const STREET = 0.34;
const PITCH = CELL + STREET;
const LOT_W = COLS * PITCH - STREET;
const LOT_D = ROWS * PITCH - STREET;

const BLUE = new THREE.Color('#2B45D4');
const BLUE_SOFT = new THREE.Color('#7F92F0');
const PENCIL = new THREE.Color('#A7B2C2');
const WHITE = new THREE.Color('#FFFFFF');
const TINT = new THREE.Color('#E4E9FF');

const PLAN_DUR = 0.45; // outline draws
const RISE_DELAY = 0.3; // outline → rise
const RISE_DUR = 0.9;
const WIRE_DUR = 0.6;
const FALL_DUR = 0.9;
const IDLE_EVERY = 2.8; // one event every few seconds once the intro is done
const PACKET_SPEED = 1.15; // world units / s
const STILL_TIME = 60;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOut = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const damp = (a: number, b: number, rate: number, dt: number) => a + (b - a) * (1 - Math.exp(-rate * dt));

/** Seeded so every visit draws the same town. */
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

/** A polyline sampled densely enough that setDrawRange reads as a pen moving. */
function sampled(points: THREE.Vector3[], step = 0.06) {
  const out: THREE.Vector3[] = [points[0].clone()];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const n = Math.max(1, Math.ceil(a.distanceTo(b) / step));
    for (let k = 1; k <= n; k++) out.push(a.clone().lerp(b, k / n));
  }
  return out;
}

function pathLength(p: THREE.Vector3[]) {
  let l = 0;
  for (let i = 1; i < p.length; i++) l += p[i - 1].distanceTo(p[i]);
  return l;
}

function pointAt(p: THREE.Vector3[], cum: number[], d: number, out: THREE.Vector3) {
  if (d <= 0) return out.copy(p[0]);
  const total = cum[cum.length - 1];
  if (d >= total) return out.copy(p[p.length - 1]);
  let i = 1;
  while (cum[i] < d) i++;
  const k = (d - cum[i - 1]) / (cum[i] - cum[i - 1] || 1);
  return out.copy(p[i - 1]).lerp(p[i], k);
}

/* ── types ─────────────────────────────────────────────────────────────── */

type State = 'empty' | 'plan' | 'rise' | 'built' | 'fall';

type Plot = {
  i: number;
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  need: boolean;
  tinted: boolean;
  state: State;
  t0: number;
  builtAt: number;
  flash: number;
  group: THREE.Group;
  body: THREE.Mesh;
  side: THREE.MeshLambertMaterial;
  top: THREE.MeshLambertMaterial;
  edges: THREE.LineSegments;
  edgeMat: THREE.LineBasicMaterial;
  outline: THREE.Line;
  outlineMat: THREE.LineBasicMaterial;
  outlineN: number;
};

type Wire = {
  a: Plot;
  b: Plot;
  pts: THREE.Vector3[];
  cum: number[];
  len: number;
  line: THREE.Line;
  mat: THREE.LineBasicMaterial;
  born: number;
  dying: number; // < 0 while alive
  from: number; // how much was drawn when it began to retract
  phase: number;
  lastU: number;
};

/* ── the scene ─────────────────────────────────────────────────────────── */

export function createHeroScene(host: HTMLElement, opts: Options): HeroScene {
  const { tier, still } = opts;
  const rand = rng(20261215);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: tier === 'low' ? 'low-power' : 'high-performance',
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const canvas = renderer.domElement;
  host.appendChild(canvas);

  const scene = new THREE.Scene();

  /* light: open sky, a soft sun from the upper left, shadows tinted slate-blue */
  const sky = new THREE.HemisphereLight(0xffffff, 0xc7d2f2, 1.75);
  scene.add(sky);
  const sun = new THREE.DirectionalLight(0xfffaf2, 1.35);
  sun.position.set(-6, 12, 4);
  sun.castShadow = true;
  const sm = tier === 'high' ? 2048 : 1024;
  sun.shadow.mapSize.set(sm, sm);
  sun.shadow.radius = 4;
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.02;
  const sc = sun.shadow.camera;
  sc.left = -9;
  sc.right = 9;
  sc.top = 9;
  sc.bottom = -9;
  sc.near = 1;
  sc.far = 40;
  scene.add(sun);
  scene.add(sun.target);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.ShadowMaterial({ color: 0x2a3f8f, opacity: 0.13 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  /* the street grid: segments sorted by distance from the seed so the plan
     spreads outward like ink */
  const seed = new THREE.Vector2(0.6, 0.4);
  const gridSegs: Array<{ a: THREE.Vector3; b: THREE.Vector3; d: number }> = [];
  const x0 = -LOT_W / 2 - STREET / 2;
  const z0 = -LOT_D / 2 - STREET / 2;
  const ext = 0.9;
  for (let c = 0; c <= COLS; c++) {
    const x = x0 + c * PITCH;
    for (let r = -1; r <= ROWS; r++) {
      const za = Math.max(z0 - ext, z0 + r * PITCH);
      const zb = Math.min(z0 + ROWS * PITCH + ext, z0 + (r + 1) * PITCH);
      if (zb <= za) continue;
      const a = new THREE.Vector3(x, 0.002, za);
      const b = new THREE.Vector3(x, 0.002, zb);
      gridSegs.push({ a, b, d: Math.hypot(x - seed.x, (za + zb) / 2 - seed.y) });
    }
  }
  for (let r = 0; r <= ROWS; r++) {
    const z = z0 + r * PITCH;
    for (let c = -1; c <= COLS; c++) {
      const xa = Math.max(x0 - ext, x0 + c * PITCH);
      const xb = Math.min(x0 + COLS * PITCH + ext, x0 + (c + 1) * PITCH);
      if (xb <= xa) continue;
      gridSegs.push({
        a: new THREE.Vector3(xa, 0.002, z),
        b: new THREE.Vector3(xb, 0.002, z),
        d: Math.hypot((xa + xb) / 2 - seed.x, z - seed.y),
      });
    }
  }
  gridSegs.sort((p, q) => p.d - q.d);
  const gridMaxD = gridSegs[gridSegs.length - 1].d;
  const gridGeo = new THREE.BufferGeometry().setFromPoints(gridSegs.flatMap((s) => [s.a, s.b]));
  const gridMat = new THREE.LineBasicMaterial({ color: BLUE, transparent: true, opacity: 0.16, depthWrite: false });
  const grid = new THREE.LineSegments(gridGeo, gridMat);
  grid.renderOrder = -1;
  scene.add(grid);

  /* plots */
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  boxGeo.translate(0, 0.5, 0);
  const edgeGeo = new THREE.EdgesGeometry(boxGeo);
  const plots: Plot[] = [];
  const needIndex = 3 * COLS + 4; // a front-centre plot, near the eye line
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const i = r * COLS + c;
      const x = -LOT_W / 2 + CELL / 2 + c * PITCH;
      const z = -LOT_D / 2 + CELL / 2 + r * PITCH;
      const centre = 1 - Math.min(1, Math.hypot(x - seed.x, z - seed.y) / 5.2);
      const need = i === needIndex;
      const w = CELL * (0.7 + rand() * 0.22);
      const d = CELL * (0.7 + rand() * 0.22);
      const h = need ? 2.05 : 0.28 + Math.pow(rand(), 1.6) * (0.55 + centre * 1.35);

      const side = new THREE.MeshLambertMaterial({ color: need ? BLUE : WHITE, transparent: true, opacity: 0 });
      const top = new THREE.MeshLambertMaterial({ color: need ? BLUE : WHITE, transparent: true, opacity: 0 });
      // BoxGeometry face order: +x, -x, +y, -y, +z, -z
      const body = new THREE.Mesh(boxGeo, [side, side, top, side, side, side]);
      body.castShadow = true;
      body.receiveShadow = true;
      body.scale.set(w, 0.0001, d);
      const edgeMat = new THREE.LineBasicMaterial({ color: BLUE, transparent: true, opacity: 0 });
      const edges = new THREE.LineSegments(edgeGeo, edgeMat);
      edges.scale.copy(body.scale);

      const hw = w / 2 + 0.06;
      const hd = d / 2 + 0.06;
      const y = 0.004;
      const outlinePts = sampled([
        new THREE.Vector3(-hw - 0.12, y, -hd),
        new THREE.Vector3(hw, y, -hd),
        new THREE.Vector3(hw, y, hd + 0.12),
        new THREE.Vector3(hw, y, hd),
        new THREE.Vector3(-hw, y, hd),
        new THREE.Vector3(-hw, y, -hd - 0.12),
      ]);
      const outlineMat = new THREE.LineBasicMaterial({ color: BLUE, transparent: true, opacity: 0, depthWrite: false });
      const outline = new THREE.Line(new THREE.BufferGeometry().setFromPoints(outlinePts), outlineMat);
      outline.geometry.setDrawRange(0, 0);

      const group = new THREE.Group();
      group.position.set(x, 0, z);
      group.add(body, edges, outline);
      group.visible = false;
      scene.add(group);

      plots.push({
        i,
        x,
        z,
        w,
        d,
        h,
        need,
        tinted: !need && rand() < 0.16,
        state: 'empty',
        t0: 0,
        builtAt: 0,
        flash: 0,
        group,
        body,
        side,
        top,
        edges,
        edgeMat,
        outline,
        outlineMat,
        outlineN: outlinePts.length,
      });
    }
  }

  /* wires */
  const wires: Wire[] = [];
  const wireGroup = new THREE.Group();
  scene.add(wireGroup);

  const degree = (p: Plot) => wires.filter((w) => w.dying < 0 && (w.a === p || w.b === p)).length;

  const connect = (p: Plot, t: number) => {
    let best: Plot | null = null;
    let bd = Infinity;
    for (const q of plots) {
      if (q === p || (q.state !== 'built' && q.state !== 'rise')) continue;
      const dd = Math.abs(q.x - p.x) + Math.abs(q.z - p.z);
      if (dd < bd) {
        bd = dd;
        best = q;
      }
    }
    if (!best) return;
    // run along the street beside each plot: out to the street, along, in
    const y = 0.012;
    const sx = p.x + (best.x >= p.x ? 1 : -1) * (CELL / 2 + STREET / 2);
    const sz = best.z + (p.z >= best.z ? 1 : -1) * (CELL / 2 + STREET / 2);
    const raw = [
      new THREE.Vector3(p.x, y, p.z),
      new THREE.Vector3(sx, y, p.z),
      new THREE.Vector3(sx, y, sz),
      new THREE.Vector3(best.x, y, sz),
      new THREE.Vector3(best.x, y, best.z),
    ];
    const pts = sampled(raw, 0.05);
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i - 1].distanceTo(pts[i]));
    const mat = new THREE.LineBasicMaterial({ color: BLUE, transparent: true, opacity: 0.55, depthWrite: false });
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat);
    line.geometry.setDrawRange(0, 0);
    wireGroup.add(line);
    wires.push({ a: p, b: best, pts, cum, len: pathLength(pts), line, mat, born: t, dying: -1, from: 1, phase: rand() * 2, lastU: NaN });
  };

  /* packets: a dot and a faint halo per wire */
  const MAX_PACKETS = plots.length;
  const dotGeo = new THREE.CircleGeometry(0.055, 16).rotateX(-Math.PI / 2);
  const haloGeo = new THREE.CircleGeometry(0.17, 24).rotateX(-Math.PI / 2);
  const dots = new THREE.InstancedMesh(dotGeo, new THREE.MeshBasicMaterial({ color: BLUE }), MAX_PACKETS);
  const halos = new THREE.InstancedMesh(
    haloGeo,
    new THREE.MeshBasicMaterial({ color: BLUE_SOFT, transparent: true, opacity: 0.22, depthWrite: false }),
    MAX_PACKETS,
  );
  dots.count = 0;
  halos.count = 0;
  dots.renderOrder = 2;
  halos.renderOrder = 1;
  scene.add(halos, dots);

  /* ── the story ─────────────────────────────────────────────────────── */

  const order = [...plots].sort(
    (p, q) => Math.hypot(p.x - seed.x, p.z - seed.y) - Math.hypot(q.x - seed.x, q.z - seed.y),
  );
  // the intro raises about two thirds of the lot; the rest grows in later
  const introSet = order.filter((p, k) => p.need || (k < 30 && rand() < 0.82));
  introSet.forEach((p, k) => {
    p.state = 'plan';
    p.t0 = 0.9 + k * 0.1;
  });
  let nextEvent = 0.9 + introSet.length * 0.1 + 1.6;

  const plan = (p: Plot, t: number) => {
    p.state = 'plan';
    p.t0 = t;
    p.h = p.need ? p.h : 0.28 + Math.pow(rand(), 1.4) * 1.5;
  };

  const event = (t: number) => {
    const empty = plots.filter((p) => p.state === 'empty');
    if (empty.length) {
      // grow at the edge of what stands: an empty plot beside a built one
      const near = empty.filter((p) =>
        plots.some((q) => q.state === 'built' && Math.abs(q.x - p.x) + Math.abs(q.z - p.z) < PITCH * 1.5),
      );
      const pool = near.length ? near : empty;
      plan(pool[Math.floor(rand() * pool.length)], t);
      return;
    }
    // the lot is full: renew an old leaf module (one wire, so the network holds)
    const leaves = plots.filter((p) => p.state === 'built' && !p.need && t - p.builtAt > 14 && degree(p) <= 1);
    if (!leaves.length) return;
    const p = leaves[Math.floor(rand() * leaves.length)];
    p.state = 'fall';
    p.t0 = t;
    for (const w of wires)
      if (w.dying < 0 && (w.a === p || w.b === p)) {
        w.dying = t;
        w.from = clamp01((t - w.born) / WIRE_DUR);
      }
  };

  /* ── camera, pointer, scroll ───────────────────────────────────────── */

  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  const target = new THREE.Vector3(0, 0.35, 0);
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  const scr = { t: 0, s: 0 };
  let frame = { fx: 0.66, fy: 0.6, span: 1 };

  const deviceDpr = Math.min(window.devicePixelRatio || 1, 2);
  const dprRange = TIER_DPR[tier];
  let dpr = Math.min(deviceDpr, dprRange.max);
  let ceiling = Infinity;

  const applySize = () => {
    const w = Math.max(1, host.clientWidth);
    const h = Math.max(1, host.clientHeight);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    const aspect = w / h;
    if (w >= 1200) frame = { fx: 0.78, fy: 0.64, span: 15.5 / 0.44 };
    else if (w >= 900) frame = { fx: 0.77, fy: 0.66, span: 15.5 / 0.5 };
    // tablet: bottom right, beside the portrait caption, where the page is open
    else if (w >= 600) frame = { fx: 0.76, fy: 0.8, span: 15.5 / 0.5 };
    // phone: no open space on the first screen, so a small, faint town up top
    else frame = { fx: 0.76, fy: 0.11, span: 15.5 / 0.6 };
    // frustum height from the width the town should cover, never so short that it crops
    const vh = Math.max(frame.span / aspect, 12.5);
    const vw = vh * aspect;
    camera.left = -vw * frame.fx;
    camera.right = vw * (1 - frame.fx);
    camera.top = vh * frame.fy;
    camera.bottom = -vh * (1 - frame.fy);
    camera.updateProjectionMatrix();
  };

  /* ── per frame ─────────────────────────────────────────────────────── */

  const tmp = new THREE.Vector3();
  const mtx = new THREE.Matrix4();
  const edgeCol = new THREE.Color();
  let time = 0;

  const update = (dt: number) => {
    const t = still ? STILL_TIME : time;
    ptr.sx = damp(ptr.sx, ptr.x, 2.2, dt);
    ptr.sy = damp(ptr.sy, ptr.y, 2.2, dt);
    scr.s = damp(scr.s, scr.t, 6, dt);
    const s = easeInOut(scr.s);

    // plan grid spreads outward over the first ~1.6s
    const reach = easeOut(t / 1.6) * (gridMaxD + 0.5);
    let n = 0;
    while (n < gridSegs.length && gridSegs[n].d <= reach) n++;
    gridGeo.setDrawRange(0, n * 2);
    gridMat.opacity = 0.13 + 0.09 * s;

    if (!still) {
      while (t >= nextEvent) {
        event(nextEvent);
        nextEvent += IDLE_EVERY;
      }
    }

    for (const p of plots) {
      let outline = 0; // 0..1 drawn
      let outlineA = 0;
      let rise = 0; // 0..1 height
      let solid = 0; // face opacity
      let blue = 1; // edge colour, blue (plan) → pencil (built)

      if (still && p.state !== 'empty') {
        p.state = 'built';
      }
      const age = t - p.t0;
      switch (p.state) {
        case 'empty':
          break;
        case 'plan':
        case 'rise': {
          if (age < 0) break;
          outline = clamp01(age / PLAN_DUR);
          outlineA = 1;
          const ra = clamp01((age - RISE_DELAY) / RISE_DUR);
          rise = easeOut(ra);
          solid = clamp01((ra - 0.25) / 0.6);
          blue = 1 - clamp01((ra - 0.55) / 0.45);
          if (p.state === 'plan' && ra > 0) {
            p.state = 'rise';
            connect(p, t + RISE_DUR * 0.6);
          }
          if (ra >= 1) {
            p.state = 'built';
            p.builtAt = t;
            p.flash = 1;
          }
          break;
        }
        case 'built':
          outline = 1;
          outlineA = 0.55;
          rise = 1;
          solid = 1;
          blue = 0;
          break;
        case 'fall': {
          const fa = clamp01(age / FALL_DUR);
          outline = 1;
          outlineA = 1 - fa * 0.4;
          rise = 1 - easeInOut(fa);
          solid = 1 - clamp01((fa - 0.4) / 0.5);
          blue = clamp01(fa * 2);
          if (fa >= 1) {
            p.state = 'empty';
            // the empty plot will be planned again by a later event
          }
          break;
        }
      }

      p.group.visible = p.state !== 'empty' || outline > 0;
      if (!p.group.visible) continue;

      // scroll sinks the town back into its outlines
      const hgt = Math.max(0.0001, p.h * rise * (1 - 0.92 * s));
      p.body.scale.set(p.w, hgt, p.d);
      p.edges.scale.copy(p.body.scale);
      p.body.visible = rise > 0.001;
      p.edges.visible = p.body.visible;

      p.outline.geometry.setDrawRange(0, Math.floor(outline * p.outlineN));
      p.outlineMat.opacity = outlineA * (0.6 + 0.4 * s);

      const op = solid;
      p.side.opacity = op;
      p.top.opacity = op;
      const opaque = op >= 0.999;
      if (p.side.transparent === opaque) {
        p.side.transparent = !opaque;
        p.top.transparent = !opaque;
        p.side.depthWrite = opaque;
        p.top.depthWrite = opaque;
        p.side.needsUpdate = true;
        p.top.needsUpdate = true;
      }

      // a module lights up when a packet reaches it, then settles
      p.flash = Math.max(0, p.flash - dt * 1.1);
      if (!p.need) {
        const base = p.tinted ? TINT : WHITE;
        p.top.color.copy(base).lerp(TINT, 0).lerp(BLUE_SOFT, p.flash * 0.75);
        p.top.emissive.copy(BLUE).multiplyScalar(p.flash * 0.18);
      } else {
        p.top.emissive.copy(BLUE).multiplyScalar(0.12 + p.flash * 0.25);
        p.side.emissive.copy(BLUE).multiplyScalar(0.08);
      }

      edgeCol.copy(PENCIL).lerp(BLUE, Math.max(blue, s * 0.8));
      p.edgeMat.color.copy(edgeCol);
      p.edgeMat.opacity = rise > 0 ? (p.need ? 0.5 : 0.85) * Math.max(0.35, Math.min(1, rise * 3)) : 0;
    }

    // wires draw in, carry packets, and retract when a module is renewed
    let k = 0;
    for (let i = wires.length - 1; i >= 0; i--) {
      const w = wires[i];
      let drawn: number;
      if (w.dying >= 0) {
        const f = clamp01((t - w.dying) / (FALL_DUR * 0.7));
        drawn = w.from * (1 - f);
        if (f >= 1) {
          wireGroup.remove(w.line);
          w.line.geometry.dispose();
          w.mat.dispose();
          wires.splice(i, 1);
          continue;
        }
      } else {
        drawn = still ? 1 : clamp01((t - w.born) / WIRE_DUR);
      }
      w.line.geometry.setDrawRange(0, Math.floor(drawn * w.pts.length));
      w.mat.opacity = 0.42 + 0.25 * s;

      if (drawn < 1 || w.dying >= 0 || k >= MAX_PACKETS) {
        w.lastU = NaN;
        continue;
      }
      // ping-pong along the wire: 0→1 is a → b, 1→2 is back
      const u = ((t - w.born - WIRE_DUR) * PACKET_SPEED) / w.len + w.phase;
      const m = u % 2;
      const along = m < 1 ? m : 2 - m;
      if (!still && !Number.isNaN(w.lastU) && Math.floor(u) !== Math.floor(w.lastU)) {
        const arrived = Math.floor(u) % 2 === 1 ? w.b : w.a;
        if (arrived.state === 'built') arrived.flash = 1;
      }
      w.lastU = u;
      pointAt(w.pts, w.cum, along * w.len, tmp);
      tmp.y = 0.02;
      mtx.makeTranslation(tmp.x, tmp.y, tmp.z);
      dots.setMatrixAt(k, mtx);
      halos.setMatrixAt(k, mtx);
      k++;
    }
    dots.count = k;
    halos.count = k;
    dots.instanceMatrix.needsUpdate = true;
    halos.instanceMatrix.needsUpdate = true;

    // camera: isometric, a slow sway, a turn toward the pointer, a rise on scroll
    const intro = still ? 1 : easeInOut(t / 3.2);
    const az = Math.PI / 4 + 0.05 * Math.sin(t * 0.07) + ptr.sx * 0.12;
    const el = THREE.MathUtils.lerp(Math.atan(1 / Math.SQRT2) + 0.06 * (1 - intro) - ptr.sy * 0.05, 1.38, s);
    const dist = 50;
    camera.position.set(
      target.x + Math.sin(az) * Math.cos(el) * dist,
      target.y + Math.sin(el) * dist,
      target.z + Math.cos(az) * Math.cos(el) * dist,
    );
    camera.zoom = 0.94 + 0.06 * intro;
    camera.updateProjectionMatrix();
    camera.lookAt(target);
    sun.target.position.copy(target);
  };

  /* ── loop ──────────────────────────────────────────────────────────── */

  let raf = 0;
  let last = 0;
  let running = false;
  let disposed = false;
  let lost = false;
  let ready = false;
  let ema = 16.7;
  let slowFor = 0;
  let fastFor = 0;

  const render = () => {
    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      opts.onReady();
    }
  };

  const adapt = (dtMs: number) => {
    if (time < 4) return;
    ema += (dtMs - ema) * 0.08;
    if (ema > 21) {
      slowFor += dtMs;
      fastFor = 0;
    } else if (ema < 14.5) {
      fastFor += dtMs;
      slowFor = 0;
    } else {
      slowFor = 0;
      fastFor = 0;
    }
    const max = Math.min(deviceDpr, dprRange.max, ceiling);
    let next = dpr;
    if (slowFor > 1200 && dpr > dprRange.min) {
      ceiling = dpr - 0.05;
      next = Math.max(dprRange.min, dpr - 0.2);
    } else if (fastFor > 6000 && dpr < max) next = Math.min(max, dpr + 0.1);
    if (fastFor > 30000) ceiling = Infinity;
    if (next !== dpr) {
      dpr = next;
      slowFor = 0;
      fastFor = 0;
      ema = 16.7;
      applySize();
    }
  };

  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const dtMs = Math.min(Math.max(0, now - last), 100);
    last = now;
    const dt = Math.min(dtMs / 1000, 1 / 20);
    time += dt;
    update(dt);
    render();
    adapt(dtMs);
  };

  const renderStill = () => {
    // reduced motion: the finished town, wired, without travelling packets
    for (const p of plots) if (p.state !== 'empty') p.state = 'built';
    for (const p of plots) if (p.state === 'built' && !wires.some((w) => w.a === p || w.b === p)) connect(p, -10);
    update(1);
    dots.count = 0;
    halos.count = 0;
    render();
  };

  const onLost = () => {
    lost = true;
    stop();
    opts.onLost();
  };
  canvas.addEventListener('webglcontextlost', onLost);

  function start() {
    if (running || disposed || lost || still) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  applySize();
  if (still) renderStill();

  return {
    start,
    stop,
    resize() {
      applySize();
      if (still || !running) {
        update(0);
        if (still) {
          dots.count = 0;
          halos.count = 0;
        }
        render();
      }
    },
    pointer(x, y) {
      ptr.x = x;
      ptr.y = y;
    },
    scroll(p) {
      scr.t = clamp01(p);
    },
    dispose() {
      disposed = true;
      stop();
      canvas.removeEventListener('webglcontextlost', onLost);
      const geos = new Set<THREE.BufferGeometry>();
      const mats = new Set<THREE.Material>();
      scene.traverse((obj) => {
        const m = obj as THREE.Mesh;
        if (m.geometry) geos.add(m.geometry);
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => mats.add(x));
        else if (mat) mats.add(mat);
      });
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      dots.dispose();
      halos.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}

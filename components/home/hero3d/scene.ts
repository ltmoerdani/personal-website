/**
 * The hero scene: a business's loose paperwork becomes one working system.
 *
 * Seen from above at an isometric angle, on the page's own paper (the canvas
 * is transparent, so the CSS background shows through). The story follows the
 * problems the page lists: stock kept in different places, paper and
 * spreadsheets, the same manual work every week.
 *
 *   emergence     a blueprint grid draws outward; loose slips of paper, notes
 *                 and receipts flutter down and lie scattered on it
 *   construction  plots are drawn in blue around the clutter, the slips are
 *                 swept into them, and recognisable miniatures are assembled
 *                 part by part under a blue construction frame: a shop, stock
 *                 shelves, a phone with a chat, a laptop with an online shop,
 *                 a dashboard, gears for the repetitive work, a report printer
 *   connection    each one is wired to the data core in the middle, the solid
 *                 blue "need" under the headline
 *   activation    the first signal from the core reaches each module and
 *                 switches it on: screens light, bars rise, gears turn
 *   operation     orders keep arriving from outside the lot, and every step
 *                 causes the next: shop / phone / online shop → core → a
 *                 carton leaves the shelf, a bar grows on the dashboard; every
 *                 other order the gears turn and a report is printed and sent
 *
 *   pointer       the view turns a few degrees toward you
 *   scroll        the camera rises toward plan view and everything sinks back
 *                 into its outline: leaving the hero returns it to the drawing
 */

import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TIER_DPR, type Tier } from './tier';
import { makeScreen, disposeScreens } from './screens';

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

/* ── palette and timing ────────────────────────────────────────────────── */

const BLUE = new THREE.Color('#2B45D4');
const BLUE_SOFT = new THREE.Color('#7F92F0');

const GRID_DUR = 1.8;
const SLIP_AT = 0.3;
const PLAN_AT = 2.5; // first plot is drawn
const PLAN_STEP = 0.8; // next plot
const OUTLINE_DUR = 0.5;
const GATHER_DUR = 0.7;
const BUILD_DELAY = 0.45; // outline → first part
const PART_DUR = 0.6;
const WIRE_DELAY = 0.25; // after the last part lands
const WIRE_DUR = 0.55;
const PACKET_SPEED = 2.0; // world units / s
const ORDER_EVERY = 2.9;
const STILL_TIME = 60;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOut = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const backOut = (t: number) => {
  const x = clamp01(t) - 1;
  return 1 + 2.4 * x * x * x + 1.4 * x * x;
};
const damp = (a: number, b: number, rate: number, dt: number) => a + (b - a) * (1 - Math.exp(-rate * dt));
const smooth = (e0: number, e1: number, v: number) => {
  const x = clamp01((v - e0) / (e1 - e0));
  return x * x * (3 - 2 * x);
};

/** Seeded so every visit draws the same scene. */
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
function sampled(points: THREE.Vector3[], step = 0.05) {
  const out: THREE.Vector3[] = [points[0].clone()];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const n = Math.max(1, Math.ceil(a.distanceTo(b) / step));
    for (let k = 1; k <= n; k++) out.push(a.clone().lerp(b, k / n));
  }
  return out;
}

function pointAt(p: THREE.Vector3[], cum: number[], d: number, out: THREE.Vector3) {
  if (d <= 0) return out.copy(p[0]);
  const total = cum[cum.length - 1];
  if (d >= total) return out.copy(p[p.length - 1]);
  let lo = 1;
  let hi = cum.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (cum[mid] < d) lo = mid + 1;
    else hi = mid;
  }
  const k = (d - cum[lo - 1]) / (cum[lo] - cum[lo - 1] || 1);
  return out.copy(p[lo - 1]).lerp(p[lo], k);
}

/* ── types ─────────────────────────────────────────────────────────────── */

type PartKind = 'drop' | 'pop' | 'grow';

type Part = {
  obj: THREE.Object3D;
  at: number; // seconds after the module's build starts
  kind: PartKind;
  pos: THREE.Vector3;
  scl: THREE.Vector3;
};

type Mod = {
  key: string;
  x: number;
  z: number;
  root: THREE.Group;
  parts: Part[];
  buildLen: number;
  ghost: THREE.LineSegments;
  ghostMat: THREE.LineBasicMaterial;
  outline: THREE.Line;
  outlineMat: THREE.LineBasicMaterial;
  outlineN: number;
  planAt: number;
  buildAt: number;
  settled: boolean;
  active: boolean;
  activate(t: number): void;
  receive(t: number): void;
  tick(dt: number, t: number): void;
};

type Route = {
  pts: THREE.Vector3[];
  cum: number[];
  len: number;
  line: THREE.Line;
  mat: THREE.LineBasicMaterial;
  at: number; // starts drawing; Infinity until scheduled
  opacity: number;
};

type Packet = { r: Route; rev: boolean; t0: number; done(t: number): void };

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
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const canvas = renderer.domElement;
  host.appendChild(canvas);

  const scene = new THREE.Scene();

  /* light: open sky, a soft sun from the upper left, shadows tinted slate-blue */
  const sky = new THREE.HemisphereLight(0xffffff, 0xcdd6f2, 2.1);
  scene.add(sky);
  const sun = new THREE.DirectionalLight(0xfffaf2, 1.9);
  sun.position.set(-6, 12, 4);
  sun.castShadow = true;
  const sm = tier === 'high' ? 2048 : 1024;
  sun.shadow.mapSize.set(sm, sm);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.015;
  const sc = sun.shadow.camera;
  sc.left = -8;
  sc.right = 8;
  sc.top = 8;
  sc.bottom = -8;
  sc.near = 1;
  sc.far = 40;
  scene.add(sun);
  scene.add(sun.target);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.ShadowMaterial({ color: 0x2a3f8f, opacity: 0.12 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  /* ── materials ───────────────────────────────────────────────────── */

  const std = (color: THREE.ColorRepresentation, rough = 0.82) =>
    new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0 });
  const M = {
    white: std('#FFFFFF'),
    pad: std('#FBFCFE', 0.9),
    pale: std('#DCE3FB', 0.7),
    soft: std('#B7C3F6', 0.6),
    blue: std('#2B45D4', 0.45),
    blueTop: std('#4A62E6', 0.4),
    grey: std('#E3E8F0', 0.8),
    kraft: std('#EADBC3', 0.9),
    tape: std('#D9C4A2', 0.9),
    slot: std('#33415A', 0.6),
  };
  // screens are swapped (blank → on), so they are tracked here, not found in the scene
  const owned: THREE.Material[] = [];
  const screenMat = (kind: Parameters<typeof makeScreen>[0], w = 256, h = 160) => {
    const m = new THREE.MeshBasicMaterial({ map: makeScreen(kind, w, h), toneMapped: false });
    owned.push(m);
    return m;
  };

  /* geometry cache: rounded boxes standing on y = 0 */
  const geoCache = new Map<string, THREE.BufferGeometry>();
  const rboxGeo = (w: number, h: number, d: number, r: number) => {
    const key = `rb:${w}:${h}:${d}:${r}`;
    let g = geoCache.get(key);
    if (!g) {
      g = new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2) * 0.999);
      g.translate(0, h / 2, 0);
      geoCache.set(key, g);
    }
    return g;
  };
  const shadowed = <T extends THREE.Mesh>(m: T) => {
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };
  const rbox = (w: number, h: number, d: number, r: number, mat: THREE.Material) =>
    shadowed(new THREE.Mesh(rboxGeo(w, h, d, r), mat));
  const plane = (w: number, h: number, mat: THREE.Material) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  const cyl = (r: number, h: number, mat: THREE.Material, seg = 40) => {
    const g = new THREE.CylinderGeometry(r, r, h, seg);
    g.translate(0, h / 2, 0);
    return shadowed(new THREE.Mesh(g, mat));
  };

  /* awning stripes */
  const stripes = (() => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 32;
    const g = c.getContext('2d');
    if (g) {
      for (let i = 0; i < 8; i++) {
        g.fillStyle = i % 2 ? '#FFFFFF' : '#2B45D4';
        g.fillRect(i * 16, 0, 16, 32);
      }
    }
    const tx = new THREE.CanvasTexture(c);
    tx.colorSpace = THREE.SRGBColorSpace;
    return tx;
  })();

  /* gear outline with a hole */
  const gearGeo = (teeth: number, r: number, depth: number) => {
    const s = new THREE.Shape();
    const tooth = r * 0.17;
    const n = teeth * 4;
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const q = i % 4;
      const rr = q === 1 || q === 2 ? r : r - tooth;
      if (i === 0) s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    const hole = new THREE.Path();
    hole.absarc(0, 0, r * 0.28, 0, Math.PI * 2, true);
    s.holes.push(hole);
    const g = new THREE.ExtrudeGeometry(s, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2,
      curveSegments: 6,
    });
    g.translate(0, 0, -depth / 2);
    return g;
  };

  /* ── the blueprint grid: wide, fading toward the edges ─────────────── */

  const seed = new THREE.Vector2(0.2, 0.1);
  const GR = 13;
  const gridSegs: Array<{ a: THREE.Vector3; b: THREE.Vector3; d: number; al: number }> = [];
  for (let i = -GR; i <= GR; i++) {
    for (let j = -GR; j < GR; j++) {
      for (const dir of [0, 1]) {
        const a = dir ? new THREE.Vector3(i, 0.002, j) : new THREE.Vector3(j, 0.002, i);
        const b = dir ? new THREE.Vector3(i, 0.002, j + 1) : new THREE.Vector3(j + 1, 0.002, i);
        const mx = (a.x + b.x) / 2;
        const mz = (a.z + b.z) / 2;
        const r = Math.hypot(mx, mz);
        const al = 1 - smooth(3.5, GR - 0.5, r);
        if (al <= 0.01) continue;
        const major = Math.abs(i) % 4 === 0;
        gridSegs.push({ a, b, d: Math.hypot(mx - seed.x, mz - seed.y), al: al * (major ? 1 : 0.55) });
      }
    }
  }
  gridSegs.sort((p, q) => p.d - q.d);
  const gridMaxD = gridSegs[gridSegs.length - 1].d;
  const gridGeo = new THREE.BufferGeometry().setFromPoints(gridSegs.flatMap((s) => [s.a, s.b]));
  {
    const col = new Float32Array(gridSegs.length * 8);
    gridSegs.forEach((s, k) => {
      for (const v of [0, 1]) col.set([BLUE.r, BLUE.g, BLUE.b, s.al], k * 8 + v * 4);
    });
    gridGeo.setAttribute('color', new THREE.BufferAttribute(col, 4));
  }
  const gridMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.2, depthWrite: false });
  const grid = new THREE.LineSegments(gridGeo, gridMat);
  grid.renderOrder = -1;
  scene.add(grid);

  /* ── modules ─────────────────────────────────────────────────────── */

  const mods: Mod[] = [];

  const outlineOf = (w: number, d: number) => {
    const hw = w / 2 + 0.1;
    const hd = d / 2 + 0.1;
    const y = 0.004;
    const tick = 0.16;
    return sampled([
      new THREE.Vector3(-hw - tick, y, -hd),
      new THREE.Vector3(hw, y, -hd),
      new THREE.Vector3(hw, y, hd + tick),
      new THREE.Vector3(hw, y, hd),
      new THREE.Vector3(-hw, y, hd),
      new THREE.Vector3(-hw, y, -hd - tick),
    ]);
  };

  /** A module: a plot drawn on paper, a pad, and parts assembled on it. */
  const module = (key: string, x: number, z: number, padW: number, padD: number, h: number) => {
    const root = new THREE.Group();
    root.position.set(x, 0, z);
    scene.add(root);

    const pts = outlineOf(padW, padD);
    const outlineMat = new THREE.LineBasicMaterial({ color: BLUE, transparent: true, opacity: 0, depthWrite: false });
    const outline = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), outlineMat);
    outline.geometry.setDrawRange(0, 0);
    root.add(outline);

    const box = new THREE.BoxGeometry(padW + 0.04, h, padD + 0.04);
    box.translate(0, h / 2, 0);
    const ghostMat = new THREE.LineBasicMaterial({ color: BLUE, transparent: true, opacity: 0, depthWrite: false });
    const ghost = new THREE.LineSegments(new THREE.EdgesGeometry(box), ghostMat);
    box.dispose();
    ghost.visible = false;
    root.add(ghost);

    const m: Mod = {
      key,
      x,
      z,
      root,
      parts: [],
      buildLen: 0,
      ghost,
      ghostMat,
      outline,
      outlineMat,
      outlineN: pts.length,
      planAt: 0,
      buildAt: 0,
      settled: false,
      active: false,
      activate: () => {},
      receive: () => {},
      tick: () => {},
    };
    const pad = rbox(padW, 0.08, padD, 0.05, M.pad);
    part(m, root, pad, 0, 'grow');
    mods.push(m);
    return m;
  };

  /** Register a part: its resting transform is where it is when added. */
  function part(m: Mod, parent: THREE.Object3D, obj: THREE.Object3D, at: number, kind: PartKind) {
    parent.add(obj);
    m.parts.push({ obj, at, kind, pos: obj.position.clone(), scl: obj.scale.clone() });
    m.buildLen = Math.max(m.buildLen, at + PART_DUR);
    obj.visible = false;
    return obj;
  }

  const PAD_H = 0.08;
  const FACE = Math.PI / 4; // facing the camera square on

  /* the core: the need. The app itself, a blue app icon with a tick (it does
     what it should), floating over the plinth where the business's data lives */
  const core = module('core', 0, 0, 1.9, 1.9, 1.8);
  const tile = new THREE.Group();
  {
    const discs: THREE.Mesh[] = [];
    for (let i = 0; i < 2; i++) {
      const d = cyl(0.62 - i * 0.04, 0.2, i === 1 ? M.pale : M.white, 48);
      d.position.y = PAD_H + 0.02 + i * 0.25;
      part(core, core.root, d, 0.2 + i * 0.2, 'drop');
      discs.push(d);
    }
    tile.position.y = PAD_H + 0.62;
    tile.rotation.y = FACE;
    core.root.add(tile);
    const slab = rbox(0.98, 0.98, 0.18, 0.22, M.blue);
    slab.position.z = -0.09;
    part(core, tile, slab, 0.6, 'pop');
    // the tick: a thick polyline, extruded
    const tick = new THREE.Shape();
    const w = 0.075;
    const p = [new THREE.Vector2(-0.24, 0.5), new THREE.Vector2(-0.06, 0.31), new THREE.Vector2(0.27, 0.68)];
    const n1 = new THREE.Vector2(p[1].y - p[0].y, p[0].x - p[1].x).normalize().multiplyScalar(w);
    const n2 = new THREE.Vector2(p[2].y - p[1].y, p[1].x - p[2].x).normalize().multiplyScalar(w);
    tick.moveTo(p[0].x + n1.x, p[0].y + n1.y);
    tick.lineTo(p[1].x + n1.x * 1.1, p[1].y + n1.y * 1.6);
    tick.lineTo(p[2].x + n2.x, p[2].y + n2.y);
    tick.lineTo(p[2].x - n2.x, p[2].y - n2.y);
    tick.lineTo(p[1].x - n1.x * 1.1, p[1].y - n1.y * 1.9);
    tick.lineTo(p[0].x - n1.x, p[0].y - n1.y);
    tick.closePath();
    const tickGeo = new THREE.ExtrudeGeometry(tick, { depth: 0.05, bevelEnabled: false });
    const mark = shadowed(new THREE.Mesh(tickGeo, M.white));
    mark.position.set(0, -0.07, 0.09);
    part(core, tile, mark, 0.85, 'pop');
    // a window's title bar, so the icon reads as an app, not a stamp
    const bar = new THREE.Mesh(rboxGeo(0.76, 0.13, 0.03, 0.05), M.white);
    bar.position.set(0, 0.74, 0.085);
    part(core, tile, bar, 0.75, 'pop');
    const dotGeo3 = new THREE.CircleGeometry(0.028, 16);
    for (let i = 0; i < 3; i++) {
      const dot = new THREE.Mesh(dotGeo3, M.blue);
      dot.position.set(-0.27 + i * 0.09, 0.805, 0.117);
      part(core, tile, dot, 0.8, 'pop');
    }
    const ringMat = new THREE.MeshBasicMaterial({ color: BLUE_SOFT, transparent: true, opacity: 0, depthWrite: false });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.78, 0.84, 64).rotateX(-Math.PI / 2), ringMat);
    ring.position.y = PAD_H + 0.01;
    core.root.add(ring);
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.66, 0.7, 64).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: BLUE, transparent: true, opacity: 0.35, depthWrite: false }),
    );
    halo.position.y = PAD_H + 0.006;
    part(core, core.root, halo, 0.2, 'pop');
    let pulse = -1;
    let bob = 0;
    core.activate = () => {
      core.active = true;
    };
    core.receive = (t) => {
      pulse = t;
      bob = 1;
    };
    core.tick = (dt, t) => {
      bob = Math.max(0, bob - dt * 3);
      // the app floats; when an order reaches it, it hops and turns once
      const hop = Math.sin(bob * Math.PI);
      tile.position.y = PAD_H + 0.62 + Math.sin(t * 1.3) * 0.035 + hop * 0.16;
      tile.rotation.y = FACE + Math.sin(t * 0.5) * 0.08;
      if (core.settled)
        for (let i = 0; i < discs.length; i++) discs[i].position.y = PAD_H + 0.02 + i * 0.25 + hop * 0.03 * (i + 1);
      const a = pulse < 0 ? 1 : clamp01((t - pulse) / 0.9);
      ring.scale.setScalar(1 + easeOut(a) * 0.8);
      ringMat.opacity = (1 - a) * 0.7;
    };
  }

  /* the shop: where sales happen */
  const shop = module('shop', 2.3, 2.0, 1.7, 1.5, 1.1);
  {
    const b = shop.root;
    const wall = rbox(1.25, 0.74, 0.95, 0.05, M.white);
    wall.position.y = PAD_H;
    part(shop, b, wall, 0.1, 'grow');
    const roof = rbox(1.4, 0.08, 1.1, 0.03, M.grey);
    roof.position.y = PAD_H + 0.74;
    part(shop, b, roof, 0.45, 'drop');
    const door = plane(0.3, 0.46, M.pale);
    door.position.set(-0.3, PAD_H + 0.23, 0.477);
    part(shop, b, door, 0.6, 'pop');
    const win = plane(0.46, 0.3, M.pale);
    win.position.set(0.2, PAD_H + 0.4, 0.477);
    part(shop, b, win, 0.65, 'pop');
    const side = plane(0.5, 0.28, M.pale);
    side.rotation.y = Math.PI / 2;
    side.position.set(0.627, PAD_H + 0.42, 0);
    part(shop, b, side, 0.7, 'pop');
    const awning = shadowed(
      new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.03, 0.36), [
        M.white,
        M.white,
        new THREE.MeshStandardMaterial({ map: stripes, roughness: 0.8 }),
        M.white,
        M.blue,
        M.white,
      ]),
    );
    awning.position.set(0, PAD_H + 0.62, 0.62);
    awning.rotation.x = 0.42;
    part(shop, b, awning, 0.8, 'drop');
    const sign = rbox(0.56, 0.2, 0.06, 0.03, M.blue);
    sign.position.set(0, PAD_H + 0.82, 0.3);
    part(shop, b, sign, 0.95, 'pop');
    let hit = 0;
    shop.activate = () => {
      shop.active = true;
      hit = 1;
    };
    shop.receive = () => {
      hit = 1;
    };
    shop.tick = (dt) => {
      hit = Math.max(0, hit - dt * 2.2);
      if (!shop.settled) return;
      sign.position.y = PAD_H + 0.82 + Math.sin(hit * Math.PI) * 0.14;
      (door.material as THREE.MeshStandardMaterial).emissive.copy(BLUE).multiplyScalar(hit * 0.5);
    };
    door.material = M.pale.clone();
  }

  /* stock shelves: cartons leave when an order goes out, then come back */
  const stock = module('stock', -2.8, 1.5, 1.6, 1.15, 1.3);
  const cartons: Array<{ m: THREE.Mesh; base: THREE.Vector3; out: number; back: number }> = [];
  {
    const b = stock.root;
    for (const sx of [-0.62, 0.62]) {
      const post = rbox(0.06, 1.12, 0.62, 0.02, M.grey);
      post.position.set(sx, PAD_H, 0);
      part(stock, b, post, 0.1, 'grow');
    }
    [0.08, 0.6, 1.12].forEach((y, i) => {
      const shelf = rbox(1.3, 0.05, 0.64, 0.02, M.white);
      shelf.position.set(0, PAD_H + y, 0);
      part(stock, b, shelf, 0.3 + i * 0.12, 'drop');
    });
    let k = 0;
    for (const level of [0, 1]) {
      for (const cx of [-0.38, 0, 0.38]) {
        const c = rbox(0.32, 0.3, 0.42, 0.03, M.kraft);
        const tape = new THREE.Mesh(rboxGeo(0.33, 0.006, 0.07, 0.002), M.tape);
        tape.position.y = 0.3;
        c.add(tape);
        c.position.set(cx, PAD_H + 0.13 + level * 0.52, 0.02);
        part(stock, b, c, 0.65 + k * 0.08, 'drop');
        cartons.push({ m: c, base: c.position.clone(), out: -1, back: -1 });
        k++;
      }
    }
    stock.activate = () => {
      stock.active = true;
    };
    stock.receive = (t) => {
      const here = cartons.filter((c) => c.out < 0);
      if (here.length <= 2) return;
      const c = here[Math.floor(rand() * here.length)];
      c.out = t;
      c.back = t + 4 + rand() * 3;
    };
    stock.tick = (_dt, t) => {
      if (!stock.settled) return;
      for (const c of cartons) {
        if (c.out < 0) continue;
        if (t >= c.back) {
          // restocked: drops back in
          const u = clamp01((t - c.back) / 0.5);
          c.m.position.set(c.base.x, c.base.y + (1 - easeOut(u)) * 0.5, c.base.z);
          c.m.scale.setScalar(Math.max(0.001, backOut(u)));
          if (u >= 1) c.out = -1;
          continue;
        }
        const u = clamp01((t - c.out) / 0.7);
        c.m.position.set(c.base.x, c.base.y, c.base.z + easeInOut(u) * 0.6);
        c.m.scale.setScalar(Math.max(0.001, 1 - easeInOut(clamp01((u - 0.4) / 0.6))));
      }
    };
  }

  /* the phone: customers order by chat */
  const phone = module('phone', -0.8, 2.9, 1.3, 1.3, 1.65);
  {
    const b = phone.root;
    const stand = rbox(0.5, 0.1, 0.42, 0.04, M.grey);
    stand.position.y = PAD_H;
    part(phone, b, stand, 0.1, 'grow');
    const body = new THREE.Group();
    body.position.set(0, PAD_H + 0.06, 0);
    body.rotation.set(-0.2, FACE - 0.25, 0, 'YXZ');
    body.scale.setScalar(1.28);
    b.add(body);
    const slab = rbox(0.64, 1.14, 0.07, 0.07, M.white);
    part(phone, body, slab, 0.25, 'grow');
    const screenBlank = screenMat('blank', 128, 224);
    const screenOn = screenMat('chat', 128, 224);
    const scr = plane(0.56, 1.02, screenBlank);
    scr.position.set(0, 0.57, 0.072);
    part(phone, body, scr, 0.55, 'pop');
    // chat bubbles: newest at the bottom, the rest move up
    const bubbles: Array<{ m: THREE.Mesh; slot: number; y: number; me: boolean }> = [];
    for (let i = 0; i < 10; i++) {
      const me = i % 2 === 1;
      const m = new THREE.Mesh(rboxGeo(0.32, 0.11, 0.03, 0.012), me ? M.blue : M.white);
      m.receiveShadow = true;
      m.visible = false;
      m.scale.setScalar(0.001);
      body.add(m);
      bubbles.push({ m, slot: 99, y: 0, me });
    }
    /** a new message at the bottom; the oldest free bubble of that side is reused */
    const say = (me: boolean) => {
      let bb = bubbles[0];
      let best = -1;
      for (const c of bubbles) if (c.me === me && c.slot > best) [bb, best] = [c, c.slot];
      for (const c of bubbles) c.slot++;
      bb.slot = 0;
      bb.y = 0.06;
      bb.m.visible = true;
      bb.m.scale.setScalar(0.001);
    };
    let reply = -1;
    phone.activate = () => {
      phone.active = true;
      scr.material = screenOn;
      say(true);
    };
    phone.receive = (t) => {
      // a customer writes; a moment later the system answers
      say(false);
      reply = t + 0.7;
    };
    phone.tick = (dt, t) => {
      if (reply > 0 && t >= reply) {
        reply = -1;
        say(true);
      }
      for (const bb of bubbles) {
        if (!bb.m.visible) continue;
        const target = bb.slot < 4 ? 0.14 + bb.slot * 0.16 : 0.14 + 4 * 0.16;
        bb.y = damp(bb.y, target, 10, dt);
        const s = bb.slot < 4 ? 1 : 0;
        const cur = bb.m.scale.x;
        const nx = damp(cur, s, 12, dt);
        bb.m.scale.setScalar(Math.max(0.001, nx));
        if (bb.slot >= 4 && nx < 0.01) bb.m.visible = false;
        bb.m.position.set(bb.me ? 0.09 : -0.09, bb.y, 0.09);
      }
    };
  }

  /* the laptop: the online shop */
  const laptop = module('laptop', 3.1, -0.4, 1.55, 1.25, 1.1);
  {
    const b = laptop.root;
    const g = new THREE.Group();
    g.position.y = PAD_H;
    g.rotation.y = FACE - 0.35;
    b.add(g);
    const base = rbox(1.2, 0.05, 0.8, 0.02, M.white);
    part(laptop, g, base, 0.1, 'grow');
    const keys = plane(1.0, 0.36, M.grey);
    keys.rotation.x = -Math.PI / 2;
    keys.position.set(0, 0.052, 0.04);
    part(laptop, g, keys, 0.3, 'pop');
    const lid = new THREE.Group();
    lid.position.set(0, 0.05, -0.38);
    lid.rotation.x = -0.24;
    g.add(lid);
    part(laptop, lid, rbox(1.2, 0.8, 0.035, 0.02, M.white), 0.4, 'grow');
    const blank = screenMat('blank');
    const on = screenMat('shop');
    const scr = plane(1.1, 0.7, blank);
    scr.position.set(0, 0.4, 0.037);
    part(laptop, lid, scr, 0.7, 'pop');
    const hiMat = new THREE.MeshBasicMaterial({ color: BLUE, transparent: true, opacity: 0, depthWrite: false });
    const hi = plane(0.33, 0.27, hiMat);
    hi.position.set(0.36, 0.43, 0.04);
    lid.add(hi);
    let hit = 0;
    laptop.activate = () => {
      laptop.active = true;
      scr.material = on;
    };
    laptop.receive = () => {
      hit = 1;
      hi.position.x = [-0.36, 0, 0.36][Math.floor(rand() * 3)];
      hi.position.y = rand() < 0.5 ? 0.43 : 0.18;
    };
    laptop.tick = (dt) => {
      hit = Math.max(0, hit - dt * 1.6);
      hiMat.opacity = Math.sin(hit * Math.PI) * 0.45;
    };
  }

  /* the dashboard: numbers that move when the business moves */
  const dash = module('dash', 2.1, -2.3, 1.75, 1.1, 1.5);
  {
    const b = dash.root;
    const g = new THREE.Group();
    g.position.y = PAD_H;
    g.rotation.y = FACE - 0.45;
    b.add(g);
    const foot = rbox(0.56, 0.05, 0.34, 0.02, M.grey);
    part(dash, g, foot, 0.1, 'grow');
    const post = rbox(0.09, 0.34, 0.09, 0.02, M.grey);
    post.position.y = 0.05;
    part(dash, g, post, 0.2, 'grow');
    const panel = new THREE.Group();
    panel.position.set(0, 0.36, 0);
    panel.rotation.x = -0.08;
    g.add(panel);
    part(dash, panel, rbox(1.56, 0.98, 0.06, 0.03, M.white), 0.35, 'grow');
    const face = plane(1.44, 0.86, new THREE.MeshBasicMaterial({ color: '#EEF2FF', toneMapped: false }));
    face.position.set(0, 0.49, 0.062);
    part(dash, panel, face, 0.55, 'pop');
    const head = plane(0.5, 0.06, new THREE.MeshBasicMaterial({ color: '#C3CBD6', toneMapped: false }));
    head.position.set(-0.4, 0.84, 0.064);
    part(dash, panel, head, 0.6, 'pop');
    const vals = [0.3, 0.42, 0.36, 0.55, 0.5, 0.66];
    const shown = vals.map(() => 0);
    const bars: THREE.Mesh[] = [];
    vals.forEach((_, i) => {
      const bar = rbox(0.13, 1, 0.05, 0.015, i === vals.length - 1 ? M.blue : M.soft);
      bar.castShadow = false;
      bar.position.set(-0.55 + i * 0.2, 0.12, 0.09);
      bar.scale.y = 0.001;
      panel.add(bar);
      bars.push(bar);
    });
    let on = false;
    dash.activate = () => {
      dash.active = true;
      on = true;
    };
    dash.receive = () => {
      vals.shift();
      const last = vals[vals.length - 1];
      vals.push(Math.min(0.66, Math.max(0.2, last + (rand() - 0.42) * 0.2)));
      shown.shift();
      shown.push(0.02);
    };
    dash.tick = (dt) => {
      for (let i = 0; i < bars.length; i++) {
        shown[i] = damp(shown[i], on && dash.settled ? vals[i] : 0, 5, dt);
        bars[i].scale.y = Math.max(0.001, shown[i]);
        bars[i].visible = shown[i] > 0.005;
      }
    };
  }

  /* gears: the repetitive work, now done by the system */
  const gears = module('gears', -0.2, -3.1, 1.35, 1.0, 1.2);
  {
    const b = gears.root;
    const g = new THREE.Group();
    g.position.y = PAD_H;
    g.rotation.y = FACE - 0.3;
    b.add(g);
    const block = rbox(1.1, 0.12, 0.34, 0.03, M.grey);
    part(gears, g, block, 0.1, 'grow');
    const big = shadowed(new THREE.Mesh(gearGeo(10, 0.42, 0.11), M.white));
    big.position.set(-0.22, 0.58, 0);
    part(gears, g, big, 0.35, 'pop');
    const small = shadowed(new THREE.Mesh(gearGeo(7, 0.29, 0.11), M.soft));
    small.position.set(0.42, 0.43, 0.03);
    part(gears, g, small, 0.55, 'pop');
    for (const gg of [big, small]) {
      const axle = cyl(0.06, 0.2, M.blue, 16);
      axle.rotation.x = Math.PI / 2;
      axle.position.set(gg.position.x, gg.position.y, gg.position.z - 0.1);
      part(gears, g, axle, 0.3, 'pop');
    }
    let spin = 0;
    let boost = 0;
    gears.activate = () => {
      gears.active = true;
    };
    gears.receive = () => {
      boost = 1;
    };
    gears.tick = (dt) => {
      boost = Math.max(0, boost - dt * 0.6);
      if (gears.active) spin += dt * (0.35 + boost * 2.4);
      big.rotation.z = spin;
      small.rotation.z = -spin * (10 / 7) + 0.2;
    };
  }

  /* the printer: reports, printed and stacked */
  const printer = module('printer', -2.0, -1.6, 1.4, 1.1, 1.0);
  {
    const b = printer.root;
    const g = new THREE.Group();
    g.position.y = PAD_H;
    g.rotation.y = FACE - 0.4;
    b.add(g);
    const body = rbox(0.7, 0.34, 0.56, 0.06, M.white);
    body.position.x = -0.22;
    part(printer, g, body, 0.1, 'grow');
    const slot = plane(0.5, 0.04, M.slot);
    slot.rotation.x = -Math.PI / 2;
    slot.position.set(-0.22, 0.342, -0.08);
    part(printer, g, slot, 0.4, 'pop');
    const tray = rbox(0.5, 0.03, 0.18, 0.01, M.pale);
    tray.position.set(-0.22, 0.12, 0.3);
    part(printer, g, tray, 0.45, 'pop');
    const stack = rbox(0.44, 0.012, 0.58, 0.004, M.white);
    stack.position.set(0.42, 0, 0.02);
    part(printer, g, stack, 0.6, 'pop');
    const top = plane(0.42, 0.56, new THREE.MeshStandardMaterial({ map: makeScreen('paper', 160, 208), roughness: 0.9 }));
    top.rotation.x = -Math.PI / 2;
    top.position.set(0.42, 0.014, 0.02);
    part(printer, g, top, 0.7, 'pop');
    const sheetMat = new THREE.MeshStandardMaterial({
      map: makeScreen('paper', 160, 208),
      roughness: 0.9,
      side: THREE.DoubleSide,
    });
    const sheetGeo = new THREE.PlaneGeometry(0.42, 0.56);
    sheetGeo.translate(0, 0.28, 0);
    const sheet = shadowed(new THREE.Mesh(sheetGeo, sheetMat));
    sheet.visible = false;
    g.add(sheet);
    let printAt = -1;
    let count = 1;
    printer.activate = () => {
      printer.active = true;
    };
    printer.receive = (t) => {
      if (printAt < 0) printAt = t;
    };
    const from = new THREE.Vector3(-0.22, 0.34, -0.08);
    printer.tick = (_dt, t) => {
      if (!printer.settled) return;
      stack.scale.y = count;
      top.position.y = 0.012 * count + 0.002;
      if (printAt < 0) return;
      const a = t - printAt;
      sheet.visible = true;
      if (a < 0.7) {
        // the sheet rises out of the slot
        const u = easeOut(a / 0.7);
        sheet.position.copy(from);
        sheet.rotation.set(-0.1, 0, 0);
        sheet.scale.set(1, Math.max(0.001, u * 0.9), 1);
      } else if (a < 1.4) {
        // and is laid on the stack
        const u = easeInOut((a - 0.7) / 0.7);
        sheet.scale.set(1, 1, 1);
        sheet.position.set(
          THREE.MathUtils.lerp(from.x, 0.42, u),
          THREE.MathUtils.lerp(from.y + 0.05, 0.012 * count + 0.02, u) + Math.sin(u * Math.PI) * 0.35,
          THREE.MathUtils.lerp(from.z, 0.02 + 0.28, u), // laid flat, the sheet runs toward -z from its edge
        );
        sheet.rotation.set(THREE.MathUtils.lerp(-0.1, -Math.PI / 2, u), 0, 0);
      } else {
        sheet.visible = false;
        printAt = -1;
        count = Math.min(9, count + 1);
      }
    };
  }

  /* ── loose paperwork: what the business runs on before ───────────── */

  type Slip = { m: THREE.Mesh; to: Mod; x: number; z: number; yaw: number; at: number; tilt: number };
  const slips: Slip[] = [];
  {
    const paperMat = new THREE.MeshStandardMaterial({ map: makeScreen('paper', 160, 208), roughness: 0.95, side: THREE.DoubleSide });
    const noteMat = new THREE.MeshStandardMaterial({ map: makeScreen('note', 160, 160), roughness: 0.95, side: THREE.DoubleSide });
    const paperGeo = new THREE.PlaneGeometry(0.55, 0.72).rotateX(-Math.PI / 2);
    const noteGeo = new THREE.PlaneGeometry(0.5, 0.5).rotateX(-Math.PI / 2);
    const outer = mods.filter((m) => m !== core);
    for (let i = 0; i < 22; i++) {
      const to = i < outer.length ? outer[i] : outer[Math.floor(rand() * outer.length)];
      const a = rand() * Math.PI * 2;
      const r = 0.3 + rand() * 0.9;
      const x = to.x + Math.cos(a) * r;
      const z = to.z + Math.sin(a) * r;
      const note = rand() < 0.4;
      const m = new THREE.Mesh(note ? noteGeo : paperGeo, note ? noteMat : paperMat);
      m.castShadow = true;
      m.visible = false;
      scene.add(m);
      slips.push({ m, to, x, z, yaw: rand() * Math.PI * 2, at: SLIP_AT + rand() * 1.6, tilt: rand() * 2 - 1 });
    }
  }

  /* ── the plan: when each module is drawn, built and wired ─────────── */

  const buildOrder = [core, shop, stock, phone, laptop, dash, gears, printer];
  buildOrder.forEach((m, k) => {
    m.planAt = PLAN_AT + k * PLAN_STEP;
    m.buildAt = m.planAt + BUILD_DELAY;
  });

  /* routes: wires along the drawing, and roads in from outside */
  const routes: Route[] = [];
  const wireGroup = new THREE.Group();
  scene.add(wireGroup);
  const route = (raw: THREE.Vector3[], opacity = 0.5) => {
    const pts = sampled(raw, 0.05);
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i - 1].distanceTo(pts[i]));
    const mat = new THREE.LineBasicMaterial({ color: BLUE, transparent: true, opacity: 0, depthWrite: false });
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat);
    line.geometry.setDrawRange(0, 0);
    wireGroup.add(line);
    const r: Route = { pts, cum, len: cum[cum.length - 1], line, mat, at: Infinity, opacity };
    routes.push(r);
    return r;
  };
  const Y = 0.012;
  const v = (x: number, z: number) => new THREE.Vector3(x, Y, z);
  /** an L along the grid from a module to another (x first, then z) */
  const link = (a: Mod, b: Mod, zFirst = false) =>
    route(zFirst ? [v(a.x, a.z), v(a.x, b.z), v(b.x, b.z)] : [v(a.x, a.z), v(b.x, a.z), v(b.x, b.z)]);

  const toCore = new Map<Mod, Route>();
  toCore.set(shop, link(shop, core, true));
  toCore.set(stock, link(stock, core));
  toCore.set(phone, link(phone, core, true));
  toCore.set(laptop, link(laptop, core));
  toCore.set(dash, link(dash, core, true));
  toCore.set(gears, link(gears, core));
  const gearsToPrinter = link(gears, printer, true);
  // roads in from the edge of the drawing: where customers come from. They
  // stop short of the text column, so no packet ever crosses the words
  const entries = new Map<Mod, Route>([
    [shop, route([v(shop.x, 7), v(shop.x, shop.z)], 0.32)],
    [phone, route([v(phone.x, 5.3), v(phone.x, phone.z)], 0.32)],
    [laptop, route([v(7.5, laptop.z), v(laptop.x, laptop.z)], 0.32)],
  ]);
  // and out: the report goes to the owner
  const exit = route([v(printer.x, printer.z), v(printer.x, -7.5)], 0.32);

  const wireAt = (m: Mod) => m.buildAt + m.buildLen + WIRE_DELAY;
  for (const [m, r] of toCore) r.at = wireAt(m);
  gearsToPrinter.at = Math.max(wireAt(printer), wireAt(gears));

  /* ── packets ─────────────────────────────────────────────────────── */

  const MAX_PACKETS = 48;
  const dotGeo = new THREE.CircleGeometry(0.06, 16).rotateX(-Math.PI / 2);
  const haloGeo = new THREE.CircleGeometry(0.19, 24).rotateX(-Math.PI / 2);
  const dots = new THREE.InstancedMesh(dotGeo, new THREE.MeshBasicMaterial({ color: BLUE }), MAX_PACKETS);
  const halos = new THREE.InstancedMesh(
    haloGeo,
    new THREE.MeshBasicMaterial({ color: BLUE_SOFT, transparent: true, opacity: 0.24, depthWrite: false }),
    MAX_PACKETS,
  );
  dots.count = 0;
  halos.count = 0;
  dots.renderOrder = 2;
  halos.renderOrder = 1;
  scene.add(halos, dots);

  const packets: Packet[] = [];
  const send = (r: Route, rev: boolean, t: number, done: (t: number) => void) => {
    if (packets.length >= MAX_PACKETS) return done(t);
    packets.push({ r, rev, t0: t, done });
  };
  const later: Array<{ at: number; fn: (t: number) => void }> = [];
  const after = (at: number, fn: (t: number) => void) => later.push({ at, fn });

  /* activation: once a wire is drawn, the core's first signal switches the
     module on. The printer is switched on through the gears. */
  for (const [m, r] of toCore) {
    after(r.at + WIRE_DUR, (t) =>
      send(r, true, t, (ta) => {
        m.activate(ta);
        m.receive(ta);
        const entry = entries.get(m);
        if (entry) entry.at = ta + 0.2;
      }),
    );
  }
  after(gearsToPrinter.at + WIRE_DUR + 0.4, (t) =>
    send(gearsToPrinter, false, t, (ta) => {
      printer.activate(ta);
      exit.at = ta + 0.3;
    }),
  );
  core.activate(0);

  /* operation: each order causes the next step */
  const sources = [shop, phone, laptop];
  let orderN = 0;
  let nextOrder = Infinity;
  const order = (t: number) => {
    const src = sources[(orderN + (rand() < 0.3 ? 1 : 0)) % sources.length];
    const n = orderN++;
    const entry = entries.get(src);
    if (!entry) return;
    send(entry, false, t, (t1) => {
      src.receive(t1);
      after(t1 + 0.15, (t2) =>
        send(toCore.get(src) as Route, false, t2, (t3) => {
          core.receive(t3);
          after(t3 + 0.2, (t4) => {
            send(toCore.get(stock) as Route, true, t4, (t5) => stock.receive(t5));
            send(toCore.get(dash) as Route, true, t4, (t5) => dash.receive(t5));
            if (n % 2 === 1)
              send(toCore.get(gears) as Route, true, t4, (t5) => {
                gears.receive(t5);
                send(gearsToPrinter, false, t5, (t6) => {
                  printer.receive(t6);
                  after(t6 + 1.4, (t7) => send(exit, false, t7, () => {}));
                });
              });
          });
        }),
      );
    });
  };

  /* ── camera, pointer, scroll ───────────────────────────────────────── */

  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  const target = new THREE.Vector3(0, 0.45, 0);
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
    // fx/fy: where the core sits on the canvas; span: world units across it
    if (w >= 1200) frame = { fx: 0.765, fy: 0.675, span: 25 };
    else if (w >= 900) frame = { fx: 0.74, fy: 0.69, span: 24 };
    // tablet: the headline is short, so the system stands to its right
    else if (w >= 600) frame = { fx: 0.775, fy: 0.22, span: 21 };
    // phone: a small system in the gap the short first lines leave at the right
    else frame = { fx: 0.87, fy: 0.125, span: 29 };
    const vh = Math.max(frame.span / aspect, 11);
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
  let time = 0;

  const update = (dt: number) => {
    const t = still ? STILL_TIME : time;
    ptr.sx = damp(ptr.sx, ptr.x, 2.2, dt);
    ptr.sy = damp(ptr.sy, ptr.y, 2.2, dt);
    scr.s = damp(scr.s, scr.t, 6, dt);
    const s = easeInOut(scr.s);

    // the grid spreads outward from the core
    const reach = easeOut(t / GRID_DUR) * (gridMaxD + 0.5);
    let n = 0;
    while (n < gridSegs.length && gridSegs[n].d <= reach) n++;
    gridGeo.setDrawRange(0, n * 2);
    gridMat.opacity = 0.2 + 0.12 * s;

    // scheduled steps
    if (!still) {
      for (let i = 0; i < later.length; i++) {
        const l = later[i];
        if (t >= l.at) {
          later.splice(i--, 1);
          l.fn(l.at);
        }
      }
      if (nextOrder === Infinity && sources.every((m) => m.active) && printer.active) nextOrder = t + 0.8;
      while (t >= nextOrder) {
        order(nextOrder);
        nextOrder += ORDER_EVERY * (0.8 + rand() * 0.4);
      }
    }

    // the loose paperwork: falls, lies about, is swept into the plots
    for (const sl of slips) {
      const fall = clamp01((t - sl.at) / 1.1);
      const g = clamp01((t - sl.to.planAt - 0.1) / GATHER_DUR);
      sl.m.visible = fall > 0 && g < 1;
      if (!sl.m.visible) continue;
      const f = easeOut(fall);
      const gx = easeInOut(g);
      sl.m.position.set(
        THREE.MathUtils.lerp(sl.x, sl.to.x, gx),
        0.008 + (1 - f) * 1.6 + Math.sin(gx * Math.PI) * 0.12,
        THREE.MathUtils.lerp(sl.z, sl.to.z, gx),
      );
      const wob = (1 - f) * 0.7;
      sl.m.rotation.set(Math.sin(t * 5 + sl.tilt * 3) * wob, sl.yaw + (1 - f) * sl.tilt * 2 + gx * 1.5, Math.cos(t * 4 + sl.tilt) * wob);
      sl.m.scale.setScalar(Math.max(0.001, 1 - gx));
    }

    for (const m of mods) {
      // the plot is drawn
      const o = clamp01((t - m.planAt) / OUTLINE_DUR);
      m.outline.geometry.setDrawRange(0, Math.floor(o * m.outlineN));
      const b = t - m.buildAt;
      const built = b >= m.buildLen;
      m.outlineMat.opacity = o > 0 ? (built ? 0.4 : 0.85) * (0.75 + 0.25 * s) + s * 0.2 : 0;

      // the construction frame: blue while building, gone once it stands
      const ga = b < 0 ? clamp01((b + 0.3) / 0.3) : built ? 1 - clamp01((b - m.buildLen) / 0.8) : 1;
      m.ghost.visible = ga > 0.01;
      m.ghostMat.opacity = ga * 0.45;
      if (m.ghost.visible) m.ghost.scale.y = b < 0 ? 0.02 + 0.98 * easeOut(clamp01((b + 0.3) / 0.3)) : 1;

      // parts assemble one by one
      if (!m.settled) {
        for (const p of m.parts) {
          const u = clamp01((b - p.at) / PART_DUR);
          p.obj.visible = u > 0;
          if (!p.obj.visible) continue;
          if (p.kind === 'drop') {
            p.obj.position.set(p.pos.x, p.pos.y + (1 - easeOut(u)) * 0.9, p.pos.z);
            p.obj.scale.copy(p.scl).multiplyScalar(Math.max(0.001, Math.min(1, u * 3)));
          } else if (p.kind === 'pop') {
            p.obj.scale.copy(p.scl).multiplyScalar(Math.max(0.001, backOut(u)));
          } else {
            p.obj.scale.set(p.scl.x, Math.max(0.001, p.scl.y * easeOut(u)), p.scl.z);
          }
        }
        if (built) {
          for (const p of m.parts) {
            p.obj.visible = true;
            p.obj.position.copy(p.pos);
            p.obj.scale.copy(p.scl);
          }
          m.settled = true;
        }
      }
      m.root.visible = o > 0;
      // scroll sinks it all back into the drawing
      m.root.scale.y = Math.max(0.02, 1 - 0.95 * s);
      m.tick(dt, t);
    }

    // wires draw in
    for (const r of routes) {
      const d = still ? (r.at < Infinity ? 1 : 0) : clamp01((t - r.at) / (r.opacity < 0.4 ? WIRE_DUR * 2 : WIRE_DUR));
      r.line.geometry.setDrawRange(0, Math.floor(d * r.pts.length));
      r.mat.opacity = d > 0 ? r.opacity * (0.85 + 0.3 * s) : 0;
    }

    // packets ride them; arrival causes the next step
    let k = 0;
    for (let i = 0; i < packets.length; i++) {
      const p = packets[i];
      const d = (t - p.t0) * PACKET_SPEED;
      if (d >= p.r.len) {
        packets.splice(i--, 1);
        p.done(p.t0 + p.r.len / PACKET_SPEED);
        continue;
      }
      pointAt(p.r.pts, p.r.cum, p.rev ? p.r.len - d : d, tmp);
      if (s > 0.6) continue;
      mtx.makeTranslation(tmp.x, 0.03, tmp.z);
      dots.setMatrixAt(k, mtx);
      halos.setMatrixAt(k, mtx);
      k++;
    }
    dots.count = still ? 0 : k;
    halos.count = still ? 0 : k;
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
    // reduced motion: the finished system, wired and switched on, at rest
    for (const m of mods) m.activate(STILL_TIME);
    phone.receive(STILL_TIME - 1); // a short conversation, answered
    for (const r of [...toCore.values(), gearsToPrinter, ...entries.values(), exit]) r.at = 0;
    later.length = 0;
    for (let i = 0; i < 40; i++) update(0.1);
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
      for (const s of slips) {
        geos.add(s.m.geometry);
        mats.add(s.m.material as THREE.Material);
      }
      geoCache.forEach((g) => geos.add(g));
      Object.values(M).forEach((m) => mats.add(m));
      owned.forEach((m) => mats.add(m));
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      stripes.dispose();
      disposeScreens();
      dots.dispose();
      halos.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}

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
 *
 * Each module is built in its own file (./modules) from the shared kit; this
 * file places them, runs the timeline, and draws what joins them.
 */

import * as THREE from 'three';
import { TIER_DPR, type Tier } from './tier';
import { LAYER_NO_AO, createStage, type Tune } from './stage';
import { PAD_H, createKit, createMats, type Build, type ModuleSpec } from './kit';
import { buildLen, createAssembly } from './assemble';
import { mergeStatic } from './merge';
import { createContactShadow, createGhost, createPad, createPlot, disposeBase } from './base';
import { MAX_PULSES, createPort, createWire, type Route } from './wires';
import { disposeScreens, makeScreen } from './screens';
import { MODULES } from './modules';

export type HeroScene = {
  start(): void;
  stop(): void;
  resize(): void;
  pointer(x: number, y: number): void;
  scroll(p: number): void;
  /** dev only: draw calls and triangles of the last frame, all passes */
  stats(): { calls: number; triangles: number };
  /** dev only: the measured band, the cluster extent and the frame chosen for them */
  measure(): {
    band: Band | null;
    ext: ReturnType<typeof clusterExtent>;
    frame: { fx: number; fy: number; span: number; exact: boolean };
    size: { w: number; h: number };
  };
  dispose(): void;
};

type Options = {
  tier: Exclude<Tier, 'none'>;
  still: boolean;
  onReady(): void;
  onLost(): void;
  /** dev preview only: centre the camera on one module, at `zoom` times the hero's framing */
  view?: { focus?: string; zoom?: number; tune?: Tune; merge?: boolean };
};

/* ── timing ────────────────────────────────────────────────────────────── */

const GRID_DUR = 1.8;
const SLIP_AT = 0.3;
const PLAN_AT = 2.5; // first plot is drawn
const PLAN_STEP = 0.8; // next plot
const OUTLINE_DUR = 0.5;
const GATHER_DUR = 0.7;
const BUILD_DELAY = 0.45; // outline → first part
const WIRE_DELAY = 0.25; // after the last part lands
const WIRE_DUR = 0.55;
const PACKET_SPEED = 2.0; // world units / s
const ORDER_EVERY = 2.9;
const STILL_TIME = 60;

const ACCENT = '#2B45D4';
const PORT_GAP = 0.14; // ports sit this far outside a pad's edge
const WIRE_Y = 0.012;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOut = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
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

/* ── types ─────────────────────────────────────────────────────────────── */

type Mod = {
  spec: ModuleSpec;
  root: THREE.Group;
  built: Build;
  assembly: ReturnType<typeof createAssembly>;
  /** seconds from the start of the build until the last part has landed */
  len: number;
  plot: Route;
  ghost: THREE.LineSegments;
  ghostMat: THREE.LineBasicMaterial;
  planAt: number;
  buildAt: number;
  active: boolean;
  /** static meshes merged per material once built (only if the module declares what moves) */
  merged: boolean;
  /** geometries of the meshes the merge took out of the graph */
  retired: THREE.BufferGeometry[];
};

/** A line between two ports, with the pulses that ride it. */
type Wire = {
  r: Route;
  a: Mod | null;
  b: Mod | null;
  /** a port marks the end that meets a module; the far end of a road has none */
  portA: THREE.Mesh | null;
  portB: THREE.Mesh | null;
  /** starts drawing; Infinity until scheduled */
  at: number;
  /** how long it takes to draw */
  dur: number;
  flashA: number;
  flashB: number;
  pulses: Array<{ d: number; dir: number; k: number }>;
  n: number;
};

type Packet = { w: Wire; rev: boolean; t0: number; done(t: number): void };

/* ── framing ───────────────────────────────────────────────────────────── */

// the camera's ground axes on screen: right = (x - z)·R, up = y·UY − (x + z)·UD
const ISO_R = Math.SQRT1_2;
const ISO_UY = Math.sqrt(2 / 3);
const ISO_UD = 1 / Math.sqrt(6);
const TAN30 = Math.tan(Math.PI / 6); // the diamond's upper edges on screen
const PAD_MARGIN = 0.12; // the plot line sits this far outside a pad

type Band = {
  /** free area, CSS px from the canvas' top-left: right of the lead, above the buttons */
  x0: number;
  x1: number;
  /** the strict top, below the headline; right of `xUpper` the room rises to `yTop` */
  y0: number;
  yTop: number;
  xUpper: number;
  /** the buttons start here */
  y1: number;
};

/** Tight glyph box of an element (its block box is the whole line). */
function tight(el: Element): DOMRect {
  const range = document.createRange();
  range.selectNodeContents(el);
  const r = range.getBoundingClientRect();
  return r.width > 0 && r.height > 0 ? r : el.getBoundingClientRect();
}

/**
 * The room the system may use, measured from the text itself: beside the
 * lead and between the headline and the buttons. The headline's last line is
 * short, so to the right of its last word the room reaches up to the line
 * above. `null` when the hero is stacked (tablet, phone): fixed frames there.
 */
function freeBand(host: HTMLElement): Band | null {
  const hero = host.closest('.h-hero');
  const title = hero?.querySelector('.h-hero__title');
  const lead = hero?.querySelector('.h-hero__lead');
  const actions = hero?.querySelector('.h-hero__actions');
  if (!title || !lead || !actions) return null;
  const c = host.getBoundingClientRect();
  const l = lead.getBoundingClientRect();
  const a = actions.getBoundingClientRect();
  if (l.right > a.left) return null; // the lead sits above the buttons, not beside them

  const lines = title.querySelectorAll('.h-hero__line');
  let titleBottom = tight(title).bottom;
  let upperBottom = titleBottom;
  let needEnd = title.getBoundingClientRect().right;
  lines.forEach((ln, i) => {
    const r = tight(ln);
    titleBottom = Math.max(titleBottom, r.bottom);
    if (i === lines.length - 2) upperBottom = r.bottom;
    if (i === lines.length - 1) needEnd = r.right;
  });
  if (lines.length < 2) upperBottom = titleBottom;

  const band: Band = {
    x0: l.right + 28 - c.left,
    x1: a.right - c.left,
    y0: titleBottom + 12 - c.top,
    yTop: upperBottom + 12 - c.top,
    xUpper: needEnd + 18 - c.left,
    y1: a.top - 8 - c.top,
  };
  return band.x1 - band.x0 > 80 && band.y1 - band.y0 > 60 ? band : null;
}

/**
 * The cluster on screen, relative to the camera target: the diamond its real
 * static geometry fills, and the topmost corner (the apex), in world units.
 * Measured from each mesh's own box, because a module is much narrower at the
 * top than its pad and a pad-corner box would overstate the height. Objects
 * the module animates are skipped: a pulse ring at full size is not framing.
 */
function clusterExtent(mods: Mod[], targetY: number) {
  let sx0 = Infinity, sx1 = -Infinity, sy0 = Infinity, sy1 = -Infinity, apex = 0;
  const p = new THREE.Vector3();
  for (const m of mods) {
    const skip = new Set(m.built.dynamic ?? []);
    const sink = m.root.scale.y;
    m.root.scale.y = 1; // measure the standing system, not the scrolled-away one
    m.root.updateMatrixWorld(true);
    const visit = (o: THREE.Object3D) => {
      if (skip.has(o) || o.userData.frameIgnore) return;
      const mesh = o as THREE.Mesh;
      const g = mesh.isMesh ? mesh.geometry : undefined;
      if (mesh.isMesh && g && mesh.visible) {
        if (!g.boundingBox) g.computeBoundingBox();
        const q = g.boundingBox;
        if (q) {
          for (const x of [q.min.x, q.max.x])
            for (const y of [q.min.y, q.max.y])
              for (const z of [q.min.z, q.max.z]) {
                p.set(x, y, z).applyMatrix4(mesh.matrixWorld);
                const sx = (p.x - p.z) * ISO_R;
                const sy = p.y * ISO_UY - (p.x + p.z) * ISO_UD;
                sx0 = Math.min(sx0, sx);
                sx1 = Math.max(sx1, sx);
                sy0 = Math.min(sy0, sy);
                if (sy > sy1) {
                  sy1 = sy;
                  apex = sx;
                }
              }
        }
      }
      for (const c of o.children) visit(c);
    };
    visit(m.root);
    m.root.scale.y = sink;
    m.root.updateMatrixWorld(true);
  }
  const down = ISO_UY * targetY;
  return { sx0, sx1, sy0: sy0 - down, sy1: sy1 - down, apex };
}

/**
 * Fit the diamond into the band: as large as it goes. The apex (the core's
 * top, above the cluster's centre) may rise into the room above the last
 * line, as long as its upper-left edge clears the last word.
 */
function fitFrame(b: Band, e: ReturnType<typeof clusterExtent>, w: number, h: number) {
  const sxSpan = e.sx1 - e.sx0;
  const sySpan = e.sy1 - e.sy0;
  // how large the width, the upper-right room and the clearance of the last word allow
  const byWidth = (b.x1 - b.x0) / sxSpan;
  const byHeight = (b.y1 - b.yTop) / sySpan;
  const byWord = (b.x1 - b.xUpper + (b.y1 - b.y0) / TAN30) / (sySpan / TAN30 - e.apex + e.sx1);
  let scale = Math.min(byWidth, byHeight, byWord) * 0.98;
  const place = (s: number) => {
    const ty = b.y1 + e.sy0 * s; // bottom rests on the buttons' line
    const lo = Math.max(b.x0 - e.sx0 * s, b.xUpper - e.apex * s, b.xUpper - e.apex * s + (b.y0 - ty + e.sy1 * s) / TAN30);
    const hi = b.x1 - e.sx1 * s;
    return { ty, lo, hi };
  };
  let p = place(scale);
  if (p.lo > p.hi) {
    // the apex cannot use the upper room here: fall back to the strict band
    scale = Math.min(byWidth, (b.y1 - b.y0) / sySpan) * 0.98;
    p = place(scale);
  }
  const tx = p.lo <= p.hi ? (p.lo + p.hi) / 2 : (b.x0 + b.x1) / 2;
  return { fx: tx / w, fy: p.ty / h, span: w / scale };
}

/* ── the blueprint grid: a shader, so its lines stay crisp at any size ─── */

const GRID_VERT = /* glsl */ `
  varying vec2 vPos;
  void main() {
    vPos = position.xz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const GRID_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uReach;
  uniform float uHalf;
  uniform vec2 uSeed;
  varying vec2 vPos;

  // coverage of the nearest grid line, half a pixel wide at most
  float line(vec2 p, float halfPx) {
    vec2 fw = max(fwidth(p), vec2(1e-5));
    vec2 d = abs(fract(p - 0.5) - 0.5) / fw;
    return clamp(halfPx + 0.5 - min(d.x, d.y), 0.0, 1.0);
  }

  void main() {
    float minor = line(vPos, uHalf * 0.75);
    float major = line(vPos / 4.0, uHalf);
    float r = length(vPos - uSeed);
    float fade = 1.0 - smoothstep(3.5, 12.5, r);
    float drawn = 1.0 - smoothstep(uReach - 0.8, uReach, r);
    float a = min(minor * 0.55 + major, 1.0) * fade * drawn * uOpacity;
    if (a < 0.003) discard;
    gl_FragColor = vec4(uColor, a);
    #include <colorspace_fragment>
  }
`;

/* ── the scene ─────────────────────────────────────────────────────────── */

export function createHeroScene(host: HTMLElement, opts: Options): HeroScene {
  const { tier, still } = opts;
  const rand = rng(20261215);

  /* light, shadows, occlusion and output live in ./stage */
  const stage = createStage(host, tier, opts.view?.tune);
  const renderer = stage.renderer;
  const scene = stage.scene;
  const sun = stage.sun;
  const canvas = renderer.domElement;
  renderer.info.autoReset = false; // counted per frame in render(), across every pass
  const kit = createKit(tier, createMats(tier));

  /* ── the grid ─────────────────────────────────────────────────────── */

  const GRID_R = 13;
  const gridMat = new THREE.ShaderMaterial({
    vertexShader: GRID_VERT,
    fragmentShader: GRID_FRAG,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    uniforms: {
      uColor: { value: new THREE.Color(ACCENT) },
      uOpacity: { value: 0.2 },
      uReach: { value: 0 },
      uHalf: { value: 0.5 },
      uSeed: { value: new THREE.Vector2(0.2, 0.1) },
    },
  });
  const grid = new THREE.Mesh(new THREE.PlaneGeometry(GRID_R * 2, GRID_R * 2).rotateX(-Math.PI / 2), gridMat);
  grid.position.y = 0.002;
  grid.layers.set(LAYER_NO_AO);
  grid.renderOrder = -1;
  scene.add(grid);

  /* ── modules ──────────────────────────────────────────────────────── */

  const mods: Mod[] = MODULES.map((spec) => {
    const root = new THREE.Group();
    root.position.set(spec.x, 0, spec.z);
    scene.add(root);

    const plot = createPlot(spec.padW, spec.padD);
    root.add(plot.mesh);
    root.add(createContactShadow(spec.padW, spec.padD));
    const pad = createPad(kit, spec.padW, spec.padD);
    root.add(pad);

    const built = spec.build(kit);
    built.root.position.y = PAD_H;
    root.add(built.root);
    // see-through meshes (glass, glows) take no part in the occlusion pass
    built.root.traverse((o) => {
      const mat = (o as THREE.Mesh).material as THREE.Material | undefined;
      if (mat && !Array.isArray(mat) && mat.transparent) o.layers.set(LAYER_NO_AO);
    });

    const parts = [{ obj: pad, at: 0, kind: 'grow' as const }, ...built.parts];
    const { mesh: ghost, mat: ghostMat } = createGhost(spec.padW, spec.h, spec.padD);
    root.add(ghost);

    return {
      spec,
      root,
      built,
      assembly: createAssembly(parts),
      len: buildLen(parts),
      plot,
      ghost,
      ghostMat,
      planAt: 0,
      buildAt: 0,
      active: false,
      merged: false,
      retired: [],
    };
  });
  const byKey = new Map(mods.map((m) => [m.spec.key, m]));
  const mod = (key: string) => byKey.get(key) as Mod;
  const core = mod('core');
  const shop = mod('shop');
  const stock = mod('stock');
  const phone = mod('phone');
  const laptop = mod('laptop');
  const dash = mod('dash');
  const gears = mod('gears');
  const printer = mod('printer');

  const activate = (m: Mod, t: number) => {
    m.active = true;
    m.built.activate?.(t);
  };
  const receive = (m: Mod, t: number) => m.built.receive?.(t);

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
      const x = to.spec.x + Math.cos(a) * r;
      const z = to.spec.z + Math.sin(a) * r;
      const note = rand() < 0.4;
      const m = new THREE.Mesh(note ? noteGeo : paperGeo, note ? noteMat : paperMat);
      m.castShadow = true;
      m.visible = false;
      scene.add(m);
      slips.push({ m, to, x, z, yaw: rand() * Math.PI * 2, at: SLIP_AT + rand() * 1.6, tilt: rand() * 2 - 1 });
    }
  }

  /* ── the plan: when each module is drawn, built and wired ─────────── */

  mods.forEach((m, k) => {
    m.planAt = PLAN_AT + k * PLAN_STEP;
    m.buildAt = m.planAt + BUILD_DELAY;
  });

  /* ── wires: along the drawing between ports, and roads in from outside ── */

  const wires: Wire[] = [];
  const wireGroup = new THREE.Group();
  scene.add(wireGroup);
  const v = (x: number, z: number) => new THREE.Vector3(x, WIRE_Y, z);

  /** Where a line leaves a pad: just outside its edge, on the way to `toward`. */
  const portOf = (m: Mod, toward: THREE.Vector3) => {
    const dx = toward.x - m.spec.x;
    const dz = toward.z - m.spec.z;
    const alongX = Math.abs(dx) > Math.abs(dz);
    const half = (alongX ? m.spec.padW : m.spec.padD) / 2 + PORT_GAP;
    const reach = alongX ? Math.abs(dx) : Math.abs(dz);
    const k = reach > 1e-6 ? Math.min(1, half / reach) : 0;
    return v(m.spec.x + dx * k, m.spec.z + dz * k);
  };

  const wire = (raw: THREE.Vector3[], a: Mod | null, b: Mod | null, opacity: number, dur = WIRE_DUR): Wire => {
    const r = createWire(raw, { width: 0.03, opacity });
    r.mesh.layers.set(LAYER_NO_AO);
    wireGroup.add(r.mesh);
    const port = (p: THREE.Vector3, m: Mod | null) => {
      if (!m) return null;
      const mesh = createPort(ACCENT);
      mesh.position.set(p.x, WIRE_Y + 0.002, p.z);
      wireGroup.add(mesh);
      return mesh;
    };
    const w: Wire = {
      r,
      a,
      b,
      portA: port(raw[0], a),
      portB: port(raw[raw.length - 1], b),
      at: Infinity,
      dur,
      flashA: 0,
      flashB: 0,
      pulses: Array.from({ length: MAX_PULSES }, () => ({ d: 0, dir: 1, k: 0 })),
      n: 0,
    };
    wires.push(w);
    return w;
  };

  /** An L along the grid from one module to another (x first, or z first). */
  const link = (a: Mod, b: Mod, zFirst = false, opacity = 0.5) => {
    const corner = zFirst ? v(a.spec.x, b.spec.z) : v(b.spec.x, a.spec.z);
    return wire([portOf(a, corner), corner, portOf(b, corner)], a, b, opacity);
  };

  const toCore = new Map<Mod, Wire>();
  toCore.set(shop, link(shop, core, true));
  toCore.set(stock, link(stock, core));
  toCore.set(phone, link(phone, core, true));
  toCore.set(laptop, link(laptop, core));
  toCore.set(dash, link(dash, core, true));
  toCore.set(gears, link(gears, core));
  const gearsToPrinter = link(gears, printer, true);
  // roads in from the edge of the drawing: where customers come from. They
  // stop short of the text column, so no pulse ever crosses the words
  const entries = new Map<Mod, Wire>([
    [shop, wire([v(shop.spec.x, 7), portOf(shop, v(shop.spec.x, 7))], null, shop, 0.32, WIRE_DUR * 2)],
    [phone, wire([v(phone.spec.x, 5.3), portOf(phone, v(phone.spec.x, 5.3))], null, phone, 0.32, WIRE_DUR * 2)],
    [laptop, wire([v(7.5, laptop.spec.z), portOf(laptop, v(7.5, laptop.spec.z))], null, laptop, 0.32, WIRE_DUR * 2)],
  ]);
  // and out: the report goes to the owner
  const exit = wire([portOf(printer, v(printer.spec.x, -7.5)), v(printer.spec.x, -7.5)], printer, null, 0.32, WIRE_DUR * 2);

  const wireAt = (m: Mod) => m.buildAt + m.len + WIRE_DELAY;
  for (const [m, w] of toCore) w.at = wireAt(m);
  gearsToPrinter.at = Math.max(wireAt(printer), wireAt(gears));

  /* ── packets ─────────────────────────────────────────────────────── */

  const packets: Packet[] = [];
  const send = (w: Wire, rev: boolean, t: number, done: (t: number) => void) => {
    packets.push({ w, rev, t0: t, done });
  };
  const later: Array<{ at: number; fn: (t: number) => void }> = [];
  const after = (at: number, fn: (t: number) => void) => later.push({ at, fn });

  /* activation: once a wire is drawn, the core's first signal switches the
     module on. The printer is switched on through the gears. */
  for (const [m, w] of toCore) {
    after(w.at + w.dur, (t) =>
      send(w, true, t, (ta) => {
        activate(m, ta);
        receive(m, ta);
        const entry = entries.get(m);
        if (entry) entry.at = ta + 0.2;
      }),
    );
  }
  after(gearsToPrinter.at + gearsToPrinter.dur + 0.4, (t) =>
    send(gearsToPrinter, false, t, (ta) => {
      activate(printer, ta);
      exit.at = ta + 0.3;
    }),
  );
  activate(core, 0);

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
      receive(src, t1);
      after(t1 + 0.15, (t2) =>
        send(toCore.get(src) as Wire, false, t2, (t3) => {
          receive(core, t3);
          after(t3 + 0.2, (t4) => {
            send(toCore.get(stock) as Wire, true, t4, (t5) => receive(stock, t5));
            send(toCore.get(dash) as Wire, true, t4, (t5) => receive(dash, t5));
            if (n % 2 === 1)
              send(toCore.get(gears) as Wire, true, t4, (t5) => {
                receive(gears, t5);
                send(gearsToPrinter, false, t5, (t6) => {
                  receive(printer, t6);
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
  camera.layers.enable(LAYER_NO_AO); // lines, glass and glows: drawn, but left out of occlusion
  const focusMod = opts.view?.focus ? byKey.get(opts.view.focus) : undefined;
  const target = new THREE.Vector3(focusMod?.spec.x ?? 0, 0.45, focusMod?.spec.z ?? 0);
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  const scr = { t: 0, s: 0 };
  let frame = { fx: 0.66, fy: 0.6, span: 1, exact: false };

  const deviceDpr = Math.min(window.devicePixelRatio || 1, 2);
  const dprRange = TIER_DPR[tier];
  let dpr = Math.min(deviceDpr, dprRange.max);
  let ceiling = Infinity;

  const applySize = () => {
    const w = Math.max(1, host.clientWidth);
    const h = Math.max(1, host.clientHeight);
    stage.resize(w, h, dpr);
    gridMat.uniforms.uHalf.value = 0.5 * dpr;
    const aspect = w / h;
    // fx/fy: where the core sits on the canvas; span: world units across it
    if (opts.view?.zoom) frame = { fx: 0.5, fy: 0.5, span: 25 / opts.view.zoom, exact: true };
    else {
      // desktop: fit the system into the free band between the headline and the buttons
      const band = w >= 900 ? freeBand(host) : null;
      if (band) frame = { ...fitFrame(band, clusterExtent(mods, target.y), w, h), exact: true };
      else if (w >= 900) frame = { fx: 0.756, fy: 0.704, span: 24, exact: false };
      // tablet: the headline is short, so the system stands to its right
      else if (w >= 600) frame = { fx: 0.775, fy: 0.22, span: 21, exact: false };
      // phone: a small system in the gap the short first lines leave at the right
      else frame = { fx: 0.87, fy: 0.125, span: 29, exact: false };
    }
    const vh = frame.exact ? frame.span / aspect : Math.max(frame.span / aspect, 11);
    const vw = vh * aspect;
    camera.left = -vw * frame.fx;
    camera.right = vw * (1 - frame.fx);
    camera.top = vh * frame.fy;
    camera.bottom = -vh * (1 - frame.fy);
    camera.updateProjectionMatrix();
    canvas.dataset.frame = `${frame.fx.toFixed(3)},${frame.fy.toFixed(3)},${frame.span.toFixed(2)}`;
  };

  /* ── per frame ─────────────────────────────────────────────────────── */

  let time = 0;

  const update = (dt: number) => {
    const t = still ? STILL_TIME : time;
    ptr.sx = damp(ptr.sx, ptr.x, 2.2, dt);
    ptr.sy = damp(ptr.sy, ptr.y, 2.2, dt);
    scr.s = damp(scr.s, scr.t, 6, dt);
    const s = easeInOut(scr.s);

    // the grid spreads outward from the core
    gridMat.uniforms.uReach.value = easeOut(t / GRID_DUR) * (GRID_R + 1);
    gridMat.uniforms.uOpacity.value = 0.15 + 0.1 * s;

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
        THREE.MathUtils.lerp(sl.x, sl.to.spec.x, gx),
        0.008 + (1 - f) * 1.6 + Math.sin(gx * Math.PI) * 0.12,
        THREE.MathUtils.lerp(sl.z, sl.to.spec.z, gx),
      );
      const wob = (1 - f) * 0.7;
      sl.m.rotation.set(Math.sin(t * 5 + sl.tilt * 3) * wob, sl.yaw + (1 - f) * sl.tilt * 2 + gx * 1.5, Math.cos(t * 4 + sl.tilt) * wob);
      sl.m.scale.setScalar(Math.max(0.001, 1 - gx));
    }

    for (const m of mods) {
      // the plot is drawn
      const o = clamp01((t - m.planAt) / OUTLINE_DUR);
      m.plot.progress = o * m.plot.len;
      const b = t - m.buildAt;
      const built = b >= m.len;
      m.plot.mat.uniforms.uProgress.value = m.plot.progress;
      m.plot.mat.uniforms.uOpacity.value = o > 0 ? (built ? 0.4 : 0.85) * (0.75 + 0.25 * s) + s * 0.2 : 0;

      // the construction frame: blue while building, gone once it stands
      const ga = b < 0 ? clamp01((b + 0.3) / 0.3) : built ? 1 - clamp01((b - m.len) / 0.8) : 1;
      m.ghost.visible = ga > 0.01;
      m.ghostMat.opacity = ga * 0.45;
      if (m.ghost.visible) m.ghost.scale.y = b < 0 ? 0.02 + 0.98 * easeOut(clamp01((b + 0.3) / 0.3)) : 1;

      // parts assemble one by one
      m.assembly.update(b);
      // built: whatever no longer moves is merged per material (see ./merge)
      if (!m.merged && m.assembly.settled && m.built.dynamic && opts.view?.merge !== false) {
        m.merged = true;
        m.retired = mergeStatic(m.built.root, m.built.dynamic);
      }
      m.root.visible = o > 0;
      // scroll sinks it all back into the drawing
      m.root.scale.y = Math.max(0.02, 1 - 0.95 * s);
      m.built.tick?.(dt, t, { active: m.active, settled: m.assembly.settled });
    }

    // wires draw in; their ports appear with them
    for (const w of wires) {
      const d = still ? (w.at < Infinity ? 1 : 0) : clamp01((t - w.at) / w.dur);
      w.r.progress = d * w.r.len;
      w.r.mat.uniforms.uProgress.value = w.r.progress;
      w.r.mat.uniforms.uOpacity.value = d > 0 ? w.r.opacity * (0.85 + 0.3 * s) : 0;
      w.flashA = Math.max(0, w.flashA - dt * 1.6);
      w.flashB = Math.max(0, w.flashB - dt * 1.6);
      const shown = d >= 1 ? 0.75 * (1 - s) : 0;
      for (const [mesh, flash] of [
        [w.portA, w.flashA],
        [w.portB, w.flashB],
      ] as const) {
        if (!mesh) continue;
        (mesh.material as THREE.MeshBasicMaterial).opacity = Math.min(1, shown + flash);
        mesh.scale.setScalar(1 + flash * 0.6);
      }
      w.n = 0;
    }

    // pulses ride the wires; arrival causes the next step
    for (let i = 0; i < packets.length; i++) {
      const p = packets[i];
      const w = p.w;
      const d = (t - p.t0) * PACKET_SPEED;
      if (d >= w.r.len) {
        packets.splice(i--, 1);
        const ta = p.t0 + w.r.len / PACKET_SPEED;
        if (p.rev) w.flashA = 1;
        else w.flashB = 1;
        p.done(ta);
        continue;
      }
      if (w.n >= MAX_PULSES || s > 0.6) continue;
      const slot = w.pulses[w.n++];
      slot.d = p.rev ? w.r.len - d : d;
      slot.dir = p.rev ? -1 : 1;
      slot.k = smooth(0, 0.3, d) * smooth(0, 0.3, w.r.len - d) * (1 - s);
    }
    for (const w of wires) w.r.setPulses(w.pulses, w.n);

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
    renderer.info.reset();
    stage.render(camera);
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
    for (const m of mods) activate(m, STILL_TIME);
    receive(phone, STILL_TIME - 1); // a short conversation, answered
    for (const w of wires) w.at = 0;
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
    stats() {
      return { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles };
    },
    measure() {
      return {
        band: freeBand(host),
        ext: clusterExtent(mods, target.y),
        frame,
        size: { w: Math.max(1, host.clientWidth), h: Math.max(1, host.clientHeight) },
      };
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
      kit.geometries.forEach((g) => geos.add(g));
      for (const m of mods) m.retired.forEach((g) => geos.add(g));
      geos.forEach((g) => g.dispose());
      // textures a module made for itself (screens are disposed with the cache below)
      const textures = new Set<THREE.Texture>();
      for (const m of mats) {
        for (const key of ['map', 'emissiveMap'] as const) {
          const t = (m as THREE.MeshStandardMaterial)[key];
          if (t) textures.add(t);
        }
      }
      textures.forEach((t) => t.dispose());
      mats.forEach((m) => m.dispose());
      disposeScreens();
      disposeBase();
      stage.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}

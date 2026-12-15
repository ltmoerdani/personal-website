import * as THREE from 'three';
import { FACE, type Kit, type ModuleSpec, type Part, type PartKind } from '../kit';
import { C, fillRound, makeCanvasTexture } from '../screens';

/* stock: the shelves. Cartons leave when an order goes out, then come back.
   A pallet rack built like a piece of equipment: perforated uprights, shelf
   beams with a lip, cross-bracing, a floor zone marked on the pad, and
   cartons with tape, a label and a barcode. It is turned square to the
   camera, so the shelves run left to right and the front beam reads. */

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

/** A carton label: a title bar, two lines and a barcode. Drawn once. */
let labelTex: THREE.CanvasTexture | null = null;
function cartonLabel(): THREE.CanvasTexture {
  if (labelTex) return labelTex;
  labelTex = makeCanvasTexture('stock-carton-label', 96, 72, (ctx, w, h) => {
    ctx.fillStyle = C.white;
    ctx.fillRect(0, 0, w, h);
    fillRound(ctx, w * 0.1, h * 0.11, w * 0.52, h * 0.14, h * 0.07, C.ink);
    fillRound(ctx, w * 0.1, h * 0.34, w * 0.7, h * 0.07, h * 0.035, C.pencil);
    fillRound(ctx, w * 0.1, h * 0.47, w * 0.44, h * 0.07, h * 0.035, C.pencil);
    // the barcode: bars of a few weights, which is what reads at this size
    let x = w * 0.1;
    ctx.fillStyle = C.ink;
    const bars = [2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1];
    for (const bw of bars) {
      ctx.fillRect(x, h * 0.65, bw * 1.3, h * 0.23);
      x += bw * 1.3 + 1.7;
    }
  });
  return labelTex;
}

const labelMat = () => new THREE.MeshStandardMaterial({ map: cartonLabel(), roughness: 0.9 });

/** One carton: a kraft box, a tape strip over the lid, a label on the front. */
function carton(k: Kit, w: number, h: number, d: number, label: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const box = k.box(w, h, d, k.mats.kraft, 0.01);
  g.add(box);
  g.add(k.detail(k.at(k.box(w * 0.24, 0.005, d * 0.96, k.mats.tape, 0.002), 0, h - 0.002, 0)));
  g.add(k.detail(k.at(k.plane(w * 0.56, h * 0.42, label), 0, h * 0.56, d / 2 + 0.002)));
  return g;
}

const spec: ModuleSpec = {
  key: 'stock',
  x: -2.8,
  z: 1.5,
  padW: 1.6,
  padD: 1.15,
  h: 1.3,
  build(k) {
    const root = new THREE.Group();
    const parts: Part[] = [];
    const rand = rng(0x51c0);
    const label = labelMat();

    /* the rack: its front (+z) turned square to the camera, seen from its
       right side. Turned a little further than FACE so the deck depth reads. */
    const rack = new THREE.Group();
    rack.rotation.y = FACE - 0.14;
    root.add(rack);

    /** register a piece into the rack */
    const add = <T extends THREE.Object3D>(o: T, at: number, kind: PartKind, detail = false): T => {
      if (detail && o instanceof THREE.Mesh) k.detail(o);
      rack.add(o);
      parts.push({ obj: o, at, kind });
      return o;
    };
    /** register a piece into the module, not the rack (zone markings) */
    const addRoot = <T extends THREE.Object3D>(o: T, at: number, kind: PartKind): T => {
      root.add(o);
      parts.push({ obj: o, at, kind });
      return o;
    };

    /* rack dimensions, in rack-local x (width), y (up), z (depth) */
    const W = 1.14;
    const D = 0.5;
    const H = 1.14;
    const POST = 0.07;
    const PX = W / 2 - POST / 2; // post centre, x
    const PZ = D / 2 - POST / 2; // post centre, z
    const LEVELS = [0.1, 0.47, 0.84]; // underside of each deck
    const DECK_T = 0.035;

    /* ── the floor zone marked on the pad ───────────────────────────── */

    const zoneMat = new THREE.MeshStandardMaterial({ color: '#F1F4FD', roughness: 0.93 });
    const zone = new THREE.Mesh(k.plateGeo(W + 0.3, D + 0.34, 0.0025, 0.05, 0.001), zoneMat);
    zone.position.set(0, 0.001, 0.06);
    zone.receiveShadow = true;
    addRoot(zone, 0.05, 'pop');
    // a thin pale rail across the zone's front edge, a painted line
    const stripe = new THREE.Mesh(
      k.boxGeo(W + 0.2, 0.003, 0.022, 0.001),
      new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.85 }),
    );
    k.at(stripe, 0, 0.0015, 0.06 + D / 2 + 0.13);
    stripe.receiveShadow = true;
    addRoot(stripe, 0.07, 'pop');

    /* ── the uprights: perforated posts on metal feet ───────────────── */

    for (const sx of [-PX, PX]) {
      for (const sz of [-PZ, PZ]) {
        const foot = k.at(k.box(0.13, 0.016, 0.13, k.mats.metal, 0.005), sx, 0, sz);
        add(foot, 0.12, 'pop', true);
        const post = k.at(k.box(POST, H, POST, k.mats.white, 0.016), sx, 0.016, sz);
        add(post, 0.16, 'grow');

        // perforations: a row of slots down the face that shows
        if (sz > 0 && Math.abs(sx) < W / 2) {
          for (let i = 0; i < 6; i++)
            add(
              k.at(k.box(0.024, 0.016, 0.005, k.mats.recess, 0.004), sx, 0.2 + i * 0.16, PZ + POST / 2),
              0.85 + i * 0.03,
              'pop',
              true,
            );
        }
      }
    }

    /* ── the decks: a plate with a beam in front and a rail behind ───── */

    LEVELS.forEach((y, i) => {
      const deck = k.at(k.box(W - POST * 2 + 0.02, DECK_T, D, k.mats.white, 0.012), 0, y, 0);
      add(deck, 0.34 + i * 0.1, 'drop');

      // the front beam: a box section with a metal lip along its top
      add(k.at(k.box(W - 0.02, 0.062, 0.028, k.mats.pale, 0.01), 0, y - 0.006, D / 2 - 0.006), 0.42 + i * 0.1, 'pop');
      add(k.at(k.box(W - 0.06, 0.009, 0.011, k.mats.metal, 0.003), 0, y + 0.052, D / 2 + 0.002), 0.55 + i * 0.1, 'pop', true);
      // the beam's end plates, where it bolts to the uprights
      for (const ex of [-1, 1])
        add(k.at(k.box(0.03, 0.075, 0.05, k.mats.grey, 0.006), ex * (W / 2 - 0.028), y + 0.006, D / 2 - 0.022), 0.5 + i * 0.1, 'pop', true);
      // the back rail
      add(k.at(k.box(W - 0.04, 0.05, 0.02, k.mats.grey, 0.008), 0, y, -D / 2 + 0.012), 0.46 + i * 0.1, 'pop', true);
      // shelf ties: two short straps across the deck face, a small rhythm
      for (const tx of [-0.28, 0.28])
        add(k.at(k.box(0.022, 0.012, 0.012, k.mats.recess, 0.003), tx, y + 0.038, D / 2 - 0.012), 0.58 + i * 0.1, 'pop', true);
    });

    // the accent: a blue index plate on the middle beam's face, the shelf's ID
    add(k.at(k.box(0.34, 0.05, 0.012, k.mats.blue, 0.008), -0.21, LEVELS[1] + 0.004, D / 2 + 0.016), 0.66, 'pop', true);
    add(k.at(k.box(0.11, 0.013, 0.006, k.mats.white, 0.004), -0.32, LEVELS[1] + 0.023, D / 2 + 0.024), 0.7, 'pop', true);
    add(k.at(k.box(0.055, 0.013, 0.006, k.mats.white, 0.004), -0.13, LEVELS[1] + 0.023, D / 2 + 0.024), 0.72, 'pop', true);

    /* ── the cross-bracing on the back ──────────────────────────────── */

    // two diagonals between the uprights, kept inside the frame and behind
    // the back rails, so they only read in the gaps between the shelves
    for (const dir of [-1, 1]) {
      const brace = k.at(k.box(0.016, 0.86, 0.01, k.mats.grey, 0.004), 0, 0.13, -D / 2 + 0.012);
      brace.rotation.z = dir * 0.6;
      add(brace, 0.6, 'pop', true);
    }

    /* ── the cartons, stacked on the decks ──────────────────────────── */

    type Ctn = { g: THREE.Group; base: THREE.Vector3; out: number; back: number; deck: number };
    const cartons: Ctn[] = [];

    // per shelf: x centre, width, height (cartons stay inside the uprights)
    const plan: Array<Array<[number, number, number]>> = [
      [
        [-0.3, 0.27, 0.22],
        [0.0, 0.27, 0.22],
        [0.3, 0.27, 0.22],
      ],
      [
        [-0.27, 0.29, 0.21],
        [0.06, 0.22, 0.17],
        [0.315, 0.18, 0.15],
      ],
      [
        [-0.3, 0.26, 0.19],
        [0.01, 0.26, 0.19],
      ],
    ];

    plan.forEach((row, level) => {
      const top = LEVELS[level] + DECK_T;
      row.forEach(([cx, cw, ch], j) => {
        const c = carton(k, cw, ch, 0.32, label);
        c.position.set(cx, top, 0.02);
        rack.add(c);
        parts.push({ obj: c, at: 0.72 + level * 0.12 + j * 0.06, kind: 'drop' });
        cartons.push({ g: c, base: c.position.clone(), out: -1, back: -1, deck: level });
      });
    });

    /* ── a hand scanner, clipped to the front of a right upright ────── */

    const scan = new THREE.Group();
    // the post's front face is at z = PZ + POST/2; the cradle sits just proud
    scan.position.set(PX, 0.5, PZ + POST / 2 + 0.012);
    scan.add(k.at(k.box(0.05, 0.11, 0.02, k.mats.metal, 0.008), 0, -0.045, 0.01));
    scan.add(k.at(k.box(0.07, 0.085, 0.055, k.mats.ink, 0.016), 0, 0, 0.045));
    scan.add(k.at(k.box(0.05, 0.05, 0.05, k.mats.ink, 0.012), 0, -0.05, 0.045));
    scan.add(k.at(k.box(0.06, 0.022, 0.005, k.mats.blue, 0.008), 0, 0.03, 0.076));
    const scanMat = k.mats.glow.clone();
    scanMat.emissiveIntensity = 0;
    scan.add(k.at(k.slab(0.034, 0.016, 0.006, scanMat, 0.007, 0.002), 0, 0.002, 0.075));
    scan.traverse((o) => {
      if (o instanceof THREE.Mesh) k.detail(o);
    });
    add(scan, 0.9, 'pop');

    /* ── a small pallet on the floor, beside the rack ───────────────── */

    const pallet = new THREE.Group();
    pallet.position.set(-0.14, 0, D / 2 + 0.12);
    for (let i = 0; i < 3; i++) pallet.add(k.detail(k.at(k.box(0.34, 0.018, 0.04, k.mats.kraft, 0.004), 0, 0, -0.11 + i * 0.11)));
    for (let i = 0; i < 4; i++) pallet.add(k.detail(k.at(k.box(0.075, 0.012, 0.3, k.mats.kraft, 0.003), -0.12 + i * 0.08, 0.018, 0)));
    for (let i = 0; i < 3; i++) pallet.add(k.detail(k.at(k.box(0.34, 0.012, 0.04, k.mats.tape, 0.003), 0, 0.03, -0.11 + i * 0.11)));
    pallet.traverse((o) => {
      if (o instanceof THREE.Mesh) k.detail(o);
    });
    add(pallet, 1.0, 'drop');

    /* ── activity: an order leaves the shelf, then is restocked ─────── */

    let on = false;
    let flash = 0;

    return {
      root,
      parts,
      dynamic: cartons.map((c) => c.g), // a carton slides out and comes back
      activate() {
        on = true;
      },
      receive(t) {
        flash = 1;
        // pick a carton from the middle shelf that is still there
        const here = cartons.filter((c) => c.out < 0 && c.deck === 1);
        const pick = here.length ? here : cartons.filter((c) => c.out < 0);
        if (!pick.length) return;
        const c = pick[Math.floor(rand() * pick.length)];
        c.out = t;
        c.back = t + 1.6;
      },
      tick(dt, t, s) {
        flash = Math.max(0, flash - dt * 1.6);
        scanMat.emissiveIntensity = on ? 0.55 + 0.35 * Math.sin(t * 1.8) + flash * 1.6 : 0;
        zoneMat.color.set(flash > 0.02 ? '#E2E8FE' : '#F1F4FD');
        if (!s.settled) return;
        for (const c of cartons) {
          if (c.out < 0) continue;
          if (t >= c.back) {
            // restocked: it drops back into its place
            const u = clamp01((t - c.back) / 0.55);
            c.g.position.set(c.base.x, c.base.y + (1 - easeOut(u)) * 0.5, c.base.z);
            c.g.scale.setScalar(Math.max(0.001, backOut(u)));
            if (u >= 1) {
              c.g.position.copy(c.base);
              c.g.scale.setScalar(1);
              c.out = -1;
            }
            continue;
          }
          // out: it slides clear of the rack, then is gone
          const u = clamp01((t - c.out) / 0.85);
          c.g.position.set(
            c.base.x,
            c.base.y + easeInOut(clamp01(u * 1.6)) * 0.06,
            c.base.z + easeInOut(u) * 0.46,
          );
          c.g.scale.setScalar(Math.max(0.001, 1 - easeInOut(clamp01((u - 0.45) / 0.55))));
        }
      },
    };
  },
};

export default spec;

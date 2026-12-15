import * as THREE from 'three';
import { HEX, type Kit, type ModuleSpec, type Part, type PartKind } from '../kit';

/* the shop: where sales happen.
   A small storefront built the way the rest of the system is: a stepped base,
   a white volume with real openings, a lit display window under a striped
   awning, and a sign board standing on the roof. The camera looks from +x +z,
   so the front (+z) and the side (+x) wall both carry detail. */

const BLUE = new THREE.Color(HEX.accent);

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** A hanging valance: a strip with a row of round scallops along its bottom. */
function scallopShape(w: number, h: number, n: number): THREE.Shape {
  const s = new THREE.Shape();
  const step = w / n;
  s.moveTo(-w / 2, h);
  s.lineTo(w / 2, h);
  s.lineTo(w / 2, 0);
  for (let i = n - 1; i >= 0; i--) s.absarc(-w / 2 + step * (i + 0.5), 0, step / 2, 0, Math.PI, true);
  s.closePath();
  return s;
}

/** A wordmark: a rounded square beside two stacked bars. No letters. */
function wordmark(k: Kit, mat: THREE.Material, z: number): THREE.Group {
  const g = new THREE.Group();
  g.add(
    k.at(k.slab(0.055, 0.055, 0.012, mat, 0.015, 0.003), -0.15, 0, z),
    k.at(k.slab(0.15, 0.024, 0.012, mat, 0.012, 0.003), 0.027, 0.017, z),
    k.at(k.slab(0.1, 0.024, 0.012, mat, 0.012, 0.003), 0.002, -0.016, z),
  );
  return g;
}

const spec: ModuleSpec = {
  key: 'shop',
  x: 2.3,
  z: 2.0,
  padW: 1.7,
  padD: 1.5,
  h: 0.9,
  build(k) {
    const root = new THREE.Group();
    const parts: Part[] = [];

    /* elevation: deck, wall top, roof, parapet, sign */
    const DECK = 0.09;
    const WALL = 0.43; // wall height above the deck
    const TOP = DECK + WALL; // 0.52
    const FACE_Z = 0.17; // outer face of the front wall
    const FACE_X = 0.5; // outer face of the +x wall

    /** register a piece and put it in the scene */
    const add = <T extends THREE.Object3D>(o: T, at: number, kind: PartKind, detail = false): T => {
      if (detail && o instanceof THREE.Mesh) k.detail(o);
      root.add(o);
      parts.push({ obj: o, at, kind });
      return o;
    };

    /* ── the base: two steps and a walkway ──────────────────────────── */

    add(k.at(k.plate(1.42, 1.14, 0.05, k.mats.offwhite, 0.07, 0.01), 0, 0, -0.04), 0.05, 'grow');
    add(k.at(k.plate(1.3, 1.02, 0.04, k.mats.white, 0.055, 0.008), 0, 0.05, -0.05), 0.12, 'grow');
    add(k.at(k.plate(0.3, 0.22, 0.005, k.mats.recess, 0.03, 0.002), -0.26, DECK, 0.29), 0.16, 'pop', true);

    /* ── the volume: an L-plan so no two wall boxes intersect ────────────
       back wall  z -0.46..-0.38, full width
       side walls z -0.38.. 0.085, at x = ±0.46
       front wall z  0.085..0.175, full width, built as piers around the
                  door (x -0.405..-0.145) and the window (x -0.02..0.41) */

    add(k.at(k.box(1.0, WALL, 0.08, k.mats.white, 0.035), 0, DECK, -0.42), 0.18, 'grow');
    add(k.at(k.box(0.08, WALL, 0.465, k.mats.white, 0.03), -0.46, DECK, -0.1475), 0.22, 'grow');

    // the +x wall, in pieces around a side window (z -0.28..0.0, y 0.24..0.44)
    add(k.at(k.box(0.08, WALL, 0.085, k.mats.white, 0.02), FACE_X - 0.04, DECK, 0.0425), 0.24, 'grow');
    add(k.at(k.box(0.08, WALL, 0.1, k.mats.white, 0.02), FACE_X - 0.04, DECK, -0.33), 0.26, 'grow');
    add(k.at(k.box(0.08, 0.15, 0.28, k.mats.white, 0.02), FACE_X - 0.04, DECK, -0.14), 0.28, 'grow');
    add(k.at(k.box(0.08, 0.08, 0.28, k.mats.white, 0.02), FACE_X - 0.04, 0.44, -0.14), 0.3, 'grow');

    add(k.at(k.box(0.095, WALL, 0.09, k.mats.pale, 0.022), -0.4525, DECK, 0.13), 0.26, 'grow');
    add(k.at(k.box(0.125, WALL, 0.09, k.mats.pale, 0.03), -0.0825, DECK, 0.13), 0.28, 'grow');
    add(k.at(k.box(0.09, WALL, 0.09, k.mats.pale, 0.022), 0.455, DECK, 0.13), 0.3, 'grow');
    // the header band across the whole front, proud of the piers by 3mm so
    // the two never share a plane; the window sill stands out as a ledge
    add(k.at(k.box(1.0, 0.075, 0.093, k.mats.white, 0.022), 0, 0.445, 0.1315), 0.34, 'grow');
    add(k.at(k.box(0.43, 0.06, 0.09, k.mats.white, 0.018), 0.195, DECK, 0.145), 0.36, 'grow');

    // a pale kick plate along the front and the visible side: the stone base
    add(k.at(k.box(1.0, 0.05, 0.01, k.mats.pale, 0.004), 0, DECK, 0.175), 0.3, 'pop', true);
    add(k.at(k.box(0.01, 0.05, 0.55, k.mats.pale, 0.004), FACE_X + 0.001, DECK, -0.14), 0.32, 'pop', true);

    /* ── the roof: slab, parapet, coping, vent ───────────────────────── */

    add(k.at(k.box(1.08, 0.05, 0.74, k.mats.white, 0.028), 0, TOP, -0.13), 0.46, 'drop');

    const parapet = new THREE.Group();
    parapet.position.set(0, TOP + 0.05, -0.13);
    parapet.add(
      k.at(k.box(1.06, 0.055, 0.028, k.mats.pale, 0.01), 0, 0, 0.356),
      k.at(k.box(1.06, 0.055, 0.028, k.mats.pale, 0.01), 0, 0, -0.356),
      k.at(k.box(0.028, 0.055, 0.69, k.mats.pale, 0.01), -0.516, 0, 0),
      k.at(k.box(0.028, 0.055, 0.69, k.mats.pale, 0.01), 0.516, 0, 0),
    );
    add(parapet, 0.52, 'pop');
    // a metal coping on the two edges the camera sees
    add(k.at(k.box(1.07, 0.005, 0.032, k.mats.metal, 0.002), 0, TOP + 0.105, 0.226), 0.6, 'pop', true);
    add(k.at(k.box(0.032, 0.005, 0.69, k.mats.metal, 0.002), 0.516, TOP + 0.105, -0.13), 0.62, 'pop', true);

    const vent = new THREE.Group();
    vent.position.set(-0.34, TOP + 0.05, -0.28);
    vent.add(k.box(0.14, 0.05, 0.1, k.mats.pale, 0.01));
    vent.add(k.at(k.box(0.16, 0.012, 0.12, k.mats.white, 0.005), 0, 0.05, 0));
    for (let i = 0; i < 2; i++)
      vent.add(k.detail(k.at(k.box(0.09, 0.007, 0.004, k.mats.ink, 0.002), 0, 0.014 + i * 0.015, 0.051)));
    add(vent, 0.66, 'drop');

    // a flat roof hatch, with a metal rim: the second thing on the deck
    add(k.at(k.box(0.19, 0.022, 0.16, k.mats.pale, 0.008), 0.27, TOP + 0.05, -0.31), 0.7, 'drop', true);
    add(k.at(k.box(0.165, 0.012, 0.135, k.mats.white, 0.005), 0.27, TOP + 0.072, -0.31), 0.74, 'pop', true);
    add(k.at(k.box(0.05, 0.008, 0.012, k.mats.metal, 0.003), 0.27, TOP + 0.084, -0.25), 0.78, 'pop', true);

    /* ── the sign: a board on the roof, lifted by the activity ───────── */

    const sign = new THREE.Group();
    sign.position.set(0.04, TOP + 0.05, -0.2);
    sign.add(
      k.at(k.box(0.026, 0.07, 0.026, k.mats.metal, 0.005), -0.19, 0, 0),
      k.at(k.box(0.026, 0.07, 0.026, k.mats.metal, 0.005), 0.19, 0, 0),
      k.at(k.box(0.6, 0.14, 0.045, k.mats.white, 0.014), 0, 0.07, 0),
      k.at(k.box(0.58, 0.006, 0.01, k.mats.blueDeep, 0.002), 0, 0.078, -0.027),
    );
    const mark = wordmark(k, k.mats.blue, 0.026);
    k.at(mark, 0.03, 0.14, 0);
    mark.traverse((o) => {
      if (o instanceof THREE.Mesh) k.detail(o);
    });
    sign.add(mark);
    add(sign, 0.98, 'pop');

    /* ── the display window: recess, two-tier display, glass, frame ──── */

    // the back of the display, a shade darker than the walls so it reads as depth
    add(k.at(k.plane(0.41, 0.275, k.mats.recess), 0.195, 0.3, 0.104), 0.5, 'pop');
    // a low plinth the goods stand on, and a thin shelf line behind them
    add(k.at(k.box(0.39, 0.045, 0.085, k.mats.pale, 0.012), 0.195, 0.155, 0.14), 0.58, 'pop');
    add(k.at(k.slab(0.35, 0.012, 0.008, k.mats.white, 0.004, 0.001), 0.195, 0.345, 0.11), 0.6, 'pop', true);

    // the goods: a kraft carton, a blue bottle, a pale jar and a soft box
    add(k.at(k.box(0.072, 0.078, 0.052, k.mats.kraft, 0.008), 0.1, 0.2, 0.146), 0.64, 'pop', true);
    add(k.at(k.box(0.01, 0.004, 0.054, k.mats.tape, 0.002), 0.1, 0.276, 0.146), 0.7, 'pop', true);
    add(k.at(k.cyl(0.017, 0.058, k.mats.blue, 20), 0.19, 0.2, 0.148), 0.68, 'pop', true);
    add(k.at(k.cyl(0.008, 0.013, k.mats.blueDeep, 16), 0.19, 0.258, 0.148), 0.72, 'pop', true);
    add(k.at(k.cyl(0.036, 0.024, k.mats.white, 24), 0.265, 0.2, 0.148), 0.72, 'pop', true);
    add(k.at(k.box(0.042, 0.052, 0.04, k.mats.soft, 0.006), 0.335, 0.2, 0.146), 0.76, 'pop', true);
    // a small price tag on the plinth edge
    add(k.at(k.slab(0.05, 0.026, 0.006, k.mats.white, 0.004, 0.001), 0.14, 0.178, 0.185), 0.8, 'pop', true);

    add(k.at(k.frame(0.49, 0.29, 0.024, 0.03, k.mats.white, 0.018, 0.004), 0.195, 0.3, 0.182), 0.6, 'pop');
    for (const x of [0.08, 0.31])
      add(k.at(k.slab(0.011, 0.24, 0.012, k.mats.white, 0.005, 0.002), x, 0.3, 0.192), 0.7, 'pop', true);
    const winMat = k.mats.glass.clone();
    winMat.opacity = 0.16;
    winMat.emissive = BLUE;
    winMat.emissiveIntensity = 0;
    add(k.at(k.plane(0.385, 0.25, winMat), 0.195, 0.3, 0.18), 0.78, 'pop');
    add(k.at(k.box(0.43, 0.014, 0.04, k.mats.pale, 0.007), 0.195, 0.15, 0.2), 0.82, 'pop', true);
    // the vitrine's own light, a thin strip under the window head
    const glowMat = k.mats.glow.clone();
    glowMat.emissiveIntensity = 0;
    add(k.at(k.box(0.36, 0.009, 0.009, glowMat, 0.004), 0.195, 0.43, 0.14), 0.86, 'pop', true);

    /* ── the door: a white leaf with a tall glass panel, a pull ──────── */

    add(k.at(k.box(0.25, 0.335, 0.026, k.mats.white, 0.008), -0.275, DECK, 0.157), 0.62, 'pop');
    add(k.at(k.frame(0.29, 0.36, 0.022, 0.032, k.mats.pale, 0.018, 0.004), -0.275, 0.285, 0.182), 0.66, 'pop');
    const doorMat = k.mats.glass.clone();
    doorMat.opacity = 0.4;
    doorMat.color = new THREE.Color('#DCE3FF');
    doorMat.emissive = BLUE;
    doorMat.emissiveIntensity = 0;
    // the glass sits in the upper half of the leaf; a white kick panel below
    add(k.at(k.box(0.175, 0.2, 0.006, k.mats.recess, 0.004), -0.275, 0.205, 0.169), 0.7, 'pop', true);
    add(k.at(k.plane(0.165, 0.19, doorMat), -0.275, 0.3, 0.173), 0.8, 'pop');
    add(k.at(k.box(0.2, 0.014, 0.008, k.mats.white, 0.004), -0.275, 0.2, 0.172), 0.76, 'pop', true);
    add(k.at(k.slab(0.013, 0.075, 0.013, k.mats.metal, 0.006, 0.002), -0.166, 0.28, 0.184), 0.88, 'pop', true);
    add(k.at(k.box(0.27, 0.007, 0.05, k.mats.metal, 0.003), -0.275, DECK, 0.195), 0.9, 'pop', true);

    /* ── the side window: a pale blind behind glass, a sill outside ──── */

    add(k.at(k.plane(0.27, 0.21, k.mats.recess), 0.458, 0.33, -0.14, 0, Math.PI / 2), 0.58, 'pop');
    add(k.at(k.box(0.008, 0.2, 0.27, k.mats.pale, 0.003), 0.465, 0.33, -0.14), 0.62, 'pop', true);
    add(k.at(k.frame(0.33, 0.27, 0.022, 0.03, k.mats.white, 0.02, 0.003), FACE_X + 0.016, 0.33, -0.14, 0, Math.PI / 2), 0.72, 'pop');
    add(k.at(k.slab(0.01, 0.21, 0.012, k.mats.white, 0.004, 0.002), FACE_X + 0.02, 0.33, -0.14, 0, Math.PI / 2), 0.78, 'pop', true);
    const sideMat = k.mats.glass.clone();
    sideMat.opacity = 0.3;
    sideMat.color = new THREE.Color('#DCE3FF');
    sideMat.emissive = BLUE;
    sideMat.emissiveIntensity = 0;
    add(k.at(k.plane(0.28, 0.22, sideMat), FACE_X + 0.012, 0.33, -0.14, 0, Math.PI / 2), 0.84, 'pop');
    add(k.at(k.box(0.05, 0.014, 0.34, k.mats.pale, 0.005), FACE_X + 0.022, 0.19, -0.14), 0.86, 'pop', true);

    /* ── the awning: a canopy over the window, with a scalloped valance ─ */

    const awning = new THREE.Group();
    awning.position.set(0.195, 0.5, FACE_Z - 0.012);
    awning.rotation.x = 0.26;
    awning.add(k.at(k.box(0.5, 0.02, 0.19, k.mats.white, 0.007), 0, 0, 0.095));
    for (const x of [-0.17, -0.056, 0.058, 0.172]) {
      const stripe = k.at(k.box(0.056, 0.005, 0.186, k.mats.blue, 0.002), x, 0.019, 0.095);
      k.detail(stripe);
      awning.add(stripe);
    }
    add(awning, 0.74, 'drop');

    const valance = k.extrude('shop-valance', scallopShape(0.5, 0.042, 7), 0.012, k.mats.white, 0.002);
    k.detail(valance);
    add(k.at(valance, 0.195, 0.418, 0.365), 0.9, 'pop');

    /* ── small pieces: a wall lamp and a planter with soft leaves ────── */

    add(k.at(k.box(0.02, 0.02, 0.03, k.mats.metal, 0.005), -0.28, 0.44, 0.186), 0.94, 'pop', true);
    add(k.at(k.box(0.04, 0.05, 0.04, k.mats.white, 0.011), -0.28, 0.445, 0.2), 0.96, 'pop', true);
    const lampMat = k.mats.glow.clone();
    lampMat.emissiveIntensity = 0;
    add(k.at(k.slab(0.022, 0.028, 0.01, lampMat, 0.01, 0.002), -0.28, 0.453, 0.225), 1.0, 'pop', true);

    add(k.at(k.cone(0.048, 0.062, 0.07, k.mats.white, 20), 0.4, DECK, 0.3), 1.02, 'pop', true);
    add(k.at(k.sphere(0.05, k.mats.soft, 16), 0.4, DECK + 0.078, 0.3), 1.06, 'pop', true);
    add(k.at(k.sphere(0.03, k.mats.soft, 12), 0.372, DECK + 0.116, 0.313), 1.1, 'pop', true);
    add(k.at(k.sphere(0.024, k.mats.soft, 12), 0.424, DECK + 0.118, 0.31), 1.12, 'pop', true);

    /* ── activity ────────────────────────────────────────────────────── */

    let on = false;
    let event = -1;
    const SIGN_Y = TOP + 0.05;

    return {
      root,
      parts,
      dynamic: [sign], // the sign lifts on an order
      activate() {
        on = true;
      },
      receive(t) {
        event = t;
      },
      tick(_dt, t, s) {
        const u = event < 0 ? 1 : clamp01((t - event) / 0.8);
        const pulse = event < 0 ? 0 : Math.sin(u * Math.PI);
        const base = on ? 0.15 : 0;
        // the vitrine and the lamp breathe slowly while the shop is open
        const breath = on && s.settled ? 0.05 + 0.035 * Math.sin(t * 1.4) : 0;
        winMat.emissiveIntensity = base * 0.7 + pulse * 0.65;
        sideMat.emissiveIntensity = base * 0.4 + pulse * 0.3;
        doorMat.emissiveIntensity = base * 0.9 + pulse * 0.85;
        lampMat.emissiveIntensity = on ? 1.1 + breath + pulse * 0.5 : 0;
        glowMat.emissiveIntensity = on ? 1.3 + breath + pulse * 0.5 : 0;
        // an order: the sign lifts a little, then settles back
        if (s.settled) sign.position.y = SIGN_Y + Math.sin(u * Math.PI) * 0.05;
      },
    };
  },
};

export default spec;

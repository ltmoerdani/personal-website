import * as THREE from 'three';
import { FACE, type ModuleSpec, type Part, type PartKind } from '../kit';
import { C, fillRound, makeCanvasTexture } from '../screens';

/* gears: the repetitive work, now done by the system.
   A small machine unit: a matte deck on feet carries a tall housing. Its front
   is a recessed bay behind a raised bezel, holding two meshing gears with
   spokes and hub caps; a motor is bolted to the left side, and a control box
   stands on the deck in front. */

const TAU = Math.PI * 2;
const BIG_TEETH = 12;
const SMALL_TEETH = 8;
/** tooth pitch: the big gear's ~0.23; the small one shares the same module */
const BIG_PITCH = 0.23;
const SMALL_PITCH = (BIG_PITCH * SMALL_TEETH) / BIG_TEETH;
/** centre distance between meshing gears: the sum of their pitch circles */
const MESH = BIG_PITCH + SMALL_PITCH;
const GEAR_D = 0.06;
const GEAR_Y = 0.5;
const GEAR_Z = 0.01;

const damp = (a: number, b: number, rate: number, dt: number) => a + (b - a) * (1 - Math.exp(-rate * dt));

/**
 * A gear outline: a root circle carrying trapezoid teeth, with the axle hole
 * cut out. A tooth tip is centred on each tooth's share of the circle, so the
 * base phase of a gear is set by its tooth count: with a gap on a big gear's
 * mesh line, a small gear's tip meets it when its base is half a tooth.
 */
function gearShape(teeth: number, pitch: number): THREE.Shape {
  const outer = pitch * 1.02;
  const root = pitch * 0.94;
  // walk one tooth: [fraction across the tooth, height between root and tip]
  const profile: Array<[number, number]> = [
    [0, 0],
    [0.19, 0],
    [0.31, 1],
    [0.69, 1],
    [0.81, 0],
    [1, 0],
  ];
  const shape = new THREE.Shape();
  const n = teeth * profile.length;
  for (let i = 0; i <= n; i++) {
    const tooth = Math.floor(i / profile.length);
    const [f, out] = profile[i % profile.length];
    const a = ((tooth + f) / teeth) * TAU;
    const r = root + (outer - root) * out;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  const hole = new THREE.Path();
  hole.absarc(0, 0, pitch * 0.7, 0, TAU, true);
  shape.holes.push(hole);
  return shape;
}

/** The control readout: a light panel with a value tile and a four-bar meter. */
function panelTexture(): THREE.Texture {
  return makeCanvasTexture('gears-panel', 256, 112, (ctx, w, h) => {
    ctx.fillStyle = C.screen;
    ctx.fillRect(0, 0, w, h);
    const m = w * 0.06;
    // value tile, dark and legible at any size
    fillRound(ctx, m, h * 0.16, w * 0.31, h * 0.4, h * 0.08, C.ink);
    fillRound(ctx, m + w * 0.035, h * 0.25, w * 0.17, h * 0.1, h * 0.05, C.white);
    fillRound(ctx, m + w * 0.035, h * 0.42, w * 0.1, h * 0.055, h * 0.027, C.midBlue);
    // a label line under it
    fillRound(ctx, m, h * 0.68, w * 0.2, h * 0.08, h * 0.04, C.pencil);
    // bar meter on the right
    const bars = [0.42, 0.62, 0.5, 0.95];
    const bw = w * 0.08;
    const gap = w * 0.04;
    let x = w - m - (bw * bars.length + gap * (bars.length - 1));
    for (let i = 0; i < bars.length; i++) {
      const bh = h * 0.55 * bars[i];
      fillRound(ctx, x, h - m - bh, bw, bh, bw * 0.3, i === bars.length - 1 ? C.accent : C.midBlue);
      x += bw + gap;
    }
  });
}

const spec: ModuleSpec = {
  key: 'gears',
  x: -0.2,
  z: -3.1,
  padW: 1.35,
  padD: 1.0,
  h: 1.2,
  build(k) {
    const root = new THREE.Group();
    const parts: Part[] = [];
    const g = new THREE.Group();
    g.rotation.y = FACE - 0.32;
    root.add(g);

    const land = (obj: THREE.Object3D, at: number, kind: PartKind = 'pop') => {
      parts.push({ obj, at, kind });
      return obj;
    };

    /* ── the deck: a matte base on four feet, with an inset top ────────── */

    for (const [x, z] of [
      [-0.54, -0.19],
      [0.5, -0.19],
      [-0.54, 0.21],
      [0.5, 0.21],
    ]) {
      const foot = k.box(0.09, 0.018, 0.09, k.mats.ink, 0.012);
      foot.position.set(x, 0, z);
      g.add(foot);
      land(k.detail(foot), 0.08);
    }
    const deck = k.box(1.2, 0.06, 0.5, k.mats.offwhite, 0.05);
    deck.position.set(-0.02, 0.018, 0.02);
    g.add(deck);
    land(deck, 0.15, 'grow');
    const deckTop = k.plate(1.1, 0.41, 0.012, k.mats.white, 0.045);
    deckTop.position.set(-0.02, 0.078, 0.02);
    g.add(deckTop);
    land(deckTop, 0.3);

    /* ── the housing: a thick plate with a recessed bay and a bezel ────── */

    const plate = k.box(1.06, 0.88, 0.14, k.mats.white, 0.05);
    plate.position.set(0.02, 0.078, -0.09); // front face at z = -0.02
    g.add(plate);
    land(plate, 0.35, 'grow');

    // the bay floor, 0.03 behind the bezel's front: reads as a machined well
    const bay = k.slab(0.94, 0.58, 0.012, k.mats.recess, 0.04);
    bay.position.set(0.02, 0.52, -0.008);
    g.add(bay);
    land(bay, 0.52);

    const bezel = k.frame(1.02, 0.7, 0.045, 0.04, k.mats.white, 0.05);
    bezel.position.set(0.02, 0.52, 0.0); // spans z -0.02 .. 0.02
    g.add(bezel);
    land(bezel, 0.62);

    // nameplate with two ink bars, inset on the header strip
    const label = k.box(0.3, 0.05, 0.012, k.mats.offwhite, 0.012);
    label.position.set(-0.23, 0.893, -0.014);
    g.add(label);
    land(k.detail(label), 0.95);
    for (let i = 0; i < 2; i++) {
      const bar = k.box(i === 0 ? 0.17 : 0.1, 0.008, 0.004, k.mats.ink, 0.004);
      bar.position.set(-0.23 - (i === 0 ? 0.035 : 0.07), 0.908 - i * 0.018, -0.006);
      g.add(bar);
      land(k.detail(bar), 1.0 + i * 0.04);
    }

    // vent slots on the header strip, to the right
    for (let i = 0; i < 4; i++) {
      const slot = k.box(0.17, 0.007, 0.005, k.mats.ink, 0.003);
      slot.position.set(0.37, 0.9 + i * 0.019, -0.006);
      g.add(slot);
      land(k.detail(slot), 1.25 + i * 0.03);
    }

    // a model badge on the strip below the bay, right of the control box
    const badge = k.box(0.22, 0.028, 0.01, k.mats.blue, 0.008);
    badge.position.set(0.02, 0.118, -0.014);
    g.add(badge);
    land(k.detail(badge), 1.32);

    // bolts on the bezel corners
    for (const [x, y] of [
      [-0.475, 0.195],
      [0.515, 0.195],
      [-0.475, 0.845],
      [0.515, 0.845],
    ]) {
      const bolt = k.disc(0.017, 0, 0.012, k.mats.metal, 0.004, 20);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(x, y, 0.015);
      g.add(bolt);
      land(k.detail(bolt), 1.22);
    }

    /* ── the gears: two, meshing, on their bosses ─────────────────────── */

    const bigX = -0.14;
    const smallX = bigX + MESH;
    const smallBase = Math.PI / SMALL_TEETH / 2; // a tip meets the big gear's gap

    const glowMat = k.mats.glow.clone();
    const screenMat = k.mats.screen(panelTexture(), 0.08);

    const gear = (
      name: string,
      teeth: number,
      pitch: number,
      x: number,
      body: THREE.Material,
      hubMat: THREE.Material,
      capMat: THREE.Material,
      spokeCount: number,
      at: number,
    ) => {
      const grp = new THREE.Group();
      grp.position.set(x, GEAR_Y, GEAR_Z);
      g.add(grp);

      const ring = k.extrude(name, gearShape(teeth, pitch), GEAR_D, body, 0.008);
      grp.add(ring);
      land(ring, at);

      // the bearing boss behind the gear, seen through the spokes
      const boss = k.disc(pitch * 0.52, 0, 0.05, k.mats.recess, 0.01, 36);
      boss.rotation.x = Math.PI / 2;
      boss.position.z = -0.07;
      grp.add(boss);
      land(k.detail(boss), at - 0.08);

      const hubR = pitch * 0.25;
      const hub = k.disc(hubR, 0, 0.07, hubMat, 0.012, 40);
      hub.rotation.x = Math.PI / 2;
      hub.position.z = -0.055;
      grp.add(hub);
      land(hub, at + 0.08);

      // spokes reach from the hub out to the toothed rim
      const inner = hubR - 0.012;
      const outer = pitch * 0.9;
      const len = outer - inner;
      const thick = pitch * 0.18;
      for (let i = 0; i < spokeCount; i++) {
        const holder = new THREE.Group();
        holder.rotation.z = (i / spokeCount) * TAU;
        const spoke = k.box(len, thick, 0.048, k.mats.offwhite, thick * 0.32);
        spoke.position.set(inner + len / 2, -thick / 2, 0);
        holder.add(spoke);
        grp.add(holder);
        land(k.detail(spoke), at + 0.16 + i * 0.03);
      }

      // blue hub cap, then the axle and its nut in front of it
      const cap = k.disc(pitch * 0.22, 0, 0.016, capMat, 0.006, 32);
      cap.rotation.x = Math.PI / 2;
      cap.position.z = 0.04;
      grp.add(cap);
      land(cap, at + 0.3);

      const axle = k.cyl(pitch * 0.09, 0.042, k.mats.metal, 20);
      axle.rotation.x = Math.PI / 2;
      axle.position.z = 0.036;
      grp.add(axle);
      land(k.detail(axle), at + 0.36);

      const nut = k.disc(pitch * 0.13, 0, 0.012, k.mats.metal, 0.004, 20);
      nut.rotation.x = Math.PI / 2;
      nut.position.z = 0.074;
      grp.add(nut);
      land(k.detail(nut), at + 0.4);

      return grp;
    };

    const big = gear('gear-big', BIG_TEETH, BIG_PITCH, bigX, k.mats.white, k.mats.pale, k.mats.blue, 5, 0.72);
    const small = gear('gear-small', SMALL_TEETH, SMALL_PITCH, smallX, k.mats.pale, k.mats.soft, k.mats.blueDeep, 4, 0.88);
    // the small gear starts phased a half tooth off the big one, so their teeth interleave
    small.rotation.z = smallBase;

    /* ── the motor: a can bolted to the left of the housing, on a saddle ── */

    const saddle = k.box(0.1, 0.32, 0.18, k.mats.offwhite, 0.025);
    saddle.position.set(-0.57, 0.09, 0.02);
    g.add(saddle);
    land(saddle, 0.95);

    const motor = k.cyl(0.098, 0.19, k.mats.grey, 36);
    motor.rotation.z = -Math.PI / 2;
    motor.position.set(-0.7, GEAR_Y, 0.02);
    g.add(motor);
    land(motor, 1.02);

    // cooling fins, a blue band, and the mounting flange at the housing
    for (let i = 0; i < 3; i++) {
      const fin = k.disc(0.107, 0, 0.012, k.mats.recess, 0.004, 36);
      fin.rotation.z = -Math.PI / 2;
      fin.position.set(-0.685 + i * 0.028, GEAR_Y, 0.02);
      g.add(fin);
      land(k.detail(fin), 1.08 + i * 0.03);
    }
    const band = k.disc(0.104, 0.076, 0.028, k.mats.blue, 0.005, 36);
    band.rotation.z = -Math.PI / 2;
    band.position.set(-0.585, GEAR_Y, 0.02);
    g.add(band);
    land(band, 1.14);

    const flange = k.disc(0.125, 0, 0.022, k.mats.white, 0.008, 36);
    flange.rotation.z = -Math.PI / 2;
    flange.position.set(-0.52, GEAR_Y, 0.02);
    g.add(flange);
    land(flange, 1.18);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * TAU + 0.5;
      const bolt = k.disc(0.012, 0, 0.008, k.mats.metal, 0.003, 12);
      bolt.rotation.z = -Math.PI / 2;
      bolt.position.set(-0.499, GEAR_Y + Math.sin(a) * 0.098, 0.02 + Math.cos(a) * 0.098);
      g.add(bolt);
      land(k.detail(bolt), 1.2 + i * 0.02);
    }

    // a terminal box on the motor's shoulder
    const terminal = k.box(0.08, 0.05, 0.07, k.mats.white, 0.015);
    terminal.position.set(-0.62, GEAR_Y + 0.085, 0.02);
    g.add(terminal);
    land(k.detail(terminal), 1.3);
    const cable = k.cyl(0.014, 0.06, k.mats.ink, 10);
    cable.rotation.z = 0.5;
    cable.position.set(-0.585, GEAR_Y + 0.13, 0.02);
    g.add(cable);
    land(k.detail(cable), 1.34);

    /* ── the control box, front right on the deck ─────────────────────── */

    const box = k.box(0.34, 0.11, 0.15, k.mats.white, 0.03);
    box.position.set(0.3, 0.09, 0.19);
    g.add(box);
    land(box, 1.05, 'grow');

    // a dark bezel with the readout inset, so the screen reads as a display
    const screenBed = k.plate(0.27, 0.11, 0.01, k.mats.ink, 0.025);
    screenBed.position.set(0.26, 0.2, 0.19);
    g.add(screenBed);
    land(k.detail(screenBed), 1.12);

    const screen = k.plane(0.23, 0.076, screenMat);
    screen.rotation.x = -Math.PI / 2;
    screen.position.set(0.26, 0.2185, 0.19);
    g.add(screen);
    land(k.detail(screen), 1.17);

    // a button row and the status light on the front face
    for (let i = 0; i < 3; i++) {
      const btn = k.disc(0.013, 0, 0.012, i === 2 ? k.mats.pale : k.mats.metal, 0.004, 16);
      btn.rotation.x = Math.PI / 2;
      btn.position.set(0.175 + i * 0.035, 0.145, 0.266);
      g.add(btn);
      land(k.detail(btn), 1.26 + i * 0.03);
    }

    const led = k.disc(0.016, 0, 0.01, glowMat, 0.004, 20);
    led.rotation.x = Math.PI / 2;
    led.position.set(0.4, 0.145, 0.266);
    g.add(led);
    land(k.detail(led), 1.38);

    let spin = 0;
    let boost = 0;
    let ledAt = -10;

    return {
      root,
      parts,
      // the gears turn; their screens and the LED animate material properties only
      dynamic: [big, small],
      receive(t) {
        boost = 1;
        ledAt = t;
      },
      activate() {
        ledAt = 0;
      },
      tick(dt, t, s) {
        // the readout wakes with the module; the indicator breathes and blinks on an event
        screenMat.emissiveIntensity = damp(screenMat.emissiveIntensity, s.active ? 0.7 : 0.06, 5, dt);
        const since = t - ledAt;
        const blink = since >= 0 && since < 1.2 ? Math.max(0, Math.sin(since * TAU * 2.5)) * Math.exp(-since * 2.6) : 0;
        glowMat.emissiveIntensity = (s.active ? 0.85 + 0.25 * Math.sin(t * 1.4) : 0.12) + blink * 3.2;

        if (!s.settled) return;
        boost = Math.max(0, boost - dt / 0.9);
        if (s.active) spin += dt * (0.5 + boost * 3.2);
        // tooth counts set the ratio; phases were set when the gears were built
        big.rotation.z = spin;
        small.rotation.z = smallBase - spin * (BIG_TEETH / SMALL_TEETH);
      },
    };
  },
};

export default spec;

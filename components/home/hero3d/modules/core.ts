import * as THREE from 'three';
import { FACE, type ModuleSpec, type Part, type PartKind } from '../kit';

/* the core: the need. The app itself at the centre of the system: a platform
   of two drafted tiers carrying a turntable, a precision column built from
   machined discs, and the app tile floating above it. A thin orbit ring
   carries the small services that feed the core. */

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);

/** centre of the floating tile */
const TILE_Y = 1.71;
/** top of the turntable the column stands on */
const DECK_Y = 0.206;
/** radius of the orbit ring */
const ORBIT_R = 0.46;

/* One band of the column. The drums step inward as they rise, so the column
   reads as one tapered spindle; `recess` cuts a dark joint between them,
   `flange` is a lip that catches light, `blue` is the core's one accent. */
type Layer = { r: number; h: number; kind: 'drum' | 'flange' | 'groove' | 'recess' | 'blue' | 'cap' };

const STACK: Layer[] = [
  { r: 0.292, h: 0.03, kind: 'flange' },
  { r: 0.264, h: 0.22, kind: 'drum' },
  { r: 0.248, h: 0.02, kind: 'recess' },
  { r: 0.262, h: 0.17, kind: 'drum' },
  { r: 0.276, h: 0.028, kind: 'flange' },
  { r: 0.236, h: 0.16, kind: 'drum' },
  { r: 0.22, h: 0.018, kind: 'recess' },
  { r: 0.234, h: 0.13, kind: 'drum' },
  { r: 0.246, h: 0.042, kind: 'blue' },
];

/**
 * The app tile's tick: a polyline of half-width `hw` with a mitred elbow,
 * as one flat outline (it is extruded and bevelled by the caller).
 */
function tickShape(hw: number): THREE.Shape {
  const p = [
    new THREE.Vector2(-0.165, 0.02),
    new THREE.Vector2(-0.045, -0.12),
    new THREE.Vector2(0.205, 0.13),
  ];
  const normal = (a: THREE.Vector2, b: THREE.Vector2) => new THREE.Vector2(-(b.y - a.y), b.x - a.x).normalize();
  const n0 = normal(p[0], p[1]).multiplyScalar(hw);
  const n1 = normal(p[1], p[2]).multiplyScalar(hw);
  // the elbow's mitre: the two edge normals meet at the average direction
  const m = n0.clone().add(n1).normalize();
  const joint = m.multiplyScalar(hw / Math.max(0.5, m.dot(n0.clone().normalize())));

  const s = new THREE.Shape();
  s.moveTo(p[0].x + n0.x, p[0].y + n0.y);
  s.lineTo(p[1].x + joint.x, p[1].y + joint.y);
  s.lineTo(p[2].x + n1.x, p[2].y + n1.y);
  s.lineTo(p[2].x - n1.x, p[2].y - n1.y);
  s.lineTo(p[1].x - joint.x, p[1].y - joint.y);
  s.lineTo(p[0].x - n0.x, p[0].y - n0.y);
  s.closePath();
  return s;
}

const spec: ModuleSpec = {
  key: 'core',
  x: 0,
  z: 0,
  padW: 1.9,
  padD: 1.9,
  h: 2.3,
  build(k) {
    const root = new THREE.Group();
    const parts: Part[] = [];
    const reg = (obj: THREE.Object3D, at: number, kind: PartKind) => {
      parts.push({ obj, at, kind });
      return obj;
    };
    // the lit parts share one material, so the channel and LEDs pulse together
    const glowMat = k.mats.glow.clone();
    glowMat.emissiveIntensity = 0.5;

    /* ── the platform: two drafted tiers, a light channel, a turntable ─── */

    const toe = k.plate(1.4, 1.4, 0.018, k.mats.recess, 0.2, 0.005);
    toe.position.y = 0.002;
    root.add(reg(toe, 0, 'grow'));

    const tier1 = k.plate(1.54, 1.54, 0.064, k.mats.white, 0.24, 0.014);
    tier1.position.y = 0.02;
    root.add(reg(tier1, 0.12, 'drop'));

    // a recessed channel runs around tier 1, and the light seam sits in it
    const channel = k.plate(1.36, 1.36, 0.02, k.mats.recess, 0.2, 0.006);
    channel.position.y = 0.08;
    root.add(reg(channel, 0.24, 'pop'));

    // the seam is a hairline, not a band: a thin frame set into the channel
    const seam = k.frame(1.3, 1.3, 0.013, 0.008, glowMat, 0.19, 0.002);
    seam.rotation.x = -Math.PI / 2;
    seam.position.y = 0.104;
    seam.castShadow = false;
    root.add(reg(seam, 0.28, 'pop'));

    const tier2 = k.plate(1.2, 1.2, 0.062, k.mats.offwhite, 0.18, 0.012);
    tier2.position.y = 0.094;
    root.add(reg(tier2, 0.32, 'drop'));

    // the turntable: a large disc with a metal rim, set into tier 2
    const deckRim = k.disc(0.466, 0.43, 0.012, k.mats.metal, 0.004);
    deckRim.position.y = 0.156;
    root.add(reg(deckRim, 0.4, 'pop'));
    const deck = k.disc(0.446, 0, 0.05, k.mats.white, 0.011);
    deck.position.y = 0.158;
    root.add(reg(deck, 0.44, 'drop'));

    // index marks around the turntable's rim: a machined dial, nothing more
    const tickGeo = k.boxGeo(0.006, 0.002, 0.026, 0.001);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const major = i % 3 === 0;
      const mark = new THREE.Mesh(tickGeo, k.mats.metal);
      mark.scale.z = major ? 1.5 : 1;
      mark.position.set(Math.cos(a) * 0.412, 0.2085, Math.sin(a) * 0.412);
      mark.rotation.y = -a;
      k.detail(mark);
      root.add(reg(mark, 0.46 + i * 0.012, 'pop'));
    }

    /* ── the column: machined discs, alternating drums and flanges ─────── */

    let y = DECK_Y;
    let n = 0;
    for (const layer of STACK) {
      let mat: THREE.Material = k.mats.white;
      if (layer.kind === 'flange') mat = k.mats.pale;
      else if (layer.kind === 'groove') mat = k.mats.metal;
      else if (layer.kind === 'recess') mat = k.mats.recess;
      else if (layer.kind === 'blue') mat = k.mats.blue;
      else if (layer.kind === 'cap') mat = k.mats.offwhite;
      const bevel = layer.kind === 'groove' ? 0.002 : 0.006;
      const d = k.disc(layer.r, 0, layer.h, mat, bevel);
      if (layer.kind === 'groove' || layer.kind === 'recess') k.detail(d);
      d.position.y = y;
      root.add(reg(d, 0.52 + n * 0.04, 'drop'));
      y += layer.h;
      n++;
    }
    const stackTop = y;

    // the crown: an annular white shoulder, a floor set down inside it, and a
    // lit ring around a dark pupil. The top then reads as an instrument rather
    // than a lid.
    const shoulder = k.disc(0.232, 0.176, 0.052, k.mats.white, 0.007);
    shoulder.position.y = stackTop - 0.006;
    root.add(reg(shoulder, 1.2, 'pop'));
    const rimTop = stackTop - 0.006 + 0.052;

    const wellFloor = k.disc(0.18, 0, 0.008, k.mats.recess, 0.003);
    wellFloor.position.y = rimTop - 0.014;
    root.add(reg(wellFloor, 1.23, 'pop'));
    const crown = k.disc(0.166, 0.134, 0.006, glowMat, 0.002);
    crown.position.y = rimTop - 0.011;
    root.add(reg(crown, 1.25, 'pop'));
    const pupil = k.disc(0.128, 0, 0.008, k.mats.blueDeep, 0.002);
    pupil.position.y = rimTop - 0.009;
    root.add(reg(pupil, 1.27, 'pop'));

    // a notch cut into the shoulder at the front: the reading window
    const notch = k.slab(0.05, 0.008, 0.006, glowMat, 0.003, 0.001);
    notch.position.set(0, rimTop - 0.006, 0.197);
    notch.rotation.x = -0.5;
    k.detail(notch);
    root.add(reg(notch, 1.29, 'pop'));

    // the collar sits on the turntable and hugs the foot of the column
    const collarGeo = new THREE.CylinderGeometry(0.33, 0.342, 0.042, 48, 1, true);
    collarGeo.translate(0, 0.021, 0);
    const collar = new THREE.Mesh(collarGeo, k.mats.glass);
    collar.position.y = DECK_Y;
    root.add(reg(collar, 0.58, 'grow'));
    const collarRim = k.disc(0.344, 0.322, 0.008, k.mats.metal, 0.003);
    collarRim.position.y = DECK_Y + 0.04;
    root.add(reg(collarRim, 0.62, 'pop'));

    /* ── the orbit ring and its satellite chips ───────────────────────── */

    const orbit = new THREE.Group();
    orbit.position.y = DECK_Y + 0.45;
    root.add(orbit);
    const ring = k.torus(ORBIT_R, 0.01, k.mats.metal, 72);
    orbit.add(reg(ring, 1.06, 'pop'));

    const chipGeo = k.boxGeo(0.105, 0.04, 0.075, 0.014);
    const chipTopGeo = k.boxGeo(0.07, 0.007, 0.044, 0.002);
    const cradleGeo = k.boxGeo(0.03, 0.03, 0.03, 0.008);
    for (let i = 0; i < 3; i++) {
      const a = 0.7 + (i * Math.PI * 2) / 3;
      const x = Math.cos(a) * ORBIT_R;
      const z = Math.sin(a) * ORBIT_R;
      const chip = new THREE.Group();
      chip.position.set(x, 0, z);
      chip.rotation.y = Math.atan2(x, z);
      // the cradle clamps the chip onto the ring, so it rides rather than floats
      const cradle = new THREE.Mesh(cradleGeo, k.mats.metal);
      cradle.position.y = 0.006;
      k.detail(cradle);
      const body = new THREE.Mesh(chipGeo, i === 1 ? k.mats.blue : k.mats.white);
      body.position.y = 0.026;
      k.detail(body);
      const top = new THREE.Mesh(chipTopGeo, i === 1 ? k.mats.pale : k.mats.blue);
      top.position.y = 0.066;
      k.detail(top);
      chip.add(cradle, body, top);
      orbit.add(reg(chip, 1.12 + i * 0.05, 'pop'));
    }

    /* ── sockets on the sides where the wires arrive ──────────────────── */

    const socket = (x: number, z: number, rotY: number, at: number) => {
      const g = new THREE.Group();
      g.position.set(x, 0.05, z);
      g.rotation.y = rotY;
      const mount = k.slab(0.2, 0.074, 0.018, k.mats.metal, 0.022, 0.004);
      mount.position.z = 0.005;
      k.detail(mount);
      const slot = k.slab(0.14, 0.042, 0.01, k.mats.ink, 0.014, 0.002);
      slot.position.z = 0.016;
      k.detail(slot);
      const pin = k.slab(0.095, 0.008, 0.005, glowMat, 0.003, 0.001);
      pin.position.set(0, -0.014, 0.022);
      k.detail(pin);
      g.add(mount, slot, pin);
      root.add(reg(g, at, 'pop'));
    };
    socket(0.75, 0.24, Math.PI / 2, 0.68);
    socket(0.75, -0.24, Math.PI / 2, 0.72);
    socket(0.24, 0.75, 0, 0.76);

    /* ── status LEDs on tier 1's rim ──────────────────────────────────── */

    const ledGeo = k.discGeo(0.016, 0, 0.01, 0.003, 24);
    const ledPos: Array<[number, number]> = [
      [0.58, 0.29],
      [0.58, 0.06],
      [0.58, -0.17],
      [0.29, 0.58],
      [0.06, 0.58],
    ];
    ledPos.forEach(([x, z], i) => {
      const led = new THREE.Mesh(ledGeo, glowMat);
      led.position.set(x, 0.084, z);
      k.detail(led);
      root.add(reg(led, 0.82 + i * 0.035, 'pop'));
    });

    /* ── a small label plate on the front face ────────────────────────── */

    const labelGroup = new THREE.Group();
    labelGroup.position.set(-0.28, 0.048, 0.772);
    const label = k.slab(0.22, 0.05, 0.012, k.mats.white, 0.012, 0.003);
    label.position.z = 0.003;
    k.detail(label);
    const labelBar = k.slab(0.12, 0.01, 0.004, k.mats.ink, 0.005, 0.001);
    labelBar.position.set(-0.02, 0.006, 0.011);
    k.detail(labelBar);
    const labelDot = k.slab(0.016, 0.016, 0.004, k.mats.blue, 0.005, 0.001);
    labelDot.position.set(0.082, 0, 0.011);
    k.detail(labelDot);
    labelGroup.add(label, labelBar, labelDot);
    root.add(reg(labelGroup, 0.92, 'pop'));

    /* ── the floating app tile ────────────────────────────────────────── */

    const tile = new THREE.Group();
    tile.position.y = TILE_Y;
    tile.rotation.y = FACE;
    root.add(tile);

    const back = k.slab(0.92, 0.86, 0.1, k.mats.white, 0.21, 0.02);
    back.position.z = -0.05;
    tile.add(reg(back, 1.18, 'pop'));

    // a thin metal edge peeks out from behind the blue front
    const edge = k.frame(0.9, 0.84, 0.013, 0.028, k.mats.metal, 0.2, 0.006);
    edge.position.z = -0.002;
    tile.add(reg(edge, 1.21, 'pop'));

    const front = k.slab(0.86, 0.8, 0.09, k.mats.blue, 0.185, 0.016);
    front.position.z = 0.05;
    tile.add(reg(front, 1.24, 'pop'));

    // inset title bar, in the darker accent, with the window dots
    const bar = k.slab(0.6, 0.118, 0.018, k.mats.blueDeep, 0.034, 0.004);
    bar.position.set(0, 0.276, 0.098);
    tile.add(reg(bar, 1.3, 'pop'));

    const chrome = new THREE.Group();
    chrome.position.set(0, 0.276, 0.108);
    const dotGeo = new THREE.CircleGeometry(0.017, 16);
    for (let i = 0; i < 3; i++) {
      const dot = new THREE.Mesh(dotGeo, k.mats.pale);
      dot.position.set(-0.215 + i * 0.049, 0, 0);
      k.detail(dot);
      chrome.add(dot);
    }
    const title = k.slab(0.16, 0.022, 0.006, k.mats.pale, 0.008, 0.001);
    title.position.set(0.14, 0, 0);
    k.detail(title);
    chrome.add(title);
    tile.add(reg(chrome, 1.34, 'pop'));

    // a thin lit line under the title bar: the app's activity
    const live = k.slab(0.42, 0.007, 0.005, glowMat, 0.003, 0.001);
    live.position.set(0, 0.176, 0.096);
    k.detail(live);
    tile.add(reg(live, 1.37, 'pop'));

    // the tick, raised and bevelled
    const tick = k.extrude('core-tick-v2', tickShape(0.04), 0.036, k.mats.white, 0.012);
    tick.position.set(0, -0.085, 0.112);
    tile.add(reg(tick, 1.4, 'pop'));

    // a home-indicator pill at the foot of the tile
    const pill = k.slab(0.17, 0.017, 0.008, k.mats.pale, 0.008, 0.002);
    pill.position.set(0, -0.34, 0.098);
    k.detail(pill);
    tile.add(reg(pill, 1.42, 'pop'));

    /* ── the aura and the receive pulse, drawn on the pad ─────────────── */

    // a rounded-square aura follows the plinth's own outline, so it reads as
    // part of the platform rather than a sticker laid under it
    const auraMat = new THREE.MeshBasicMaterial({
      color: '#7F92F0',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    });
    const aura = k.frame(1.68, 1.68, 0.011, 0.004, auraMat, 0.26, 0);
    aura.rotation.x = -Math.PI / 2;
    aura.position.y = 0.008;
    aura.castShadow = false;
    root.add(aura);

    const pulseMat = new THREE.MeshBasicMaterial({
      color: '#2B45D4',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    });
    const pulseRing = k.frame(1.68, 1.68, 0.014, 0.004, pulseMat, 0.26, 0);
    pulseRing.rotation.x = -Math.PI / 2;
    pulseRing.position.y = 0.013;
    pulseRing.castShadow = false;
    root.add(pulseRing);

    /* ── activity ─────────────────────────────────────────────────────── */

    let active = false;
    let pulse = -1;

    return {
      root,
      parts,
      // everything the activity moves: the tile and its ring turn, and the two
      // rings on the pad scale and fade
      dynamic: [tile, orbit, pulseRing, aura],
      activate() {
        active = true;
      },
      receive(t) {
        pulse = t;
      },
      tick(_dt, t, s) {
        if (!s.settled) return;

        const age = pulse < 0 ? 10 : t - pulse;
        const hop = age < 0.55 ? Math.sin(clamp01(age / 0.55) * Math.PI) * 0.1 : 0;
        const hit = age < 0.9 ? 1 - clamp01(age / 0.9) : 0;

        // the tile floats and turns; the ring carries its chips around
        tile.position.y = TILE_Y + Math.sin(t * 1.15) * 0.02 + hop;
        tile.rotation.y = FACE + Math.sin(t * 0.52) * 0.045 + hop * 0.4;
        orbit.rotation.y = t * 0.2;

        // the light channel, LEDs and crown breathe; they flare on an event
        const base = active ? 1.0 + Math.sin(t * 1.3) * 0.1 : 0.14;
        glowMat.emissiveIntensity = base + hit * 1.6;
        auraMat.opacity = active ? 0.15 + Math.sin(t * 0.9) * 0.04 + hit * 0.25 : 0;

        if (age < 0.9) {
          const u = clamp01(age / 0.9);
          pulseRing.scale.setScalar(1 + easeOut(u) * 0.38);
          pulseMat.opacity = (1 - u) * 0.55;
        } else if (pulseMat.opacity !== 0) {
          pulseMat.opacity = 0;
        }
      },
    };
  },
};

export default spec;

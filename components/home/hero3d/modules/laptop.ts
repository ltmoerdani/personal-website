import * as THREE from 'three';
import { FACE, type Kit, type ModuleSpec, type Part } from '../kit';
import { C, fillRound, makeCanvasTexture } from '../screens';

/*
 * the laptop: the online shop.
 *
 * A laptop opened toward the camera on a thin aluminium chassis: a deck with a
 * recessed keyboard well, a trackpad let into the palm rest, a hinge barrel at
 * the back, and a lid whose screen runs a shop. A small cart card floats beside
 * the lid, counting what has been added.
 *
 *   big      the deck, the lid, the lit screen
 *   medium   the keyboard well and its rows, the trackpad, the hinge, the
 *            bezel, the browser chrome, the banner, the product grid, the card
 *   small    the camera dot, the cart glyph, the count dots, the speaker slots
 */

const LID_TILT = 0.24; // the lid leans back this far from vertical
const SCREEN_W = 1.02;
const SCREEN_H = 0.6;
const TEX_W = 512;
const TEX_H = 300;

/** The shop's page: chrome, banner, a row of product cards. */
function shopTexture(): THREE.Texture {
  return makeCanvasTexture('laptop:shop', TEX_W, TEX_H, (ctx, w, h) => {
    ctx.fillStyle = '#F2F5FF';
    ctx.fillRect(0, 0, w, h);

    /* browser chrome */
    ctx.fillStyle = '#E3E9FB';
    ctx.fillRect(0, 0, w, 40);
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i === 0 ? '#AEBDE3' : '#C3CDE4';
      ctx.beginPath();
      ctx.arc(20 + i * 18, 20, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    // the URL pill, with a small lock glyph
    fillRound(ctx, 106, 9, 250, 22, 11, C.white);
    ctx.fillStyle = C.midBlue;
    ctx.beginPath();
    ctx.arc(124, 20, 4.4, 0, Math.PI * 2);
    ctx.fill();
    fillRound(ctx, 138, 17, 116, 6, 3, C.pencil);
    fillRound(ctx, 364, 14, 22, 12, 6, C.paleBlue);
    // a cart chip at the top right: the accent
    fillRound(ctx, 400, 8, 96, 24, 12, C.accent);
    fillRound(ctx, 412, 17, 12, 6, 3, C.white);
    fillRound(ctx, 430, 17, 30, 6, 3, 'rgba(255,255,255,0.7)');

    /* the hero banner: a saturated blue field with the offer */
    ctx.fillStyle = C.accent;
    ctx.fillRect(16, 52, w - 32, 76);
    // a lighter panel inside, holding the headline
    fillRound(ctx, 32, 68, 168, 13, 6.5, 'rgba(255,255,255,0.92)');
    fillRound(ctx, 32, 88, 128, 18, 9, C.white);
    fillRound(ctx, 32, 112, 96, 8, 4, 'rgba(255,255,255,0.5)');
    // a button on the banner
    fillRound(ctx, 216, 88, 52, 20, 10, 'rgba(255,255,255,0.2)');
    fillRound(ctx, 224, 95, 36, 6, 3, C.white);
    // the product on the banner's right: a bottle, drawn in white on blue
    fillRound(ctx, 424, 64, 12, 12, 5, 'rgba(255,255,255,0.55)');
    fillRound(ctx, 414, 74, 32, 44, 11, C.white);
    fillRound(ctx, 422, 84, 16, 14, 6, C.accent);
    fillRound(ctx, 452, 96, 34, 10, 5, 'rgba(255,255,255,0.55)');

    /* the product grid: three cards on the pale page */
    const cardX = [14, 186, 358];
    for (let i = 0; i < cardX.length; i++) {
      const x = cardX[i];
      ctx.fillStyle = 'rgba(51,65,90,0.10)';
      fillRound(ctx, x + 1, 145, 140, 134, 10, 'rgba(51,65,90,0.10)');
      fillRound(ctx, x, 143, 140, 132, 10, C.white);
      // photo block
      fillRound(ctx, x + 10, 152, 120, 58, 7, C.paleBlue);
      // a product silhouette in the photo
      if (i === 0) {
        fillRound(ctx, x + 56, 162, 12, 9, 4, C.midBlue);
        fillRound(ctx, x + 50, 170, 24, 32, 8, C.accent);
      } else if (i === 1) {
        fillRound(ctx, x + 48, 170, 44, 32, 7, C.midBlue);
        fillRound(ctx, x + 58, 178, 24, 12, 5, C.paleBlue);
      } else {
        ctx.fillStyle = C.midBlue;
        ctx.beginPath();
        ctx.arc(x + 70, 181, 17, 0, Math.PI * 2);
        ctx.fill();
      }
      // title and, at the bottom, the price
      fillRound(ctx, x + 10, 218, 92, 7, 3.5, C.ink);
      fillRound(ctx, x + 10, 231, 62, 6, 3, C.pencil);
      fillRound(ctx, x + 10, 248, 48, 14, 7, C.accent);
      fillRound(ctx, x + 68, 248, 26, 14, 7, C.paleBlue);
    }
  });
}

/** The page during startup: a quiet loading state, not a blank. */
function bootTexture(): THREE.Texture {
  return makeCanvasTexture('laptop:boot', TEX_W, TEX_H, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#F4F7FF');
    g.addColorStop(1, '#E4EBFF');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // a soft blue disc with the brand mark
    ctx.fillStyle = 'rgba(43,69,212,0.10)';
    ctx.beginPath();
    ctx.arc(w / 2, h / 2 - 14, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = C.accent;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2 - 14, 17, 0, Math.PI * 2);
    ctx.fill();
    // a progress line under it
    fillRound(ctx, w / 2 - 62, h / 2 + 56, 124, 6, 3, C.paleBlue);
    fillRound(ctx, w / 2 - 62, h / 2 + 56, 56, 6, 3, C.accent);
  });
}

/** A mouse pointer, drawn as a small arrow, for the cursor on the screen. */
function arrowShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(0, -0.042);
  s.lineTo(0.011, -0.032);
  s.lineTo(0.019, -0.048);
  s.lineTo(0.026, -0.045);
  s.lineTo(0.018, -0.029);
  s.lineTo(0.031, -0.029);
  s.closePath();
  return s;
}

const spec: ModuleSpec = {
  key: 'laptop',
  x: 3.1,
  z: -0.4,
  padW: 1.55,
  padD: 1.25,
  h: 1.15,
  build(k) {
    const root = new THREE.Group();
    const parts: Part[] = [];

    const g = new THREE.Group();
    g.rotation.y = FACE - 0.3;
    g.position.z = -0.03;
    g.scale.setScalar(0.93);
    root.add(g);

    /** register a piece and put it in the group */
    const add = (o: THREE.Object3D, at: number, kind: Part['kind'], detail = false): THREE.Object3D => {
      if (detail && o instanceof THREE.Mesh) k.detail(o);
      g.add(o);
      parts.push({ obj: o, at, kind });
      return o;
    };

    /* ── the deck ─────────────────────────────────────────────────────── */

    // the chassis, a thin aluminium slab with a white top
    const chassis = k.box(1.3, 0.026, 0.86, k.mats.metal, 0.05);
    add(chassis, 0.05, 'grow');
    const deck = k.box(1.26, 0.032, 0.82, k.mats.white, 0.04);
    deck.position.y = 0.026;
    add(deck, 0.18, 'grow');

    // the deck's edges: a slim open notch at the front, for a finger
    const notch = k.detail(k.box(0.2, 0.012, 0.03, k.mats.recess, 0.006));
    notch.position.set(0, 0.028, 0.4);
    add(notch, 0.5, 'pop', true);

    // rubber feet, just visible under the back corners
    for (const sx of [-1, 1]) {
      const foot = k.detail(k.disc(0.028, 0, 0.012, k.mats.ink, 0.004, 16));
      foot.position.set(0.5 * sx, 0.0, -0.34);
      add(foot, 0.42, 'pop', true);
    }

    /* ── the keyboard well: a dark recess, then rows of keys ──────────── */

    // the keyboard well: a darker floor laid into the deck, with a pale rim
    // around it, so the keys sit in a pocket rather than on a tray
    const well = k.detail(k.box(0.98, 0.004, 0.44, k.mats.recess, 0.02));
    well.position.set(0, 0.058, -0.12);
    add(well, 0.34, 'pop', true);
    const rim = k.frame(1.02, 0.48, 0.018, 0.01, k.mats.pale, 0.04, 0.002);
    rim.rotation.x = -Math.PI / 2;
    rim.position.set(0, 0.0615, -0.12);
    add(rim, 0.4, 'pop', true);

    // the keyboard: five rows of separate keycaps in a shallow well, so the
    // grid reads as keys rather than as bars at hero size
    const keyRows = [
      { z: -0.294, w: 0.9, n: 7 },
      { z: -0.238, w: 0.9, n: 7 },
      { z: -0.182, w: 0.88, n: 7 },
      { z: -0.126, w: 0.86, n: 7 },
    ];
    const gapX = 0.014;
    for (let r = 0; r < keyRows.length; r++) {
      const row = keyRows[r];
      const capW = (row.w - gapX * (row.n - 1)) / row.n;
      for (let i = 0; i < row.n; i++) {
        const key = k.box(capW, 0.016, 0.04, k.mats.offwhite, 0.006);
        key.position.set(-row.w / 2 + capW / 2 + i * (capW + gapX), 0.062, row.z);
        add(key, 0.46 + r * 0.045 + i * 0.004, 'pop', true);
      }
    }
    // the bottom row, split around a wide space bar
    const bottom: Array<[number, number, number]> = [
      [0.17, -0.35, -0.07],
      [0.44, 0.0, -0.07],
      [0.2, 0.32, -0.07],
    ];
    for (let i = 0; i < bottom.length; i++) {
      const [w, x, z] = bottom[i];
      const key = k.box(w, 0.016, 0.04, k.mats.offwhite, 0.006);
      key.position.set(x, 0.062, z);
      add(key, 0.68 + i * 0.03, 'pop', true);
    }

    /* ── the trackpad: a well, a glass surface, a hairline ───────────── */

    const padWell = k.plate(0.42, 0.28, 0.008, k.mats.recess, 0.05, 0.002);
    padWell.position.set(0, 0.056, 0.205);
    add(padWell, 0.5, 'pop', true);
    const pad = k.plate(0.37, 0.24, 0.012, k.mats.pale, 0.045, 0.004);
    pad.position.set(0, 0.06, 0.205);
    add(pad, 0.62, 'pop', true);

    // speaker slots either side of the keyboard
    for (const sx of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const slot = k.detail(k.box(0.012, 0.004, 0.14, k.mats.ink, 0.002));
        slot.position.set((0.53 + i * 0.022) * sx, 0.059, -0.13);
        add(slot, 0.8 + i * 0.02, 'pop', true);
      }
    }

    /* ── the hinge: a barrel across the back, with dark end caps ─────── */

    const hinge = k.detail(k.cyl(0.026, 1.0, k.mats.metal, 28));
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(0.5, 0.038, -0.415);
    add(hinge, 0.44, 'pop', true);
    for (const sx of [-1, 1]) {
      const cap = k.detail(k.disc(0.03, 0, 0.016, k.mats.blueDeep, 0.004, 20));
      cap.rotation.z = Math.PI / 2;
      cap.position.set(0.5 * sx, 0.038, -0.415);
      add(cap, 0.56, 'pop', true);
    }

    /* ── the lid ─────────────────────────────────────────────────────── */

    const lid = new THREE.Group();
    lid.position.set(0, 0.055, -0.4);
    lid.rotation.x = -LID_TILT;
    g.add(lid);
    parts.push({ obj: lid, at: 0.3, kind: 'grow' });

    // the shell: a brushed back panel with a white inner face
    const shell = k.box(1.28, 0.82, 0.032, k.mats.metal, 0.045);
    lid.add(shell);
    const inner = k.detail(k.box(1.22, 0.78, 0.014, k.mats.white, 0.04));
    inner.position.set(0, 0.02, 0.026);
    lid.add(inner);

    // the bezel, a dark plate just proud of the inner face
    const bezel = k.slab(1.2, 0.76, 0.012, k.mats.ink, 0.04, 0.003);
    bezel.position.set(0, 0.41, 0.041);
    lid.add(bezel);
    parts.push({ obj: bezel, at: 0.62, kind: 'pop' });

    // the display, and a light glass over it
    const scr = new THREE.Mesh(k.planeGeo(SCREEN_W, SCREEN_H), k.mats.screen(bootTexture(), 0.95));
    scr.position.set(0, 0.41, 0.0485);
    lid.add(scr);
    parts.push({ obj: scr, at: 0.78, kind: 'pop' });

    const glassMat = k.mats.glass.clone() as THREE.MeshPhysicalMaterial;
    glassMat.opacity = 0.1;
    const glass = new THREE.Mesh(k.slabGeo(1.16, 0.71, 0.006, 0.04, 0.002), glassMat);
    glass.position.set(0, 0.41, 0.0535);
    lid.add(glass);
    parts.push({ obj: glass, at: 1.0, kind: 'pop' });

    // the camera dot in the top bezel
    const cam = k.detail(new THREE.Mesh(new THREE.CircleGeometry(0.009, 16), k.mats.ink));
    cam.position.set(0, 0.818, 0.0482);
    lid.add(cam);
    parts.push({ obj: cam, at: 1.05, kind: 'pop' });

    // the highlight over the product that was added: sized to a card in the
    // grid, placed from the texture's own coordinates (512 x 300)
    const hiMat = new THREE.MeshBasicMaterial({
      color: C.accent,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    });
    const hi = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.265), hiMat);
    hi.position.z = 0.052;
    lid.add(hi);

    // the cursor: a small pointer that moves to the card as it is added
    const cursor = new THREE.Group();
    const pointer = k.detail(k.extrude('laptop:cursor', arrowShape(), 0.006, k.mats.ink, 0.001));
    cursor.add(pointer);
    cursor.position.set(0.33, 0.292, 0.056);
    lid.add(cursor);
    parts.push({ obj: cursor, at: 1.12, kind: 'pop' });

    /* ── the floating cart card ──────────────────────────────────────── */

    const card = new THREE.Group();
    // beside the lid's right edge at mid-height: clear of the deck and the
    // screen from the hero's camera, and still inside the pad
    card.position.set(0.66, 0.55, -0.64);
    card.rotation.set(-0.06, FACE, 0);
    card.scale.setScalar(0.66);
    root.add(card);

    const cardBody = k.detail(k.slab(0.36, 0.3, 0.03, k.mats.white, 0.05, 0.005));
    card.add(cardBody);
    // a blue header strip, so the card reads as a panel, not a business card
    const cardHead = k.detail(k.slab(0.36, 0.05, 0.032, k.mats.blue, 0.025, 0.004));
    cardHead.position.y = 0.125;
    card.add(cardHead);
    const cardHeadBar = k.detail(k.slab(0.13, 0.012, 0.006, k.mats.white, 0.006, 0.001));
    cardHeadBar.position.set(-0.085, 0.125, 0.018);
    card.add(cardHeadBar);

    // a small cart glyph on the left: a basket, a handle, two wheels
    const cartGlyph = new THREE.Group();
    cartGlyph.position.set(-0.115, 0.05, 0.02);
    const basket = k.detail(k.slab(0.088, 0.056, 0.01, k.mats.blue, 0.012, 0.002));
    basket.position.y = -0.006;
    cartGlyph.add(basket);
    const handle = k.detail(k.slab(0.052, 0.008, 0.01, k.mats.blue, 0.004, 0.001));
    handle.position.set(-0.026, 0.032, 0);
    handle.rotation.z = 0.5;
    cartGlyph.add(handle);
    for (const sx of [-0.026, 0.026]) {
      const wheel = k.detail(new THREE.Mesh(new THREE.CircleGeometry(0.012, 14), k.mats.blue));
      wheel.position.set(sx, -0.044, 0);
      cartGlyph.add(wheel);
    }
    card.add(cartGlyph);

    // title, then two text lines: the order summary
    const t1 = k.detail(k.slab(0.09, 0.012, 0.008, k.mats.ink, 0.005, 0.001));
    t1.position.set(0.075, 0.072, 0.02);
    card.add(t1);
    const t2 = k.detail(k.slab(0.12, 0.008, 0.008, k.mats.recess, 0.004, 0.001));
    t2.position.set(0.06, 0.05, 0.02);
    card.add(t2);
    const t3 = k.detail(k.slab(0.075, 0.008, 0.008, k.mats.recess, 0.004, 0.001));
    t3.position.set(0.037, 0.034, 0.02);
    card.add(t3);
    // the total, an accent bar with its own underline
    const total = k.detail(k.slab(0.1, 0.015, 0.008, k.mats.blue, 0.007, 0.001));
    total.position.set(0.065, -0.014, 0.02);
    card.add(total);
    // a rule between the lines and the total
    const rule = k.detail(k.slab(0.28, 0.004, 0.006, k.mats.recess, 0.002, 0.001));
    rule.position.set(0, 0.004, 0.019);
    card.add(rule);

    // capacity dots: one lights per order taken
    const dots: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const dot = k.detail(new THREE.Mesh(new THREE.CircleGeometry(0.012, 16), k.mats.pale));
      dot.position.set(-0.03 + i * 0.036, -0.1, 0.02);
      card.add(dot);
      dots.push(dot);
    }
    // the count badge at the top corner
    const count = new THREE.Group();
    count.position.set(0.155, 0.135, 0.024);
    const countRim = k.detail(new THREE.Mesh(new THREE.CircleGeometry(0.04, 20), k.mats.white));
    count.add(countRim);
    const countDisc = k.detail(new THREE.Mesh(new THREE.CircleGeometry(0.029, 20), k.mats.blue));
    countDisc.position.z = 0.003;
    count.add(countDisc);
    const countBar = k.detail(k.slab(0.022, 0.006, 0.006, k.mats.white, 0.003, 0.001));
    countBar.position.z = 0.006;
    count.add(countBar);
    card.add(count);
    parts.push({ obj: card, at: 0.9, kind: 'drop' });

    /* ── behaviour ────────────────────────────────────────────────────── */

    // the three grid cards, in the lid's own coordinates (the texture is 512 x 300)
    const cardX = [-0.343, 0, 0.343];
    const CARD_Y = 0.292;
    let added = 0; // how many orders the cart has taken
    let lift = -1; // the highlight's pulse, 0 -> 1
    let cursorTo = 0; // 0 -> 1 as the cursor reaches the new card

    return {
      root,
      parts,
      // the screen's material is swapped, the highlight and cursor move, the card drifts, the dots change material
      dynamic: [scr, hi, cursor, card, ...dots],
      activate() {
        scr.material = k.mats.screen(shopTexture(), 0.9);
      },
      receive() {
        added += 1;
        // the newest card lights, the cursor lands on it, and the cart counts it
        hi.position.set(cardX[Math.max(0, added - 1) % 3], CARD_Y, 0.052);
        lift = 0;
        cursorTo = 0;
        for (let i = 0; i < dots.length; i++) dots[i].material = i < Math.min(4, added) ? k.mats.blue : k.mats.pale;
        count.scale.setScalar(0.001);
      },
      tick(dt, t, s) {
        if (!s.settled) return;

        // the highlight fades out over the beat after the order
        if (lift >= 0) {
          lift = Math.min(1, lift + dt / 0.75);
          hiMat.opacity = Math.sin(lift * Math.PI) * 0.3;
          if (lift >= 1) {
            lift = -1;
            hiMat.opacity = 0;
          }
        }

        // the cursor travels to the card that was just added, and rests there
        if (cursorTo < 1) {
          cursorTo = Math.min(1, cursorTo + dt / 0.5);
          const u = cursorTo * cursorTo * (3 - 2 * cursorTo);
          // before the first order, `added` is 0: park on the first card, not index -1
          cursor.position.x = cardX[Math.max(0, added - 1) % 3] + 0.06 + (1 - u) * 0.18;
          cursor.position.y = CARD_Y - 0.055 + (1 - u) * 0.1;
        }

        // the count badge springs in
        const cs = count.scale.x;
        if (cs < 1) {
          const next = cs + (1 - cs) * (1 - Math.exp(-14 * dt)) + dt * 1.6;
          count.scale.setScalar(Math.min(1, next));
        }

        // and the card drifts, slowly, as a live panel would
        card.position.y = 0.55 + Math.sin(t * 1.05) * 0.008;
        card.rotation.y = FACE + Math.sin(t * 0.7) * 0.06;
      },
    };
  },
};

export default spec;

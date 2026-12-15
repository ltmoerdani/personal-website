import * as THREE from 'three';
import { FACE, type Kit, type ModuleSpec, type Part } from '../kit';
import { C, fillRound, makeCanvasTexture } from '../screens';

/*
 * the phone: customers order by chat.
 *
 * A phone propped in a small charging dock, leaning back so its face meets the
 * camera. The stand is a weighted base with a tilted spine and a metal hinge
 * roll at its top; the phone has a brushed band around its edge, a dark bezel,
 * a glass pane over the screen, and its conversation is the active thing:
 * a customer writes, the shop types, answers, and the badge pops.
 *
 *   big      the dock base, the phone body, the lit screen
 *   medium   the spine and its hinge, the metal band, the bezel, side keys,
 *            the chat layout (header, thread, input bar)
 *   small    the typing dots, the badge, the camera punch-hole, the dock LED
 */

const TILT = 0.2; // the phone leans back this far, radians
const PAPER = 0.0485; // the screen's z offset inside the phone body
const SCREEN_W = 0.61;
const SCREEN_H = 1.19;

/** A capsule bar: the text-line placeholder inside a bubble. */
function lineBar(k: Kit, w: number, mat: THREE.Material): THREE.Mesh {
  return k.detail(k.slab(w, 0.022, 0.006, mat, 0.011, 0.002));
}

/* ── screen drawings ───────────────────────────────────────────────────── */

/** The thread: header, date chip, settled messages, the input bar. */
function chatTexture(): THREE.Texture {
  return makeCanvasTexture('phone:chat', 256, 440, (ctx, w, h) => {
    ctx.fillStyle = '#F3F6FF';
    ctx.fillRect(0, 0, w, h);

    /* header */
    ctx.fillStyle = C.accent;
    ctx.fillRect(0, 0, w, 92);
    // status bar: signal, time, battery
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    fillRound(ctx, 16, 11, 30, 7, 3.5, 'rgba(255,255,255,0.9)');
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(194 + i * 14, 14.5, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    // avatar: a white disc with the shop's mark cut into it
    ctx.fillStyle = C.white;
    ctx.beginPath();
    ctx.arc(36, 57, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = C.accent;
    ctx.beginPath();
    ctx.arc(36, 51, 6, 0, Math.PI * 2);
    ctx.fill();
    fillRound(ctx, 28, 57, 16, 8, 4, C.accent);
    // name, and the "online" line under it
    fillRound(ctx, 62, 43, 66, 11, 5.5, C.white);
    fillRound(ctx, 76, 62, 50, 7, 3.5, 'rgba(255,255,255,0.72)');
    ctx.beginPath();
    ctx.arc(68, 65.5, 3.4, 0, Math.PI * 2);
    ctx.fill();
    // call and menu buttons
    for (const x of [202, 231]) {
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath();
      ctx.arc(x, 57, 9.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // date chip
    fillRound(ctx, 92, 104, 72, 14, 7, 'rgba(43,69,212,0.14)');

    /* messages that have settled: solid cards on the thread, a soft shadow
       under each so they sit above the paper */
    const drawn = (x: number, y: number, bw: number, bh: number, mine: boolean) => {
      ctx.fillStyle = 'rgba(51,65,90,0.12)';
      roundBubble(ctx, x + 1.5, y + 2.5, bw, bh, bh / 2.4);
      ctx.fill();
      ctx.fillStyle = mine ? C.accent : C.paleBlue;
      roundBubble(ctx, x, y, bw, bh, bh / 2.4);
      ctx.fill();
      const ink = mine ? 'rgba(255,255,255,0.82)' : C.midBlue;
      fillRound(ctx, x + 12, y + bh * 0.3, bw - 24, 6, 3, ink);
      fillRound(ctx, x + 12, y + bh * 0.58, (bw - 24) * 0.55, 6, 3, ink);
    };
    drawn(20, 122, 116, 28, false);
    drawn(118, 158, 104, 26, true);

    // a message that carries a product: a thumbnail, its lines, a price pill
    ctx.fillStyle = 'rgba(51,65,90,0.12)';
    roundBubble(ctx, 21.5, 200.5, 158, 82, 14);
    ctx.fill();
    ctx.fillStyle = C.paleBlue;
    roundBubble(ctx, 20, 198, 158, 82, 14);
    ctx.fill();
    fillRound(ctx, 30, 208, 50, 50, 10, C.white);
    // the product inside the thumbnail: a simple bottle silhouette
    fillRound(ctx, 47, 216, 16, 7, 3.5, C.midBlue);
    fillRound(ctx, 43, 221, 24, 30, 7, C.accent);
    fillRound(ctx, 48, 229, 14, 9, 4.5, 'rgba(255,255,255,0.8)');
    fillRound(ctx, 90, 217, 70, 6, 3, C.midBlue);
    fillRound(ctx, 90, 229, 52, 6, 3, C.midBlue);
    fillRound(ctx, 90, 243, 34, 10, 5, C.accent);

    /* the input bar: a field, a plus, a blue send disc */
    const barY = h - 58;
    fillRound(ctx, 14, barY, 162, 42, 21, C.white);
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(51,65,90,0.14)';
    roundBubble(ctx, 14, barY, 162, 42, 21);
    ctx.stroke();
    fillRound(ctx, 30, barY + 17, 56, 8, 4, C.pencil);
    ctx.fillStyle = C.paleBlue;
    ctx.beginPath();
    ctx.arc(192, barY + 21, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = C.accent;
    ctx.beginPath();
    ctx.arc(223, barY + 21, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = C.white;
    ctx.beginPath();
    ctx.moveTo(215, barY + 13);
    ctx.lineTo(232, barY + 21);
    ctx.lineTo(215, barY + 29);
    ctx.closePath();
    ctx.fill();

    // the home indicator
    fillRound(ctx, 108, h - 11, 40, 4, 2, C.pencil);
  });
}

/** The lock screen shown before the module wakes: time, date, a soft mark. */
function lockTexture(): THREE.Texture {
  return makeCanvasTexture('phone:lock', 256, 440, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#F2F5FF');
    g.addColorStop(1, C.screen);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    fillRound(ctx, 16, 12, 34, 7, 3.5, C.pencil);
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = C.pencil;
      ctx.beginPath();
      ctx.arc(198 + i * 15, 15, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // the clock
    fillRound(ctx, 78, 112, 100, 26, 13, C.paleBlue);
    fillRound(ctx, 96, 150, 64, 9, 4.5, C.pencil);

    // a quiet blue mark low on the screen
    ctx.fillStyle = 'rgba(43,69,212,0.08)';
    ctx.beginPath();
    ctx.arc(w / 2, 300, 56, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = C.accent;
    ctx.beginPath();
    ctx.arc(w / 2, 300, 16, 0, Math.PI * 2);
    ctx.fill();

    // unlock bar
    fillRound(ctx, 98, h - 40, 60, 6, 3, C.midBlue);
    fillRound(ctx, 108, h - 12, 40, 4, 2, C.pencil);
  });
}

/** A bubble's rounded corners, with the radius capped for small sizes. */
function roundBubble(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.arcTo(x + w, y, x + w, y + rr, rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.arcTo(x + w, y + h, x + w - rr, y + h, rr);
  ctx.lineTo(x + rr, y + h);
  ctx.arcTo(x, y + h, x, y + h - rr, rr);
  ctx.lineTo(x, y + rr);
  ctx.arcTo(x, y, x + rr, y, rr);
  ctx.closePath();
}

const spec: ModuleSpec = {
  key: 'phone',
  x: -0.8,
  z: 2.9,
  padW: 1.3,
  padD: 1.3,
  h: 1.55,
  build(k) {
    const root = new THREE.Group();
    const parts: Part[] = [];

    /* ── the dock ─────────────────────────────────────────────────────── */

    const dock = new THREE.Group();
    dock.rotation.y = FACE;
    dock.position.z = 0.04;
    root.add(dock);

    const foot = k.plate(0.82, 0.56, 0.075, k.mats.offwhite, 0.2, 0.012);
    dock.add(foot);
    parts.push({ obj: foot, at: 0.05, kind: 'grow' });

    // a lighter deck set into the base, with a recessed pad at its centre
    const footTop = k.plate(0.72, 0.46, 0.022, k.mats.white, 0.17, 0.008);
    footTop.position.y = 0.075;
    dock.add(footTop);
    parts.push({ obj: footTop, at: 0.2, kind: 'pop' });
    const inlay = k.detail(k.plate(0.60, 0.34, 0.006, k.mats.recess, 0.14, 0.002));
    inlay.position.y = 0.097;
    dock.add(inlay);
    parts.push({ obj: inlay, at: 0.32, kind: 'pop' });

    // the yoke: two brackets that rise from the base and grip the phone's foot
    for (const sx of [-1, 1]) {
      const arm = k.box(0.048, 0.26, 0.26, k.mats.offwhite, 0.022);
      arm.position.set(0.4 * sx, 0.07, -0.035);
      arm.rotation.x = -TILT;
      dock.add(arm);
      parts.push({ obj: arm, at: 0.36, kind: 'grow' });
      // a metal pivot disc on the outer face: the phone turns here
      const pin = k.detail(k.disc(0.058, 0, 0.014, k.mats.metal, 0.006, 30));
      pin.rotation.z = Math.PI / 2;
      pin.position.set(0.4 * sx + 0.024 * sx, 0.243, -0.012);
      dock.add(pin);
      parts.push({ obj: pin, at: 0.78, kind: 'pop' });
      // its darker centre, so the joint reads as a joint
      const cap = k.detail(k.disc(0.024, 0, 0.02, k.mats.blueDeep, 0.005, 20));
      cap.rotation.z = Math.PI / 2;
      cap.position.set(0.4 * sx + 0.026 * sx, 0.243, -0.012);
      dock.add(cap);
      parts.push({ obj: cap, at: 0.88, kind: 'pop' });
    }

    // the cradle the phone rests in, between the arms
    const cradle = k.box(0.62, 0.045, 0.19, k.mats.pale, 0.02);
    cradle.position.set(0, 0.1, 0.02);
    cradle.rotation.x = -TILT;
    dock.add(cradle);
    parts.push({ obj: cradle, at: 0.5, kind: 'grow' });

    // a blue bar let into the front edge of the base, the dock's one accent
    const edge = k.detail(k.box(0.2, 0.024, 0.014, k.mats.blue, 0.006));
    edge.position.set(0.1, 0.03, 0.278);
    dock.add(edge);
    parts.push({ obj: edge, at: 0.6, kind: 'pop' });

    // the status LED, cloned so it can breathe
    const ledMat = k.mats.glow.clone();
    const led = k.detail(k.sphere(0.011, ledMat, 16));
    led.position.set(-0.2, 0.108, 0.15);
    dock.add(led);
    parts.push({ obj: led, at: 0.7, kind: 'pop' });

    /* ── the phone ────────────────────────────────────────────────────── */

    const phone = new THREE.Group();
    phone.position.set(0, 0.135, 0.03);
    phone.rotation.x = -TILT;
    phone.scale.setScalar(1.06);
    dock.add(phone);

    // the hinge: a brushed barrel running between the yoke's pins, under the screen
    // (the cylinder is built along +y, so rotating it lays it along x)
    const hinge = k.detail(k.cyl(0.032, 0.72, k.mats.metal, 24));
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(0.36, 0.028, -0.052);
    phone.add(hinge);
    parts.push({ obj: hinge, at: 0.62, kind: 'pop' });

    // body: a brushed metal chassis, so its rim reads as a band
    const body = k.box(0.7, 1.3, 0.07, k.mats.metal, 0.065);
    phone.add(body);
    parts.push({ obj: body, at: 0.4, kind: 'grow' });

    // the back cover, just inside the band
    const back = k.detail(k.slab(0.664, 1.264, 0.012, k.mats.white, 0.055, 0.004));
    back.position.set(0, 0.65, -0.035);
    phone.add(back);

    // the bezel: a dark plate let into the front
    const bezel = k.slab(0.664, 1.264, 0.014, k.mats.ink, 0.055, 0.004);
    bezel.position.set(0, 0.65, 0.041);
    phone.add(bezel);
    parts.push({ obj: bezel, at: 0.55, kind: 'pop' });

    // the display sits just proud of the bezel, then the glass over it
    const screenGeo = k.planeGeo(SCREEN_W, SCREEN_H);
    const scr = new THREE.Mesh(screenGeo, k.mats.screen(lockTexture(), 0.9));
    scr.position.set(0, 0.65, 0.0488);
    phone.add(scr);
    parts.push({ obj: scr, at: 0.7, kind: 'pop' });

    // the glass: a light pane that catches the studio's reflection without fogging the UI
    const glassMat = k.mats.glass.clone() as THREE.MeshPhysicalMaterial;
    glassMat.opacity = 0.12;
    const glass = new THREE.Mesh(k.slabGeo(0.638, 1.238, 0.006, 0.05, 0.002), glassMat);
    glass.position.set(0, 0.65, 0.0545);
    phone.add(glass);
    parts.push({ obj: glass, at: 0.95, kind: 'pop' });

    // the camera punch-hole, and a speaker slit in the lower bezel
    const hole = k.detail(new THREE.Mesh(new THREE.CircleGeometry(0.013, 20), k.mats.ink));
    hole.position.set(0, 1.196, 0.0492);
    phone.add(hole);
    parts.push({ obj: hole, at: 1.05, kind: 'pop' });
    const slit = k.detail(k.box(0.085, 0.008, 0.006, k.mats.ink, 0.003));
    slit.position.set(0, 0.031, 0.0496);
    phone.add(slit);
    parts.push({ obj: slit, at: 1.1, kind: 'pop' });

    // the keys, on the edge that faces the viewer
    const key = (y: number, h: number) => {
      const m = k.detail(k.box(0.014, h, 0.034, k.mats.metal, 0.006));
      m.position.set(0.351, y, 0);
      phone.add(m);
      return m;
    };
    const vol = key(0.78, 0.11);
    const pwr = key(0.95, 0.15);
    parts.push({ obj: vol, at: 1.15, kind: 'pop' });
    parts.push({ obj: pwr, at: 1.2, kind: 'pop' });

    /* ── the live thread: bubbles that arrive ─────────────────────────── */

    // a caret under the inner corner, so a bubble reads as a message
    const tailShape = (dir: number) => {
      const s = new THREE.Shape();
      s.moveTo(0, 0);
      s.lineTo(0.052 * dir, 0);
      s.lineTo(0, -0.042);
      s.closePath();
      return s;
    };

    const bubbleMesh = (w: number, h: number, mine: boolean) => {
      const g = new THREE.Group();
      const face = k.detail(k.slab(w, h, 0.008, mine ? k.mats.blue : k.mats.white, h * 0.36, 0.003));
      g.add(face);
      const tail = k.detail(
        k.extrude(mine ? 'phone:tail-r' : 'phone:tail-l', tailShape(mine ? 1 : -1), 0.008, mine ? k.mats.blue : k.mats.white, 0.002),
      );
      tail.position.set(mine ? w / 2 - 0.06 : -w / 2 + 0.06, -h / 2 + 0.012, 0);
      g.add(tail);
      // two text lines, inset from the bubble's edge
      const ink = mine ? k.mats.pale : k.mats.recess;
      for (let i = 0; i < 2; i++) {
        const bar = lineBar(k, (w - 0.06) * (i === 0 ? 1 : 0.58), ink);
        bar.position.set(0, i === 0 ? h * 0.16 : -h * 0.16, 0.006);
        g.add(bar);
      }
      g.visible = false;
      return g;
    };

    const incoming = bubbleMesh(0.4, 0.12, false);
    incoming.position.set(-0.075, 0.44, PAPER);
    phone.add(incoming);
    const reply = bubbleMesh(0.3, 0.095, true);
    reply.position.set(0.128, 0.325, PAPER);
    phone.add(reply);

    // the typing indicator: a small bubble with three dots
    const typing = new THREE.Group();
    const typingFace = k.detail(k.slab(0.17, 0.072, 0.008, k.mats.white, 0.032, 0.003));
    typing.add(typingFace);
    const dots: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const d = k.detail(k.sphere(0.0125, k.mats.soft, 12));
      d.position.set(-0.042 + i * 0.042, 0, 0.008);
      typing.add(d);
      dots.push(d);
    }
    typing.position.set(0.19, 0.325, PAPER);
    typing.visible = false;
    phone.add(typing);

    /* ── the badge: a small blue count pinned to the phone's corner ───── */

    const badge = new THREE.Group();
    // a white rim so the badge separates from the bezel behind it
    const badgeRim = k.detail(new THREE.Mesh(new THREE.CircleGeometry(0.048, 24), k.mats.white));
    badge.add(badgeRim);
    const badgeDisc = k.detail(new THREE.Mesh(new THREE.CircleGeometry(0.034, 24), k.mats.blue));
    badgeDisc.position.z = 0.004;
    badge.add(badgeDisc);
    // a white dash inside it, the count
    const badgeBar = k.detail(k.slab(0.026, 0.007, 0.006, k.mats.white, 0.0035, 0.001));
    badgeBar.position.z = 0.007;
    badge.add(badgeBar);
    badge.position.set(0.312, 1.222, 0.055);
    badge.scale.setScalar(0.001);
    phone.add(badge);

    /* ── behaviour ────────────────────────────────────────────────────── */

    let replyAt = -1; // when the shop's answer lands; -1 = nothing pending
    let pop = 0; // the customer's arrival spring, 1 -> 0
    let badgeT = -1; // the badge's pop, 0 -> 1

    return {
      root,
      parts,
      // the screen's material is swapped; the two bubbles, the typing indicator and the badge appear and move
      dynamic: [scr, incoming, reply, typing, badge],
      activate() {
        scr.material = k.mats.screen(chatTexture(), 0.62);
        badge.scale.setScalar(1);
      },
      receive(t) {
        // a customer writes; the shop reads, types, then answers
        reply.visible = false;
        incoming.visible = true;
        incoming.scale.setScalar(0.001);
        pop = 1;
        replyAt = t + 1.15;
      },
      tick(dt, t, s) {
        if (!s.settled) return;

        // the dock's LED breathes, slowly
        ledMat.emissiveIntensity = 1.1 + Math.sin(t * 1.5) * 0.45;

        // the customer's message springs in
        if (pop > 0) {
          pop = Math.max(0, pop - dt * 3.4);
          const u = 1 - pop;
          incoming.scale.setScalar(Math.max(0.001, 1 + 2.4 * Math.pow(u - 1, 3) + 1.4 * Math.pow(u - 1, 2)));
        }

        // the typing dots, just before the answer
        const waiting = replyAt > 0;
        typing.visible = waiting && t > replyAt - 0.72;
        if (typing.visible) {
          for (let i = 0; i < dots.length; i++) {
            const a = Math.max(0, Math.sin(t * 7 - i * 0.9));
            dots[i].position.y = a * 0.013;
            dots[i].scale.setScalar(0.82 + a * 0.3);
          }
        }

        // the answer lands, and the badge pops
        if (waiting && t >= replyAt) {
          replyAt = -1;
          typing.visible = false;
          reply.visible = true;
          badgeT = 0;
        }
        if (badgeT >= 0) {
          badgeT = Math.min(1, badgeT + dt / 0.55);
          const b = 1 + 2.2 * Math.pow(badgeT - 1, 3) + 1.2 * Math.pow(badgeT - 1, 2);
          badge.scale.setScalar(Math.max(0.001, b));
          if (badgeT >= 1) badge.scale.setScalar(1);
        }
      },
    };
  },
};

export default spec;

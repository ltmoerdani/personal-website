import * as THREE from 'three';
import { FACE, type ModuleSpec, type Part, type PartKind } from '../kit';
import { C, fillRound, makeCanvasTexture } from '../screens';

/* printer: reports, printed and stacked.
   A desktop printer: a rounded body on small feet, a separate top cover with a
   seam, an output slot with a lip and a tray carrying the stack, a sloped
   console with a small display, and blank paper standing in the rear input
   tray. On an event a sheet rises out of the slot and is laid on the stack. */

const TAU = Math.PI * 2;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOut = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const damp = (a: number, b: number, rate: number, dt: number) => a + (b - a) * (1 - Math.exp(-rate * dt));

/** The printed report: header mark, text lines, a bar chart and a total. */
function reportTexture(): THREE.Texture {
  return makeCanvasTexture('printer-report', 256, 168, (ctx, w, h) => {
    ctx.fillStyle = C.white;
    ctx.fillRect(0, 0, w, h);
    const m = w * 0.08;
    fillRound(ctx, m, h * 0.1, w * 0.09, h * 0.12, h * 0.03, C.accent);
    fillRound(ctx, m + w * 0.12, h * 0.115, w * 0.26, h * 0.08, h * 0.03, C.ink);
    fillRound(ctx, m, h * 0.32, w * 0.46, h * 0.055, h * 0.027, C.pencil);
    fillRound(ctx, m, h * 0.44, w * 0.4, h * 0.055, h * 0.027, C.pencil);
    fillRound(ctx, m, h * 0.56, w * 0.44, h * 0.055, h * 0.027, C.pencil);
    fillRound(ctx, m, h * 0.68, w * 0.26, h * 0.055, h * 0.027, C.pencil);
    const bars = [0.35, 0.55, 0.44, 0.8];
    const bw = w * 0.065;
    const gap = w * 0.028;
    let x = w - m - (bw * bars.length + gap * (bars.length - 1));
    for (let i = 0; i < bars.length; i++) {
      const bh = h * 0.4 * bars[i];
      fillRound(ctx, x, h * 0.64 - bh, bw, bh, bw * 0.3, i === bars.length - 1 ? C.accent : C.paleBlue);
      x += bw + gap;
    }
    fillRound(ctx, w - m - w * 0.32, h * 0.78, w * 0.32, h * 0.075, h * 0.037, C.accent);
  });
}

/** The console display: a progress ring, a value and a row of status marks. */
function panelTexture(): THREE.Texture {
  return makeCanvasTexture('printer-panel', 256, 112, (ctx, w, h) => {
    ctx.fillStyle = C.screen;
    ctx.fillRect(0, 0, w, h);
    const m = w * 0.06;
    const cx = w * 0.15;
    const cy = h * 0.5;
    const r = h * 0.25;
    ctx.lineWidth = h * 0.1;
    ctx.strokeStyle = C.paleBlue;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = C.accent;
    ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI / 2, Math.PI * 0.4);
    ctx.stroke();
    fillRound(ctx, w * 0.3, h * 0.22, w * 0.24, h * 0.17, h * 0.055, C.ink);
    fillRound(ctx, w * 0.3, h * 0.51, w * 0.17, h * 0.085, h * 0.042, C.midBlue);
    fillRound(ctx, w * 0.62, h * 0.22, w * 0.32, h * 0.1, h * 0.05, C.paleBlue);
    fillRound(ctx, w * 0.62, h * 0.44, w * 0.24, h * 0.1, h * 0.05, C.pencil);
    fillRound(ctx, w * 0.62, h * 0.66, w * 0.28, h * 0.1, h * 0.05, C.paleBlue);
    ctx.fillStyle = C.accent;
    ctx.beginPath();
    ctx.arc(w - m - h * 0.06, h * 0.72, h * 0.05, 0, TAU);
    ctx.fill();
  });
}

const spec: ModuleSpec = {
  key: 'printer',
  x: -2.0,
  z: -1.6,
  padW: 1.4,
  padD: 1.1,
  h: 1.0,
  build(k) {
    const root = new THREE.Group();
    const parts: Part[] = [];
    const g = new THREE.Group();
    g.rotation.y = FACE - 0.5;
    root.add(g);

    const land = (obj: THREE.Object3D, at: number, kind: PartKind = 'pop') => {
      parts.push({ obj, at, kind });
      return obj;
    };

    /* ── the body: a rounded mass on four feet, with a separate top cover ── */

    for (const [x, z] of [
      [-0.4, -0.32],
      [0.34, -0.32],
      [-0.4, 0.05],
      [0.34, 0.05],
    ]) {
      const foot = k.box(0.1, 0.022, 0.09, k.mats.ink, 0.014);
      foot.position.set(x, 0, z);
      g.add(foot);
      land(k.detail(foot), 0.08);
    }

    const body = k.box(0.88, 0.4, 0.52, k.mats.white, 0.08);
    body.position.set(-0.04, 0.022, -0.12); // front face z = 0.14, top y = 0.422
    g.add(body);
    land(body, 0.2, 'grow');

    // the seam under the cover: a dark sliver, so the lid reads as a lid
    const seam = k.plate(0.78, 0.42, 0.008, k.mats.recess, 0.05);
    seam.position.set(-0.05, 0.416, -0.13);
    g.add(seam);
    land(k.detail(seam), 0.42);

    const lid = k.plate(0.74, 0.38, 0.034, k.mats.offwhite, 0.055);
    lid.position.set(-0.05, 0.424, -0.13);
    g.add(lid);
    land(lid, 0.5, 'grow');

    // a recessed handle at the front of the lid
    const handle = k.box(0.18, 0.01, 0.035, k.mats.recess, 0.012);
    handle.position.set(-0.05, 0.452, 0.0);
    g.add(handle);
    land(k.detail(handle), 1.15);

    // two hinge caps at the back of the lid, flush so they read as hardware
    for (const x of [-0.2, 0.08]) {
      const cap = k.box(0.09, 0.006, 0.026, k.mats.metal, 0.01);
      cap.position.set(x, 0.456, -0.31);
      g.add(cap);
      land(k.detail(cap), 1.2);
    }

    /* ── the front: slot, lip, and the output tray with its stack ──────── */

    const slotWell = k.box(0.5, 0.07, 0.024, k.mats.recess, 0.016);
    slotWell.position.set(-0.04, 0.115, 0.136);
    g.add(slotWell);
    land(k.detail(slotWell), 0.55);

    const slot = k.box(0.46, 0.042, 0.016, k.mats.ink, 0.01);
    slot.position.set(-0.04, 0.128, 0.152);
    g.add(slot);
    land(slot, 0.62);

    // the one accent on the body: a thin blue trim above the slot
    const trim = k.box(0.5, 0.008, 0.006, k.mats.blue, 0.003);
    trim.position.set(-0.04, 0.2, 0.152);
    g.add(trim);
    land(k.detail(trim), 1.05);

    const lip = k.box(0.54, 0.028, 0.05, k.mats.pale, 0.012);
    lip.position.set(-0.04, 0.098, 0.166);
    g.add(lip);
    land(lip, 0.68);

    // the output tray: an off-white plate with a recessed liner
    const tray = k.plate(0.64, 0.3, 0.028, k.mats.offwhite, 0.035);
    tray.position.set(0.05, 0.022, 0.26);
    g.add(tray);
    land(tray, 0.62, 'grow');
    const liner = k.plate(0.56, 0.24, 0.008, k.mats.recess, 0.03);
    liner.position.set(0.05, 0.05, 0.26);
    g.add(liner);
    land(k.detail(liner), 0.8);

    // a low front lip and two side rails keep the stack in place
    const trayLip = k.box(0.64, 0.03, 0.018, k.mats.offwhite, 0.012);
    trayLip.position.set(0.05, 0.022, 0.404);
    g.add(trayLip);
    land(k.detail(trayLip), 0.86);
    for (const x of [-0.27, 0.37]) {
      const rail = k.box(0.016, 0.024, 0.29, k.mats.offwhite, 0.008);
      rail.position.set(x, 0.022, 0.26);
      g.add(rail);
      land(k.detail(rail), 0.9);
    }

    // the stack: a plastic base, the paper block, and the printed sheet
    const stackBase = k.box(0.44, 0.016, 0.27, k.mats.pale, 0.012);
    stackBase.position.set(0.05, 0.052, 0.255);
    g.add(stackBase);
    land(stackBase, 0.98);

    const stack = k.box(0.4, 0.012, 0.25, k.mats.white, 0.004);
    stack.position.set(0.05, 0.068, 0.255);
    g.add(stack);
    land(stack, 1.02);

    const reportMat = new THREE.MeshStandardMaterial({
      map: reportTexture(),
      roughness: 0.92,
      side: THREE.DoubleSide,
    });
    const topSheet = k.plane(0.38, 0.235, reportMat);
    topSheet.rotation.set(-Math.PI / 2, 0, 0.03);
    topSheet.position.set(0.05, 0.083, 0.255);
    g.add(topSheet);
    land(k.detail(topSheet), 1.1);

    /* ── the input tray: blank paper standing in the rear feed ─────────── */

    // a compact feed at the back: a fanned stack of blank paper in a shallow
    // tray, leaning back so its face catches the light
    const input = new THREE.Group();
    input.position.set(-0.1, 0.5, -0.36);
    input.rotation.x = -0.4;
    g.add(input);

    // the tray is a thin backing; the paper stack stands proud of it
    const inputTray = k.slab(0.44, 0.15, 0.02, k.mats.offwhite, 0.026);
    inputTray.position.set(0, -0.06, -0.016);
    input.add(inputTray);
    land(inputTray, 0.7);

    const sheetMat = new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.95, side: THREE.DoubleSide });
    for (let i = 0; i < 3; i++) {
      const s = k.slab(0.4, 0.2, 0.009, sheetMat, 0.012);
      s.position.set(0, i * 0.003, 0.008 + i * 0.01);
      s.rotation.z = (i - 1) * 0.01; // a slight fan
      input.add(s);
      land(k.detail(s), 0.9 + i * 0.07);
    }
    const feedLip = k.slab(0.46, 0.03, 0.05, k.mats.offwhite, 0.01);
    feedLip.position.set(0, -0.128, 0.02);
    input.add(feedLip);
    land(k.detail(feedLip), 0.82);
    for (const x of [-0.235, 0.235]) {
      const cheek = k.slab(0.022, 0.15, 0.06, k.mats.offwhite, 0.008);
      cheek.position.set(x, -0.06, 0.008);
      input.add(cheek);
      land(k.detail(cheek), 0.86);
    }
    // a bracket tying the feed to the back of the body
    const bracket = k.box(0.3, 0.1, 0.06, k.mats.offwhite, 0.018);
    bracket.position.set(-0.1, 0.36, -0.36);
    g.add(bracket);
    land(k.detail(bracket), 0.65);

    /* ── the console: a sloped card on the cover with a display ────────── */

    const consoleGrp = new THREE.Group();
    consoleGrp.position.set(0.16, 0.458, 0.06);
    consoleGrp.rotation.x = -0.3;
    g.add(consoleGrp);

    const consoleCard = k.slab(0.34, 0.16, 0.04, k.mats.white, 0.03);
    consoleGrp.add(consoleCard);
    land(consoleCard, 1.0, 'grow');

    const screenBed = k.slab(0.3, 0.1, 0.01, k.mats.ink, 0.022);
    screenBed.position.set(0, 0.018, 0.022);
    consoleGrp.add(screenBed);
    land(k.detail(screenBed), 1.08);

    const screenMat = k.mats.screen(panelTexture(), 0.12);
    const screen = k.plane(0.252, 0.078, screenMat);
    // the bed's bevel reaches z = 0.034 here, so the pane sits clear in front of it
    screen.position.set(0, 0.018, 0.044);
    consoleGrp.add(screen);
    land(k.detail(screen), 1.12);

    for (let i = 0; i < 3; i++) {
      const btn = k.disc(0.013, 0, 0.012, i === 0 ? k.mats.pale : k.mats.metal, 0.004, 16);
      btn.rotation.x = Math.PI / 2;
      btn.position.set(-0.115 + i * 0.043, -0.057, 0.022);
      consoleGrp.add(btn);
      land(k.detail(btn), 1.2 + i * 0.03);
    }

    const glowMat = k.mats.glow.clone();
    const led = k.disc(0.014, 0, 0.01, glowMat, 0.004, 20);
    led.rotation.x = Math.PI / 2;
    led.position.set(0.12, -0.057, 0.023);
    consoleGrp.add(led);
    land(k.detail(led), 1.3);

    /* ── small faces: nameplate, vents, the sent tab ───────────────────── */

    const nameplate = k.box(0.26, 0.055, 0.012, k.mats.offwhite, 0.012);
    nameplate.position.set(-0.32, 0.25, 0.152);
    g.add(nameplate);
    land(k.detail(nameplate), 1.05);
    for (let i = 0; i < 2; i++) {
      const bar = k.box(i === 0 ? 0.14 : 0.09, 0.008, 0.004, k.mats.ink, 0.004);
      bar.position.set(-0.32 - (i === 0 ? 0.03 : 0.05), 0.264 - i * 0.017, 0.16);
      g.add(bar);
      land(k.detail(bar), 1.1 + i * 0.04);
    }

    // vent slots on the right side
    for (let i = 0; i < 4; i++) {
      const vent = k.box(0.007, 0.012, 0.12, k.mats.ink, 0.003);
      vent.position.set(0.4, 0.18 + i * 0.028, -0.14);
      g.add(vent);
      land(k.detail(vent), 1.25 + i * 0.03);
    }

    // the sent tab: flush in a recess on the lid, it lifts when a report goes
    const tabRecess = k.box(0.12, 0.01, 0.045, k.mats.recess, 0.012);
    tabRecess.position.set(0.28, 0.457, -0.2);
    g.add(tabRecess);
    land(k.detail(tabRecess), 1.3);
    const sentTab = k.box(0.09, 0.026, 0.03, k.mats.blue, 0.01);
    sentTab.position.set(0.28, 0.462, -0.2);
    g.add(sentTab);
    land(k.detail(sentTab), 1.36);

    /* ── the sheet that flies out and is laid on the stack ─────────────── */

    const sheetGeo = new THREE.PlaneGeometry(0.38, 0.24);
    sheetGeo.translate(0, 0.12, 0); // pivot on the bottom edge, for the rise
    const sheet = new THREE.Mesh(sheetGeo, reportMat);
    sheet.castShadow = true;
    sheet.receiveShadow = true;
    sheet.visible = false;
    g.add(sheet);

    const stackTop = () => 0.083 + 0.012 * count;
    const from = new THREE.Vector3(-0.04, 0.15, 0.16);
    // laid flat, the sheet runs toward -z from its bottom edge
    const onto = new THREE.Vector3(0.05, 0, 0.255 + 0.117);

    let printAt = -1;
    let count = 1;
    let sentAt = -10;

    return {
      root,
      parts,
      // the sent tab lifts, the stack grows and its sheet shifts, the flying sheet shows
      dynamic: [sentTab, stack, topSheet, sheet],
      receive(t) {
        if (printAt < 0) printAt = t;
        sentAt = t;
      },
      activate(t) {
        sentAt = t;
      },
      tick(dt, t, s) {
        // the display wakes with the unit; the status light blinks on an event
        screenMat.emissiveIntensity = damp(screenMat.emissiveIntensity, s.active ? 0.6 : 0.05, 5, dt);
        const since = t - sentAt;
        const blink = since >= 0 && since < 1.3 ? Math.max(0, Math.sin(since * TAU * 2.5)) * Math.exp(-since * 2.4) : 0;
        glowMat.emissiveIntensity = (s.active ? 0.8 + 0.2 * Math.sin(t * 1.3) : 0.1) + blink * 3;

        // the sent tab lifts for a moment when the report goes out
        const lift = since >= 0 ? Math.sin(Math.min(1, since / 1.6) * Math.PI) : 0;
        sentTab.position.y = 0.462 + lift * 0.045;

        if (!s.settled) return;
        stack.scale.y = count;
        topSheet.position.y = stackTop() + 0.001;
        if (printAt < 0) return;
        const a = t - printAt;
        sheet.visible = true;
        if (a < 0.5) {
          // the sheet rises out of the slot
          const u = easeOut(a / 0.5);
          sheet.position.copy(from);
          sheet.rotation.set(-0.05, 0, 0);
          sheet.scale.set(1, Math.max(0.001, u), 1);
        } else if (a < 1.2) {
          // and is laid onto the stack, pivoting down from its bottom edge
          const u = easeInOut((a - 0.5) / 0.7);
          sheet.scale.set(1, 1, 1);
          sheet.position.set(
            THREE.MathUtils.lerp(from.x, onto.x, u),
            THREE.MathUtils.lerp(from.y, stackTop(), easeOut(u)),
            THREE.MathUtils.lerp(from.z, onto.z, u),
          );
          sheet.rotation.set(THREE.MathUtils.lerp(-0.05, -Math.PI / 2, u), 0, 0);
        } else {
          sheet.visible = false;
          printAt = -1;
          count = Math.min(9, count + 1);
        }
      },
    };
  },
};

export default spec;

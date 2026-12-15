/**
 * The loose paperwork: what the business runs on before the system exists.
 *
 * Eleven printed sheets flutter down and lie scattered across the drawing
 * (the old slips, rebuilt as solid cards with a crisp rim, real thickness and
 * their own soft shadow). They never overlap, and the largest one — the
 * product brief, with an accent-blue rim — anchors the lower-right. As each plot is drawn, the sheets
 * belonging to it are swept into the plot and disappear as the miniature is
 * assembled, so the paperwork becomes the working system.
 */
import * as THREE from 'three';
import type { Kit } from './kit';
import { makeDoc, type DocKind } from './documents';
import { LAYER_NO_AO } from './stage';
import { makeCanvasTexture, roundRect } from './screens';

const FALL_DUR = 1.1;
const GATHER_DUR = 0.7;
/** how high above its resting slot each sheet starts its fall (kept low so it never crosses the headline) */
const FALL_DROP = 0.9;
/** resting height of a sheet's centre above the page */
const REST_Y = 0.046;
/** height of the soft halo that hovers just above the page under each sheet */
const HALO_Y = 0.015;

export type PaperTarget = 'shop' | 'stock' | 'phone' | 'laptop' | 'dash' | 'gears' | 'printer';
export type PaperTargets = Record<PaperTarget, { x: number; z: number; at: number }>;
export type Paperwork = {
  group: THREE.Group;
  update(dt: number, t: number): void;
};

type DocDef = {
  kind: DocKind;
  target: PaperTarget;
  /** sheet width and height in the page plane */
  w: number;
  h: number;
  x: number;
  z: number;
  /** resting yaw on the page */
  yaw: number;
  /** start time, seconds after the scene begins */
  fallAt: number;
  /** extra yaw it spins through while falling */
  spin: number;
  phase: number;
  shadow: number;
  hub?: boolean;
};

/* Five artifact kinds: brief 768x560, wireframe/dashboard 768x480, spec/roadmap 512x720.
   Positions were chosen to keep every sheet clear of all module pads and at
   least ~0.13 world units from the next sheet; the brief anchors the lower-right. */
const DOCS: DocDef[] = [
  { kind: 'brief', target: 'laptop', w: 1.37, h: 1.0, x: 3.42, z: 0.58, yaw: 1.3, fallAt: 0.3, spin: 1.2, phase: 0.3, shadow: 0.25, hub: true },
  { kind: 'dashboard', target: 'shop', w: 1.02, h: 0.6375, x: 1.93, z: 0.36, yaw: -0.03, fallAt: 0.395, spin: 1.1, phase: 2.2, shadow: 0.16 },
  { kind: 'wireframe', target: 'phone', w: 0.98, h: 0.6125, x: -1.1, z: 3.63, yaw: 0.05, fallAt: 0.49, spin: 1.0, phase: 5.0, shadow: 0.16 },
  { kind: 'spec', target: 'shop', w: 0.66, h: 0.93, x: 1.06, z: 2.79, yaw: 1.52, fallAt: 0.585, spin: 0.8, phase: 3.0, shadow: 0.16 },
  { kind: 'dashboard', target: 'laptop', w: 1.02, h: 0.6375, x: 3.9, z: -1.05, yaw: 1.55, fallAt: 0.68, spin: 1.3, phase: 4.1, shadow: 0.16 },
  { kind: 'roadmap', target: 'stock', w: 0.66, h: 0.93, x: -3.6, z: 0.69, yaw: 1.69, fallAt: 0.775, spin: 0.9, phase: 1.1, shadow: 0.16 },
  { kind: 'spec', target: 'phone', w: 0.66, h: 0.93, x: 0.08, z: 3.69, yaw: 1.52, fallAt: 0.87, spin: 0.8, phase: 2.9, shadow: 0.16 },
  { kind: 'dashboard', target: 'dash', w: 1.02, h: 0.6375, x: 1.23, z: -1.55, yaw: 0.14, fallAt: 0.965, spin: 1.2, phase: 3.8, shadow: 0.16 },
  { kind: 'roadmap', target: 'dash', w: 0.66, h: 0.93, x: 0.99, z: -3.75, yaw: 1.71, fallAt: 1.06, spin: 0.9, phase: 5.6, shadow: 0.16 },
  { kind: 'spec', target: 'gears', w: 0.66, h: 0.93, x: -1.63, z: -1.51, yaw: 0.03, fallAt: 1.155, spin: 0.8, phase: 0.6, shadow: 0.16 },
  { kind: 'wireframe', target: 'printer', w: 0.98, h: 0.6125, x: -2.46, z: 0.73, yaw: -0.07, fallAt: 1.25, spin: 1.0, phase: 4.7, shadow: 0.16 },
];

/** One soft rounded-rectangle halo, drawn white so the material colour can tint it. */
function shadowTexture(): THREE.Texture {
  return makeCanvasTexture('doc:shadow', 256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(255, 255, 255, 0.95)';
    ctx.shadowBlur = 46;
    ctx.shadowOffsetX = 512; // the rect is drawn off-canvas; only its blur lands here
    roundRect(ctx, 56 - 512, 56, w - 112, h - 112, 28);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
  });
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOut = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const smooth = (e0: number, e1: number, v: number) => {
  const x = clamp01((v - e0) / (e1 - e0));
  return x * x * (3 - 2 * x);
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export function createPaperwork(k: Kit, targets: PaperTargets): Paperwork {
  const group = new THREE.Group();
  const shadowTex = shadowTexture();
  const sheets: THREE.Group[] = [];
  const halos: THREE.Group[] = [];
  const shadowMats: THREE.MeshBasicMaterial[] = [];

  for (const def of DOCS) {
    const card = new THREE.Group();
    card.rotation.order = 'YXZ';
    card.position.set(def.x, REST_Y, def.z);
    card.rotation.set(-Math.PI / 2, def.yaw, 0);
    card.visible = false;

    const radius = Math.min(def.w, def.h) * 0.08;

    // soft halo on the page under the sheet: a separate ground-plane sibling so
    // it stays on the paper while the sheet falls, tumbles and sweeps away
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      color: '#243A7C',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    });
    const halo = new THREE.Group();
    halo.rotation.order = 'YXZ';
    halo.position.set(def.x, HALO_Y, def.z);
    halo.rotation.y = def.yaw;
    halo.visible = false;
    const shadow = new THREE.Mesh(k.planeGeo(def.w * 1.5, def.h * 1.58), shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0.035, -0.045, 0);
    shadow.renderOrder = 1;
    halo.add(shadow);
    group.add(halo);

    // rim: a slightly larger, thinner plate under the white body — the hub brief
    // carries an accent-blue edge so the eye finds it first among the sheets
    const rim = k.slab(
      def.w + 0.045,
      def.h + 0.045,
      0.02,
      def.hub ? k.mats.blue : k.mats.docRim,
      radius + 0.012,
      0.005,
    );
    rim.position.z = -0.003;
    rim.castShadow = false;

    // body: real thickness, softly rounded, catches light along the visible edge
    const body = k.slab(def.w, def.h, 0.04, k.mats.white, radius, 0.006);
    body.position.z = 0.014;

    // printed face, just proud of the body and left out of the occlusion pass
    const printed = k.plane(
      def.w * 0.958,
      def.h * 0.958,
      k.mats.doc(makeDoc(def.kind), def.hub ? 0.34 : 0.26),
    );
    printed.position.z = 0.014 + 0.02 + 0.002;
    printed.layers.set(LAYER_NO_AO);

    card.add(rim, body, printed);
    group.add(card);
    sheets.push(card);
    halos.push(halo);
    shadowMats.push(shadowMat);
  }

  return {
    group,
    update(_dt, t) {
      for (let i = 0; i < DOCS.length; i++) {
        const def = DOCS[i];
        const card = sheets[i];
        const halo = halos[i];
        const shadowMat = shadowMats[i];
        const to = targets[def.target];

        const fall = clamp01((t - def.fallAt) / FALL_DUR);
        const g = clamp01((t - to.at) / GATHER_DUR);
        const visible = fall > 0 && g < 1;
        card.visible = visible;
        if (!visible) {
          halo.visible = false;
          continue;
        }

        const f = easeOut(fall);
        const gx = easeInOut(g);

        // fall from above with a flutter, then come to rest flat on the page
        const wob = (1 - f) * 0.65;
        const x = lerp(def.x, to.x, gx);
        const z = lerp(def.z, to.z, gx);
        const y = REST_Y + (1 - f) * FALL_DROP + Math.sin(gx * Math.PI) * 0.12;
        card.position.set(x, y, z);
        card.rotation.set(
          -Math.PI / 2 + Math.sin(t * 5 + def.phase * 3) * wob,
          def.yaw + (1 - f) * def.spin + gx * 1.5,
          Math.cos(t * 4 + def.phase) * wob,
        );
        card.scale.setScalar(Math.max(0.001, 1 - gx));

        const opacity = def.shadow * smooth(0.15, 0.85, fall) * (1 - gx);
        shadowMat.opacity = opacity;
        halo.visible = opacity > 0.002;
        if (halo.visible) {
          halo.position.set(x, HALO_Y, z);
          halo.rotation.y = def.yaw + (1 - f) * def.spin + gx * 1.5;
          halo.scale.setScalar(Math.max(0.001, 1 - gx));
        }
      }
    },
  };
}

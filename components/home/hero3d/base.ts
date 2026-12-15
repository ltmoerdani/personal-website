/**
 * What every module stands on: the plot drawn on the paper, the pad, the
 * construction frame that shows while it is being built, and the soft
 * contact shadow under the pad.
 */
import * as THREE from 'three';
import { PAD_H, type Kit } from './kit';
import { LAYER_NO_AO } from './stage';
import { createWire, type Route } from './wires';

const SHADOW_HEX = '#2A3F8F';
const ACCENT_HEX = '#2B45D4';

/**
 * The blueprint outline of a plot: a rectangle with rounded corners whose
 * bottom-left corner overshoots like a drafted line.
 */
export function createPlot(w: number, d: number): Route {
  const hw = w / 2 + 0.1;
  const hd = d / 2 + 0.1;
  const tick = 0.16;
  const y = 0.006;
  const v = (x: number, z: number) => new THREE.Vector3(x, y, z);
  const route = createWire(
    [v(-hw - tick, -hd), v(hw, -hd), v(hw, hd), v(-hw, hd), v(-hw, -hd - tick)],
    { width: 0.022, opacity: 0.85, radius: 0.05 },
  );
  route.mesh.layers.set(LAYER_NO_AO);
  return route;
}

/** The pad: a matte base with a slightly smaller, lighter plate set into it. */
export function createPad(k: Kit, w: number, d: number): THREE.Group {
  const g = new THREE.Group();
  const lower = k.plate(w, d, PAD_H - 0.024, k.mats.offwhite, 0.1, 0.012);
  const upper = k.plate(w - 0.1, d - 0.1, 0.026, k.mats.white, 0.07, 0.008);
  upper.position.y = PAD_H - 0.026;
  g.add(lower, upper);
  return g;
}

let blob: THREE.CanvasTexture | null = null;

/** A soft rounded-rectangle falloff: the pad's footprint is the middle half. */
function blobTexture(): THREE.CanvasTexture {
  if (blob) return blob;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (g) {
    const inset = size / 4;
    g.shadowColor = '#ffffff';
    g.shadowBlur = 44;
    g.shadowOffsetX = size * 2; // the rectangle is drawn off-canvas; only its shadow lands here
    g.fillStyle = '#ffffff';
    g.fillRect(inset - size * 2, inset, size - inset * 2, size - inset * 2);
  }
  blob = new THREE.CanvasTexture(c);
  blob.colorSpace = THREE.SRGBColorSpace;
  return blob;
}

/** The ambient shadow a pad casts on the paper: soft, blue-tinted, all around. */
export function createContactShadow(w: number, d: number, opacity = 0.2): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w * 2, d * 2).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      map: blobTexture(),
      color: SHADOW_HEX,
      transparent: true,
      opacity,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  mesh.position.y = 0.004;
  mesh.layers.set(LAYER_NO_AO);
  mesh.renderOrder = 0;
  mesh.userData.frameIgnore = true; // a soft halo: not part of how much room the modules take
  return mesh;
}

/** The construction frame: the box a module will fill, drawn while it is built. */export function createGhost(w: number, h: number, d: number) {
  const box = new THREE.BoxGeometry(w + 0.04, h, d + 0.04);
  box.translate(0, h / 2, 0);
  const mat = new THREE.LineBasicMaterial({
    color: ACCENT_HEX,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    toneMapped: false,
  });
  const mesh = new THREE.LineSegments(new THREE.EdgesGeometry(box), mat);
  box.dispose();
  mesh.visible = false;
  return { mesh, mat };
}

/** Free the shared contact-shadow texture (the scene calls this on dispose). */
export function disposeBase(): void {
  blob?.dispose();
  blob = null;
}

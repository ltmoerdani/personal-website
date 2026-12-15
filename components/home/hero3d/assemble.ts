/**
 * How a module's parts come together: each part lands at its own time, and
 * is posed from the transform it was built with.
 */
import * as THREE from 'three';
import type { Part } from './kit';

export const PART_DUR = 0.6;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const backOut = (t: number) => {
  const x = clamp01(t) - 1;
  return 1 + 2.4 * x * x * x + 1.4 * x * x;
};

/** Seconds from the start of the build until the last part has landed. */
export function buildLen(parts: Part[]): number {
  let len = 0;
  for (const p of parts) len = Math.max(len, p.at + PART_DUR);
  return len;
}

export function createAssembly(parts: Part[]) {
  const rest = parts.map((p) => ({ pos: p.obj.position.clone(), scl: p.obj.scale.clone() }));
  let settled = false;

  return {
    get settled() {
      return settled;
    },
    /** Pose the parts for `b` seconds after the build started. */
    update(b: number) {
      if (settled) return;
      let done = true;
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        const r = rest[i];
        const u = clamp01((b - p.at) / PART_DUR);
        p.obj.visible = u > 0;
        if (u < 1) done = false;
        if (u <= 0) continue;
        if (p.kind === 'drop') {
          p.obj.position.set(r.pos.x, r.pos.y + (1 - easeOut(u)) * 0.9, r.pos.z);
          p.obj.scale.copy(r.scl).multiplyScalar(Math.max(0.001, Math.min(1, u * 3)));
        } else if (p.kind === 'pop') {
          p.obj.scale.copy(r.scl).multiplyScalar(Math.max(0.001, backOut(u)));
        } else {
          p.obj.scale.set(r.scl.x, Math.max(0.001, r.scl.y * easeOut(u)), r.scl.z);
        }
      }
      if (done) {
        for (let i = 0; i < parts.length; i++) {
          parts[i].obj.visible = true;
          parts[i].obj.position.copy(rest[i].pos);
          parts[i].obj.scale.copy(rest[i].scl);
        }
        settled = true;
      }
    },
  };
}

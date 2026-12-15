/**
 * Shared building kit for the hero scene's modules.
 *
 * One place for the palette, the material library and the geometry helpers, so
 * every module is built from the same parts and reads as one designed system.
 *
 * Conventions
 *   - world units: a module's pad is ~1.3-1.9 wide; the camera looks down from
 *     +x +z, so the faces that show are the top, the +x side and the +z side
 *   - "standing" helpers (slab, frame, plane) lie in the XY plane, face +z and
 *     are centred on their origin
 *   - "lying" helpers (box, cyl, ring, disc, torus) stand on y = 0
 *   - small details should not cast shadows: use `detail()` for them
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { Tier } from './tier';

export type Quality = Exclude<Tier, 'none'>;

/* ── palette (matches tokens.css) ──────────────────────────────────────── */

export const HEX = {
  accent: '#2B45D4',
  accentPress: '#2236AA',
  accentSoft: '#7F92F0',
  text: '#0C1722',
  muted: '#4B5968',
  ink: '#33415A',
  stage: '#F8F9FB',
} as const;

/* ── assembly parts ────────────────────────────────────────────────────── */

export type PartKind = 'drop' | 'pop' | 'grow';
export type Part = { obj: THREE.Object3D; at: number; kind: PartKind };

/** The pad's height: a module's y = 0 is the top of its pad. */
export const PAD_H = 0.08;
/** Rotation about y that turns an object's +z face square to the camera. */
export const FACE = Math.PI / 4;

/** A module: where its plot is, how big the pad is, and how it is built. */
export type ModuleSpec = {
  key: string;
  /** plot centre on the drawing */
  x: number;
  z: number;
  padW: number;
  padD: number;
  /** height of the construction frame drawn while it is being built */
  h: number;
  build(k: Kit): Build;
};

/** Every builder gets this: register each piece with the time it lands. */
export type Build = {
  /** module-local; y = 0 is the top of the pad */
  root: THREE.Group;
  parts: Part[];
  /**
   * Objects that `tick`, `activate` or `receive` may move, rotate, scale,
   * show/hide, or whose `.material` they may swap, once the module is built
   * (a group stands for its whole subtree). Once the last part has landed the
   * scene merges every other mesh per material, to keep draw calls low, so
   * anything moved later without being listed here stays frozen. Animating a
   * material's own properties (opacity, emissive, map) needs no listing.
   */
  dynamic?: THREE.Object3D[];
  tick?(dt: number, t: number, s: { active: boolean; settled: boolean }): void;
  activate?(t: number): void;
  receive?(t: number): void;
};

/* ── materials ─────────────────────────────────────────────────────────── */

export function createMats(q: Quality) {
  const physical = q !== 'low';
  // low tier: plain standard materials; drop the clearcoat keys rather than
  // let three.js warn about unknown properties on every one of them
  const PHYSICAL_ONLY = new Set([
    'clearcoat',
    'clearcoatRoughness',
    'sheen',
    'sheenColor',
    'sheenRoughness',
    'transmission',
    'thickness',
    'ior',
    'iridescence',
    'anisotropy',
    'specularIntensity',
    'specularColor',
    'dispersion',
  ]);
  const P = (p: THREE.MeshPhysicalMaterialParameters) => {
    if (physical) return new THREE.MeshPhysicalMaterial(p);
    const plain: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(p)) if (!PHYSICAL_ONLY.has(k)) plain[k] = v;
    return new THREE.MeshStandardMaterial(plain as THREE.MeshStandardMaterialParameters);
  };

  return {
    /** ceramic white: the main body of most objects */
    white: P({ color: '#FFFFFF', roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35 }),
    /** matte structural white: pads, plinths, backs */
    offwhite: P({ color: '#F4F6FB', roughness: 0.88 }),
    /** pale blue satin: secondary panels, shelves */
    pale: P({ color: '#DDE4FB', roughness: 0.55, clearcoat: 0.15, clearcoatRoughness: 0.5 }),
    /** periwinkle: supporting components */
    soft: P({ color: '#B9C5F7', roughness: 0.5, clearcoat: 0.2, clearcoatRoughness: 0.45 }),
    /** the accent: primary nodes, active elements */
    blue: P({ color: HEX.accent, roughness: 0.36, clearcoat: 0.6, clearcoatRoughness: 0.25 }),
    /** darker accent: trims, edges, recesses behind accent parts */
    blueDeep: P({ color: HEX.accentPress, roughness: 0.4, clearcoat: 0.5, clearcoatRoughness: 0.3 }),
    /** cool grey: mechanical parts, stands */
    grey: P({ color: '#E4E9F1', roughness: 0.6 }),
    /** darker than its surroundings: slots, wells, inset floors (reads as occlusion) */
    recess: P({ color: '#C9D2E6', roughness: 0.8 }),
    /** light brushed steel: thin trims, hinges, axles */
    metal: P({ color: '#D9DFE8', roughness: 0.3, metalness: 0.9 }),
    /** dark slate: slots, text bars, camera islands */
    ink: P({ color: HEX.ink, roughness: 0.5 }),
    kraft: P({ color: '#E8D8BE', roughness: 0.92 }),
    tape: P({ color: '#D6C09C', roughness: 0.85 }),
    paper: P({ color: '#FFFFFF', roughness: 0.95, side: THREE.DoubleSide }),
    /** frosted acrylic: thin panes laid just in front of a surface */
    glass: P({
      color: '#E6EDFF',
      roughness: 0.12,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.6,
    }),
    /** blue tinted acrylic */
    glassBlue: P({
      color: HEX.accentSoft,
      roughness: 0.12,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.4,
    }),
    /** lit indicator: clone it to animate emissiveIntensity per object */
    glow: P({ color: HEX.accent, emissive: HEX.accent, emissiveIntensity: 1.4, roughness: 0.4 }),
    /** a display: lit by the scene and self-lit, with a glossy coat */
    screen(map: THREE.Texture, selfLit = 0.55) {
      return P({
        color: '#FFFFFF',
        map,
        emissive: '#FFFFFF',
        emissiveMap: map,
        emissiveIntensity: selfLit,
        roughness: 0.22,
        clearcoat: 0.8,
        clearcoatRoughness: 0.1,
      });
    },
    /** a printed document face: matte paper, lit enough to read at a glance */
    doc(map: THREE.Texture, selfLit = 0.24) {
      return P({
        color: '#FFFFFF',
        map,
        emissive: '#FFFFFF',
        emissiveMap: map,
        emissiveIntensity: selfLit,
        roughness: 0.7,
        clearcoat: 0.1,
        clearcoatRoughness: 0.55,
      });
    },
    /** the thin periwinkle rim that defines each document card's silhouette */
    docRim: P({
      color: '#BCC9EE',
      emissive: '#A9BBEC',
      emissiveIntensity: 0.28,
      roughness: 0.56,
      clearcoat: 0.2,
      clearcoatRoughness: 0.45,
    }),
  };
}

export type Mats = ReturnType<typeof createMats>;

/* ── shapes ────────────────────────────────────────────────────────────── */

/** Add a rounded rectangle (centred on cx, cy) to a path. */
export function roundRectPath<T extends THREE.Path>(
  path: T,
  w: number,
  h: number,
  r: number,
  cx = 0,
  cy = 0,
): T {
  const x = cx - w / 2;
  const y = cy - h / 2;
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  path.moveTo(x + rr, y);
  path.lineTo(x + w - rr, y);
  path.absarc(x + w - rr, y + rr, rr, -Math.PI / 2, 0, false);
  path.lineTo(x + w, y + h - rr);
  path.absarc(x + w - rr, y + h - rr, rr, 0, Math.PI / 2, false);
  path.lineTo(x + rr, y + h);
  path.absarc(x + rr, y + h - rr, rr, Math.PI / 2, Math.PI, false);
  path.lineTo(x, y + rr);
  path.absarc(x + rr, y + rr, rr, Math.PI, Math.PI * 1.5, false);
  return path;
}

/* ── the kit ───────────────────────────────────────────────────────────── */

export function createKit(q: Quality, mats: Mats) {
  const cache = new Map<string, THREE.BufferGeometry>();
  const bevelSeg = q === 'high' ? 3 : q === 'mid' ? 2 : 1;
  const curveSeg = q === 'low' ? 6 : 10;
  const roundSeg = q === 'high' ? 4 : q === 'mid' ? 3 : 1;

  const cached = (key: string, make: () => THREE.BufferGeometry) => {
    let g = cache.get(key);
    if (!g) {
      g = make();
      cache.set(key, g);
    }
    return g;
  };

  const shadowed = <T extends THREE.Mesh>(m: T) => {
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };

  /** rounded box standing on y = 0 */
  const boxGeo = (w: number, h: number, d: number, r = 0.02) =>
    cached(`b:${w}:${h}:${d}:${r}`, () => {
      const rr = Math.min(r, w / 2, h / 2, d / 2) * 0.999;
      const g = new RoundedBoxGeometry(w, h, d, roundSeg, rr);
      g.translate(0, h / 2, 0);
      return g;
    });

  /** upright cylinder / cone standing on y = 0 (crisp rims) */
  const cylGeo = (rTop: number, rBot: number, h: number, seg = 40) =>
    cached(`c:${rTop}:${rBot}:${h}:${seg}`, () => {
      const g = new THREE.CylinderGeometry(rTop, rBot, h, seg);
      g.translate(0, h / 2, 0);
      return g;
    });

  /** flat disc or ring standing on y = 0, with a small chamfer on both rims */
  const discGeo = (rOut: number, rIn: number, h: number, bevel = 0.012, seg = 48) =>
    cached(`d:${rOut}:${rIn}:${h}:${bevel}:${seg}`, () => {
      // the chamfer can never eat the whole rim or wall
      const b = Math.max(0, Math.min(bevel, h / 2, (rOut - Math.max(0, rIn)) / 2, rOut * 0.45));
      const s = new THREE.Shape();
      s.absarc(0, 0, rOut - b, 0, Math.PI * 2, false);
      if (rIn > 0) {
        const hole = new THREE.Path();
        hole.absarc(0, 0, rIn + b, 0, Math.PI * 2, true);
        s.holes.push(hole);
      }
      const g = new THREE.ExtrudeGeometry(s, {
        depth: Math.max(0.001, h - b * 2),
        bevelEnabled: b > 0,
        bevelThickness: b,
        bevelSize: b,
        bevelSegments: bevelSeg,
        curveSegments: seg,
      });
      g.rotateX(-Math.PI / 2);
      g.translate(0, b, 0);
      return g;
    });

  /** torus lying flat (axis = y), centred on its origin */
  const torusGeo = (R: number, r: number, seg = 64, tube = 12) =>
    cached(`t:${R}:${r}:${seg}:${tube}`, () => new THREE.TorusGeometry(R, r, tube, seg).rotateX(Math.PI / 2));

  const sphereGeo = (r: number, seg = 24) => cached(`s:${r}:${seg}`, () => new THREE.SphereGeometry(r, seg, Math.round(seg * 0.66)));

  /** rounded plate in the XY plane, centred, depth along z */
  const slabGeo = (w: number, h: number, depth: number, radius = 0.03, bevel = 0.008) =>
    cached(`sl:${w}:${h}:${depth}:${radius}:${bevel}`, () => {
      const s = roundRectPath(new THREE.Shape(), w - bevel * 2, h - bevel * 2, Math.max(0.001, radius - bevel));
      const g = new THREE.ExtrudeGeometry(s, {
        depth: Math.max(0.001, depth - bevel * 2),
        bevelEnabled: bevel > 0,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelSegments: bevelSeg,
        curveSegments: curveSeg,
      });
      g.translate(0, 0, -depth / 2 + bevel);
      return g;
    });

  /** rounded frame (a plate with a rounded window) in the XY plane, centred */
  const frameGeo = (w: number, h: number, border: number, depth: number, radius = 0.03, bevel = 0.006) =>
    cached(`f:${w}:${h}:${border}:${depth}:${radius}:${bevel}`, () => {
      const s = roundRectPath(new THREE.Shape(), w - bevel * 2, h - bevel * 2, Math.max(0.001, radius - bevel));
      const hole = roundRectPath(
        new THREE.Path(),
        w - border * 2 + bevel * 2,
        h - border * 2 + bevel * 2,
        Math.max(0.001, radius - border),
      );
      s.holes.push(hole);
      const g = new THREE.ExtrudeGeometry(s, {
        depth: Math.max(0.001, depth - bevel * 2),
        bevelEnabled: bevel > 0,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelSegments: bevelSeg,
        curveSegments: curveSeg,
      });
      g.translate(0, 0, -depth / 2 + bevel);
      return g;
    });

  /**
   * Any 2D shape extruded along z, centred on z. The shape itself is the cache
   * key, so two modules can never pick up each other's geometry; `key` only
   * names the shape for whoever reads the code.
   */
  const extrudeGeo = (key: string, shape: THREE.Shape, depth: number, bevel = 0.006) =>
    cached(`e:${shape.uuid}:${depth}:${bevel}`, () => {
      const g = new THREE.ExtrudeGeometry(shape, {
        depth: Math.max(0.001, depth - bevel * 2),
        bevelEnabled: bevel > 0,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelSegments: bevelSeg,
        curveSegments: curveSeg,
      });
      g.translate(0, 0, -depth / 2 + bevel);
      return g;
    });

  const planeGeo = (w: number, h: number) => cached(`p:${w}:${h}`, () => new THREE.PlaneGeometry(w, h));

  /** rounded plate lying flat (x by z), standing on y = 0 */
  const plateGeo = (w: number, d: number, h: number, radius = 0.06, bevel = 0.008) =>
    cached(`pl:${w}:${d}:${h}:${radius}:${bevel}`, () => {
      const s = roundRectPath(new THREE.Shape(), w - bevel * 2, d - bevel * 2, Math.max(0.001, radius - bevel));
      const g = new THREE.ExtrudeGeometry(s, {
        depth: Math.max(0.001, h - bevel * 2),
        bevelEnabled: bevel > 0,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelSegments: bevelSeg,
        curveSegments: curveSeg,
      });
      g.rotateX(-Math.PI / 2);
      g.translate(0, bevel, 0);
      return g;
    });

  /** a group whose children are positioned by the caller */
  const group = (...children: THREE.Object3D[]) => {
    const g = new THREE.Group();
    for (const c of children) g.add(c);
    return g;
  };

  /** place an object: position, then rotation in radians (XYZ) */
  const at = <T extends THREE.Object3D>(o: T, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0): T => {
    o.position.set(x, y, z);
    o.rotation.set(rx, ry, rz);
    return o;
  };

  const kit = {
    q,
    mats,
    group,
    at,
    boxGeo,
    cylGeo,
    discGeo,
    torusGeo,
    sphereGeo,
    slabGeo,
    frameGeo,
    extrudeGeo,
    planeGeo,
    plateGeo,
    /** rounded box standing on y = 0 */
    box: (w: number, h: number, d: number, mat: THREE.Material, r = 0.02) => shadowed(new THREE.Mesh(boxGeo(w, h, d, r), mat)),
    /** upright cylinder standing on y = 0 */
    cyl: (r: number, h: number, mat: THREE.Material, seg = 40) => shadowed(new THREE.Mesh(cylGeo(r, r, h, seg), mat)),
    /** tapered upright cylinder standing on y = 0 */
    cone: (rTop: number, rBot: number, h: number, mat: THREE.Material, seg = 40) =>
      shadowed(new THREE.Mesh(cylGeo(rTop, rBot, h, seg), mat)),
    /** chamfered disc (rIn = 0) or ring, standing on y = 0 */
    disc: (rOut: number, rIn: number, h: number, mat: THREE.Material, bevel = 0.012, seg = 48) =>
      shadowed(new THREE.Mesh(discGeo(rOut, rIn, h, bevel, seg), mat)),
    torus: (R: number, r: number, mat: THREE.Material, seg = 64) => shadowed(new THREE.Mesh(torusGeo(R, r, seg), mat)),
    sphere: (r: number, mat: THREE.Material, seg = 24) => shadowed(new THREE.Mesh(sphereGeo(r, seg), mat)),
    /** rounded plate in the XY plane facing +z, centred */
    slab: (w: number, h: number, depth: number, mat: THREE.Material, radius = 0.03, bevel = 0.008) =>
      shadowed(new THREE.Mesh(slabGeo(w, h, depth, radius, bevel), mat)),
    /** rounded frame in the XY plane facing +z, centred */
    frame: (w: number, h: number, border: number, depth: number, mat: THREE.Material, radius = 0.03, bevel = 0.006) =>
      shadowed(new THREE.Mesh(frameGeo(w, h, border, depth, radius, bevel), mat)),
    /** a custom 2D shape extruded along z (give a unique key per shape) */
    extrude: (key: string, shape: THREE.Shape, depth: number, mat: THREE.Material, bevel = 0.006) =>
      shadowed(new THREE.Mesh(extrudeGeo(key, shape, depth, bevel), mat)),
    /** flat quad in the XY plane facing +z (screens, decals) */
    plane: (w: number, h: number, mat: THREE.Material) => new THREE.Mesh(planeGeo(w, h), mat),
    /** rounded plate lying flat (x by z), standing on y = 0: pads, decks, trays, shelves */
    plate: (w: number, d: number, h: number, mat: THREE.Material, radius = 0.06, bevel = 0.008) =>
      shadowed(new THREE.Mesh(plateGeo(w, d, h, radius, bevel), mat)),
    /** mark a mesh as small detail: receives shadows, does not cast them */
    detail: <T extends THREE.Mesh>(m: T) => {
      m.castShadow = false;
      m.receiveShadow = true;
      return m;
    },
    /** everything created here, for dispose() */
    geometries: cache,
  };

  return kit;
}

export type Kit = ReturnType<typeof createKit>;

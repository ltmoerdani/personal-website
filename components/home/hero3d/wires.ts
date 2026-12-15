/**
 * Connection lines for the hero scene: flat ribbons on the drawing.
 *
 * THREE.Line is always one pixel wide, which reads as a thin wireframe at
 * any resolution. These are real geometry instead: a strip that follows the
 * path with rounded corners, anti-aliased in the fragment shader, drawn on
 * by a progress uniform, and carrying light pulses (a bright head and a tail
 * that trails behind the direction of travel) in the same shader.
 */
import * as THREE from 'three';

export const MAX_PULSES = 6;

const VERT = /* glsl */ `
  attribute float aDist;
  attribute float aLat;
  varying float vDist;
  varying float vLat;
  void main() {
    vDist = aDist;
    vLat = aLat;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uPulseColor;
  uniform vec3 uCoreColor;
  uniform float uOpacity;
  uniform float uLen;
  uniform float uProgress;
  uniform float uLineHalf;
  uniform float uHalf;
  uniform vec4 uPulses[${MAX_PULSES}]; // x: distance along, y: direction (+1 / -1), z: intensity
  varying float vDist;
  varying float vLat;

  void main() {
    if (vDist > uProgress + 0.02) discard;

    float aa = max(fwidth(vLat), 1e-5);
    // fades the glow out before the edge of the strip, so the strip never shows
    float window = 1.0 - smoothstep(uHalf * 0.45, uHalf * 0.95, abs(vLat));

    // the line itself, with round ends at both the start and the drawn tip
    float along = max(max(-vDist, vDist - uProgress), 0.0);
    float d = length(vec2(along, vLat));
    float line = 1.0 - smoothstep(uLineHalf - aa, uLineHalf + aa, d);

    vec3 col = uColor;
    float alpha = line * uOpacity;

    // the pen tip while the line is being drawn: a soft dot, hot in the middle
    if (uProgress < uLen - 0.02) {
      vec2 q = vec2(vDist - uProgress, vLat);
      float r2 = dot(q, q);
      float tip = exp(-r2 / 0.0030);
      float core = exp(-r2 / 0.00045);
      col = mix(col, uPulseColor, tip);
      col = mix(col, uCoreColor, core * 0.9);
      alpha = max(alpha, tip * 0.85);
    }

    // pulses: a round head with a bright centre, a tail behind it, a soft halo
    for (int i = 0; i < ${MAX_PULSES}; i++) {
      vec4 p = uPulses[i];
      if (p.z <= 0.0) continue;
      float behind = p.y > 0.0 ? vDist - p.x : p.x - vDist;
      float r2 = behind * behind + vLat * vLat;
      float head = exp(-r2 / 0.0040);
      float core = exp(-r2 / 0.00060);
      float tail = behind > 0.0
        ? exp(-behind / 0.5) * (1.0 - smoothstep(uLineHalf * 0.9, uLineHalf * 2.2, abs(vLat)))
        : 0.0;
      float halo = exp(-r2 / 0.0200) * window;
      float body = clamp(head + tail * 0.85, 0.0, 1.0) * p.z;
      float glow = halo * 0.30 * p.z;
      col = mix(col, uPulseColor, clamp(body + glow, 0.0, 1.0));
      col = mix(col, uCoreColor, core * 0.85 * p.z);
      alpha = max(alpha, max(body, glow));
    }

    if (alpha < 0.003) discard;
    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`;

export type Route = {
  /** centreline, densely sampled */
  pts: THREE.Vector3[];
  cum: number[];
  len: number;
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  /** draw progress in world units */
  progress: number;
  opacity: number;
  /** The first `n` entries of `list` are shown; the rest of the slots go dark. */
  setPulses(list: Array<{ d: number; dir: number; k: number }>, n?: number): void;
};

/**
 * Round the interior corners of a polyline and sample it densely enough that
 * a pulse riding it looks continuous.
 */
export function filletPath(raw: THREE.Vector3[], radius = 0.22, step = 0.03): THREE.Vector3[] {
  const out: THREE.Vector3[] = [raw[0].clone()];
  const push = (p: THREE.Vector3) => {
    const last = out[out.length - 1];
    if (last.distanceTo(p) > 1e-5) out.push(p);
  };
  const lineTo = (b: THREE.Vector3) => {
    const a = out[out.length - 1];
    const n = Math.max(1, Math.ceil(a.distanceTo(b) / step));
    for (let k = 1; k <= n; k++) push(a.clone().lerp(b, k / n));
  };

  for (let i = 1; i < raw.length - 1; i++) {
    const a = raw[i - 1];
    const b = raw[i];
    const c = raw[i + 1];
    const u = b.clone().sub(a);
    const v = c.clone().sub(b);
    const lu = u.length();
    const lv = v.length();
    u.normalize();
    v.normalize();
    const cos = THREE.MathUtils.clamp(-u.dot(v), -1, 1); // interior angle between -u and v
    const theta = Math.acos(cos);
    if (theta > Math.PI - 0.05 || theta < 0.05) {
      lineTo(b);
      continue;
    }
    const t = Math.min(radius / Math.tan(theta / 2), lu * 0.5, lv * 0.5);
    const r = t * Math.tan(theta / 2);
    const t1 = b.clone().addScaledVector(u, -t);
    const t2 = b.clone().addScaledVector(v, t);
    const bis = u.clone().negate().add(v).normalize();
    const centre = b.clone().addScaledVector(bis, r / Math.sin(theta / 2));
    lineTo(t1);
    const s = t1.clone().sub(centre);
    const e = t2.clone().sub(centre);
    const a0 = Math.atan2(s.z, s.x);
    let a1 = Math.atan2(e.z, e.x);
    while (a1 - a0 > Math.PI) a1 -= Math.PI * 2;
    while (a1 - a0 < -Math.PI) a1 += Math.PI * 2;
    const n = Math.max(4, Math.ceil((Math.abs(a1 - a0) * r) / step));
    for (let k = 1; k <= n; k++) {
      const ang = a0 + ((a1 - a0) * k) / n;
      push(new THREE.Vector3(centre.x + Math.cos(ang) * r, b.y, centre.z + Math.sin(ang) * r));
    }
  }
  lineTo(raw[raw.length - 1]);
  return out;
}

/**
 * A ribbon on the ground along `raw`. `width` is the line's width in world
 * units; the strip is wider so pulses can glow past the line.
 */
export function createWire(
  raw: THREE.Vector3[],
  opts: { width?: number; color?: THREE.ColorRepresentation; opacity?: number; radius?: number } = {},
): Route {
  const width = opts.width ?? 0.03;
  const lineHalf = width / 2;
  const stripHalf = Math.max(lineHalf * 8, 0.2);
  const pts = filletPath(raw, opts.radius ?? 0.22);

  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i - 1].distanceTo(pts[i]));
  const len = cum[cum.length - 1];

  const n = pts.length;
  const pos = new Float32Array(n * 2 * 3);
  const dist = new Float32Array(n * 2);
  const lat = new Float32Array(n * 2);
  const dir = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    dir.subVectors(b, a);
    dir.y = 0;
    if (dir.lengthSq() < 1e-10) dir.set(1, 0, 0);
    dir.normalize();
    // perpendicular in the ground plane
    const px = -dir.z;
    const pz = dir.x;
    for (let s = 0; s < 2; s++) {
      const sign = s === 0 ? -1 : 1;
      const k = i * 2 + s;
      pos[k * 3] = p.x + px * stripHalf * sign;
      pos[k * 3 + 1] = p.y;
      pos[k * 3 + 2] = p.z + pz * stripHalf * sign;
      dist[k] = cum[i];
      lat[k] = stripHalf * sign;
    }
  }
  const idx: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    const a = i * 2;
    idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aDist', new THREE.BufferAttribute(dist, 1));
  geo.setAttribute('aLat', new THREE.BufferAttribute(lat, 1));
  geo.setIndex(idx);

  const pulses: THREE.Vector4[] = [];
  for (let i = 0; i < MAX_PULSES; i++) pulses.push(new THREE.Vector4(0, 1, 0, 0));

  const mat = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(opts.color ?? '#2B45D4') },
      uPulseColor: { value: new THREE.Color('#2B45D4') },
      uCoreColor: { value: new THREE.Color('#C9D3FF') },
      uOpacity: { value: 0 },
      uLen: { value: len },
      uProgress: { value: 0 },
      uLineHalf: { value: lineHalf },
      uHalf: { value: stripHalf },
      uPulses: { value: pulses },
    },
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 1;
  mesh.frustumCulled = false;

  const route: Route = {
    pts,
    cum,
    len,
    mesh,
    mat,
    progress: 0,
    opacity: opts.opacity ?? 0.5,
    setPulses(list, n = list.length) {
      for (let i = 0; i < MAX_PULSES; i++) {
        const p = list[i];
        if (i < n && p) pulses[i].set(p.d, p.dir, p.k, 0);
        else pulses[i].z = 0;
      }
    },
  };
  return route;
}

/** Distance along a route to a point on it (binary search over `cum`). */
export function pointAt(r: Route, d: number, out: THREE.Vector3): THREE.Vector3 {
  const { pts, cum } = r;
  if (d <= 0) return out.copy(pts[0]);
  if (d >= r.len) return out.copy(pts[pts.length - 1]);
  let lo = 1;
  let hi = cum.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (cum[mid] < d) lo = mid + 1;
    else hi = mid;
  }
  const k = (d - cum[lo - 1]) / (cum[lo] - cum[lo - 1] || 1);
  return out.copy(pts[lo - 1]).lerp(pts[lo], k);
}

/** A small flat connector where a line meets a module: a ring with a dot. */
export function createPort(color: THREE.ColorRepresentation, size = 0.075): THREE.Mesh {
  const s = new THREE.Shape();
  s.absarc(0, 0, size, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, size * 0.58, 0, Math.PI * 2, true);
  s.holes.push(hole);
  const ring = new THREE.ShapeGeometry(s, 24).rotateX(-Math.PI / 2);
  const dot = new THREE.CircleGeometry(size * 0.3, 20).rotateX(-Math.PI / 2);
  const pos = ring.getAttribute('position');
  const idx = ring.getIndex();
  const merged = new THREE.BufferGeometry();
  const p2 = dot.getAttribute('position');
  const all = new Float32Array((pos.count + p2.count) * 3);
  all.set(pos.array as Float32Array, 0);
  all.set(p2.array as Float32Array, pos.count * 3);
  const i2 = dot.getIndex();
  const index: number[] = [];
  if (idx) for (let i = 0; i < idx.count; i++) index.push(idx.getX(i));
  if (i2) for (let i = 0; i < i2.count; i++) index.push(i2.getX(i) + pos.count);
  merged.setAttribute('position', new THREE.BufferAttribute(all, 3));
  merged.setIndex(index);
  ring.dispose();
  dot.dispose();
  const mesh = new THREE.Mesh(
    merged,
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }),
  );
  mesh.renderOrder = 2;
  return mesh;
}

/**
 * Once a module is built, its still meshes are merged per material.
 *
 * A detailed module is 70-100 meshes, and the scene draws every one of them
 * in up to three passes (shadow, colour, occlusion). Merging what no longer
 * moves turns that into a dozen draw calls per module. Objects a module
 * still animates are listed in its `dynamic` and are left alone, as are
 * multi-material, mirrored and hidden meshes.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

type Bucket = {
  mat: THREE.Material;
  cast: boolean;
  receive: boolean;
  layers: number;
  order: number;
  geos: THREE.BufferGeometry[];
  meshes: THREE.Mesh[];
};

/**
 * Merge the visible, static meshes under `root` into one mesh per material.
 * Returns the geometries of the meshes that were taken out of the graph, so
 * the caller can dispose of them.
 */
export function mergeStatic(root: THREE.Object3D, dynamic: THREE.Object3D[] = []): THREE.BufferGeometry[] {
  const skip = new Set(dynamic);
  root.updateWorldMatrix(true, true);
  const toRoot = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const m4 = new THREE.Matrix4();
  const buckets = new Map<string, Bucket>();

  const walk = (o: THREE.Object3D, shown: boolean) => {
    if (skip.has(o)) return;
    const mesh = o as THREE.Mesh;
    const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
    const pos = mesh.isMesh ? mesh.geometry?.getAttribute('position') : undefined;
    if (
      mesh.isMesh &&
      shown &&
      mat &&
      !Array.isArray(mat) &&
      pos &&
      mesh.geometry.getAttribute('normal') &&
      mesh.matrixWorld.determinant() > 0
    ) {
      const src = mesh.geometry;
      const indexed = src.index !== null;
      const key = `${mat.uuid}|${mesh.castShadow}|${mesh.receiveShadow}|${mesh.layers.mask}|${mesh.renderOrder}|${indexed ? 'i' : 'n'}`;
      let b = buckets.get(key);
      if (!b) {
        b = { mat, cast: mesh.castShadow, receive: mesh.receiveShadow, layers: mesh.layers.mask, order: mesh.renderOrder, geos: [], meshes: [] };
        buckets.set(key, b);
      }
      // the same attributes on every piece, in the module's own space
      const g = indexed ? src.toNonIndexed() : src.clone();
      for (const name of Object.keys(g.attributes)) {
        if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
      }
      if (!g.getAttribute('uv')) {
        g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(pos.count * 2), 2));
      }
      g.applyMatrix4(m4.multiplyMatrices(toRoot, mesh.matrixWorld));
      b.geos.push(g);
      b.meshes.push(mesh);
    }
    for (const c of o.children) walk(c, shown && o.visible);
  };
  walk(root, true);

  const retired: THREE.BufferGeometry[] = [];
  for (const b of buckets.values()) {
    if (b.meshes.length < 2) {
      b.geos.forEach((g) => g.dispose());
      continue; // nothing to gain
    }
    const geo = mergeGeometries(b.geos, false);
    b.geos.forEach((g) => g.dispose());
    if (!geo) continue; // incompatible pieces: leave those meshes as they are
    const merged = new THREE.Mesh(geo, b.mat);
    merged.castShadow = b.cast;
    merged.receiveShadow = b.receive;
    merged.layers.mask = b.layers;
    merged.renderOrder = b.order;
    root.add(merged);
    for (const mesh of b.meshes) {
      mesh.parent?.remove(mesh);
      retired.push(mesh.geometry);
    }
  }
  return retired;
}

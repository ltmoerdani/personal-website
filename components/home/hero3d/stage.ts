/**
 * The hero's render pipeline: what makes the modules look like a product
 * render rather than flat-shaded boxes.
 *
 *   light     a soft studio environment (image-based, for reflections and
 *             fill) plus a warm key light that casts the shadows, a cool rim
 *             light for edge separation, and a sky/ground fill
 *   shadows   the key light's shadow map, caught on a transparent ground
 *             plane so the page's own background shows through
 *   occlusion screen-space ambient occlusion (GTAO) on the high tier: the
 *             creases between parts and the contact with the ground darken
 *   output    Khronos PBR Neutral tone mapping (keeps the brand blue true on
 *             a bright scene) and the sRGB transfer, done in one final pass
 *             that un-premultiplies first so edges stay clean over the page
 *
 * The canvas stays transparent. Objects on LAYER_NO_AO are drawn normally
 * but are left out of the occlusion pass (lines, glass, glows).
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import type { Quality } from './kit';

export const LAYER_NO_AO = 1;

/** Dev-only overrides for looking at the render; the hero never passes these. */
export type Tune = {
  ao?: {
    view?: 'ao' | 'off';
    radius?: number;
    samples?: number;
    scale?: number;
    distanceExponent?: number;
    thickness?: number;
    blend?: number;
    pd?: { radius?: number; rings?: number; samples?: number; lumaPhi?: number; depthPhi?: number; normalPhi?: number };
  };
  /** share of the frame resolution the occlusion is computed at (1 = full) */
  aoScale?: number;
  /** MSAA samples on the composer's render target (0 = none) */
  msaa?: number;
  /** render the composer in 16-bit float instead of 8-bit sRGB */
  hdr?: boolean;
  shadowRadius?: number;
  shadowIntensity?: number;
  shadowMap?: number;
  /** 'vsm' blurs the shadow map for wide, smooth penumbras */
  shadowType?: 'pcf' | 'vsm';
  env?: number;
  sun?: number;
  rim?: number;
  sky?: number;
  exposure?: number;
};

export type Stage = {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  /** the key light; aim it with `sun.target` and add `sun.target` to the scene */
  sun: THREE.DirectionalLight;
  render(camera: THREE.Camera): void;
  resize(w: number, h: number, dpr: number): void;
  dispose(): void;
};

const FINAL_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FINAL_FRAG = /* glsl */ `
  #include <tonemapping_pars_fragment>
  uniform sampler2D tDiffuse;
  varying vec2 vUv;
  void main() {
    vec4 c = texture2D(tDiffuse, vUv);
    if (c.a > 0.0) {
      c.rgb /= c.a; // the buffer is premultiplied: undo that before the transfer
      c.rgb = NeutralToneMapping(c.rgb);
      c.rgb = sRGBTransferOETF(vec4(c.rgb, 1.0)).rgb;
      c.rgb *= c.a;
    }
    gl_FragColor = c;
  }
`;

/**
 * A soft white studio as an environment map: a bright ceiling fading to a
 * pale blue floor, one large warm key panel, a cool fill and a rim strip.
 */
function buildStudio(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const env = new THREE.Scene();

  const sky = new THREE.SphereGeometry(40, 48, 24);
  const top = new THREE.Color().setRGB(1.5, 1.5, 1.52);
  const mid = new THREE.Color().setRGB(0.92, 0.95, 1.02);
  const low = new THREE.Color().setRGB(0.55, 0.62, 0.82);
  const pos = sky.getAttribute('position');
  const col = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const t = pos.getY(i) / 40;
    if (t >= 0) c.copy(mid).lerp(top, Math.pow(t, 0.7));
    else c.copy(mid).lerp(low, Math.pow(-t, 0.6));
    col[i * 3] = c.r;
    col[i * 3 + 1] = c.g;
    col[i * 3 + 2] = c.b;
  }
  sky.setAttribute('color', new THREE.BufferAttribute(col, 3));
  env.add(new THREE.Mesh(sky, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));

  const panel = (w: number, h: number, rgb: [number, number, number], at: [number, number, number]) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(rgb[0], rgb[1], rgb[2]), side: THREE.DoubleSide }),
    );
    m.position.set(at[0], at[1], at[2]);
    m.lookAt(0, 0, 0);
    env.add(m);
  };
  panel(18, 12, [5.5, 5.3, 5.0], [-16, 22, 12]); // key, warm
  panel(14, 14, [1.5, 1.6, 1.8], [22, 8, 14]); // fill, cool
  panel(22, 6, [3.2, 3.4, 3.8], [8, 10, -24]); // rim strip

  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(env, 0.035, 0.1, 100);
  pmrem.dispose();
  env.traverse((o) => {
    const m = o as THREE.Mesh;
    m.geometry?.dispose();
    (m.material as THREE.Material | undefined)?.dispose();
  });
  return target;
}

export function createStage(host: HTMLElement, q: Quality, tune: Tune = {}): Stage {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: q === 'low' ? 'low-power' : 'high-performance',
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  // VSM blurs the shadow map itself, which gives the wide, smooth penumbra of
  // a soft box; PCF's fixed-size filter leaves visible streaks on a white scene.
  const vsm = (tune.shadowType ?? (q === 'low' ? 'pcf' : 'vsm')) === 'vsm';
  renderer.shadowMap.type = vsm ? THREE.VSMShadowMap : THREE.PCFShadowMap;
  // the shadow map is drawn once per frame, not once per render call
  renderer.shadowMap.autoUpdate = false;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  /* ── light ─────────────────────────────────────────────────────────── */

  const studio = buildStudio(renderer);
  scene.environment = studio.texture;
  scene.environmentIntensity = tune.env ?? 0.42;

  const sky = new THREE.HemisphereLight(0xffffff, 0xc7d3f6, tune.sky ?? 0.1);
  scene.add(sky);

  const sun = new THREE.DirectionalLight(0xfff6ea, tune.sun ?? 0.85);
  sun.position.set(-5.5, 11, 4.5);
  sun.castShadow = true;
  // VSM blurs the map, so a smaller one is as soft and far cheaper to blur
  const sm = tune.shadowMap ?? (vsm ? 1024 : q === 'high' ? 2048 : 1024);
  sun.shadow.mapSize.set(sm, sm);
  sun.shadow.radius = tune.shadowRadius ?? (vsm ? 8 : 2.5);
  if (vsm) sun.shadow.blurSamples = 20;
  sun.shadow.bias = vsm ? -0.0002 : -0.0005;
  sun.shadow.normalBias = vsm ? 0.01 : 0.02;
  // a full-strength shadow is the fastest way to make a white scene look CG
  sun.shadow.intensity = tune.shadowIntensity ?? 0.75;
  const sc = sun.shadow.camera;
  sc.left = -6.5;
  sc.right = 6.5;
  sc.top = 6.5;
  sc.bottom = -6.5;
  sc.near = 1;
  sc.far = 32;
  scene.add(sun);
  scene.add(sun.target);

  // a cool light from behind, opposite the key: picks out the far edges
  const rim = new THREE.DirectionalLight(0xdfe8ff, tune.rim ?? 0.3);
  rim.position.set(6, 5, -7);
  scene.add(rim);

  /* ── the ground: catches shadows, otherwise invisible ──────────────── */

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.ShadowMaterial({ color: 0x2a3f8f, opacity: 0.3 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  /* ── post-processing (high tier) ───────────────────────────────────── */

  let composer: EffectComposer | null = null;
  let renderPass: RenderPass | null = null;
  let ao: GTAOPass | null = null;
  let finalPass: ShaderPass | null = null;
  const aoCam = new THREE.OrthographicCamera();

  if (q === 'high' && tune.ao?.view !== 'off') {
    // 8-bit sRGB keeps perceptual precision (no banding in the soft shadows)
    // and its MSAA resolve is a fast hardware blit. The scene is lit to stay
    // within 0..1, so it does not need a float target; `hdr` is there to compare.
    const samples = tune.msaa ?? 4;
    const target = tune.hdr
      ? new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples })
      : new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, colorSpace: THREE.SRGBColorSpace, samples });
    composer = new EffectComposer(renderer, target);
    renderPass = new RenderPass(scene, aoCam);
    composer.addPass(renderPass);

    const t = tune.ao ?? {};
    ao = new GTAOPass(scene, aoCam, 4, 4);
    ao.updateGtaoMaterial({
      radius: t.radius ?? 0.32,
      distanceExponent: t.distanceExponent ?? 1.4,
      thickness: t.thickness ?? 1,
      distanceFallOff: 1,
      scale: t.scale ?? 1.15,
      samples: t.samples ?? 32,
      screenSpaceRadius: false,
    });
    // The stock denoise settings keep every depth and normal edge, which leaves
    // salt-and-pepper speckle along silhouettes. Blurring across edges gives a
    // clean, soft occlusion; the page background is unaffected either way.
    ao.updatePdMaterial({
      lumaPhi: t.pd?.lumaPhi ?? 10,
      depthPhi: t.pd?.depthPhi ?? 4,
      normalPhi: t.pd?.normalPhi ?? 1,
      radius: t.pd?.radius ?? 6,
      radiusExponent: 1,
      rings: t.pd?.rings ?? 3,
      samples: t.pd?.samples ?? 32,
    });
    ao.blendIntensity = t.blend ?? 0.5;
    if (t.view === 'ao') ao.output = GTAOPass.OUTPUT.AO;
    // Occlusion is low-frequency: computing it at half resolution costs a
    // quarter of the work, and the blur that cleans it hides the upsampling.
    const aoScale = tune.aoScale ?? 0.5;
    const fullSetSize = ao.setSize.bind(ao);
    ao.setSize = (width: number, height: number) =>
      fullSetSize(Math.max(1, Math.round(width * aoScale)), Math.max(1, Math.round(height * aoScale)));
    composer.addPass(ao);

    finalPass = new ShaderPass(
      new THREE.ShaderMaterial({
        uniforms: { tDiffuse: { value: null }, toneMappingExposure: { value: 1 } },
        vertexShader: FINAL_VERT,
        fragmentShader: FINAL_FRAG,
        blending: THREE.NoBlending,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    composer.addPass(finalPass);
  }

  return {
    renderer,
    scene,
    sun,
    render(camera) {
      renderer.shadowMap.needsUpdate = true;
      if (!composer || !renderPass) {
        renderer.render(scene, camera);
        return;
      }
      // the occlusion pass sees layer 0 only, from a camera kept in step with the real one
      aoCam.copy(camera as THREE.OrthographicCamera);
      aoCam.layers.set(0);
      aoCam.updateMatrixWorld(true);
      renderPass.camera = camera;
      composer.render();
    },
    resize(w, h, dpr) {
      renderer.toneMappingExposure = tune.exposure ?? 1;
      if (finalPass) finalPass.material.uniforms.toneMappingExposure.value = tune.exposure ?? 1;
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      if (composer) {
        // MSAA is the most expensive part of the pipeline and its cost is paid
        // per pixel: four samples on small or low-density canvases, where edges
        // show most; fewer on large high-density ones, which are already dense.
        const px = w * h * dpr * dpr;
        const samples = tune.msaa ?? (px <= 2.6e6 ? 4 : px <= 4.0e6 ? 2 : 0);
        for (const rt of [composer.renderTarget1, composer.renderTarget2]) {
          if (rt.samples !== samples) {
            rt.samples = samples;
            rt.dispose(); // rebuilt with the new sample count on next use
          }
        }
        composer.setPixelRatio(dpr);
        composer.setSize(w, h);
      }
    },
    dispose() {
      composer?.dispose();
      ao?.dispose();
      finalPass?.dispose();
      studio.dispose();
      ground.geometry.dispose();
      (ground.material as THREE.Material).dispose();
      renderer.dispose();
    },
  };
}

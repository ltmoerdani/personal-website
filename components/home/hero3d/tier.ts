/**
 * Render-quality tier detection for the hero WebGL scene.
 *
 * Picks a coarse capability tier (none / low / mid / high) from WebGL support,
 * the reported GPU renderer, core count, device memory and pointer type, so the
 * hero can scale its pixel ratio to what the device can actually draw.
 * Browser-only: on the server it always reports 'none'.
 */

export type Tier = 'none' | 'low' | 'mid' | 'high';

interface NetworkInformationLike {
  saveData?: boolean;
}

interface NavigatorWithHints {
  connection?: NetworkInformationLike;
  deviceMemory?: number;
}

interface LoseContextExtension {
  loseContext(): void;
}

const VALID_TIERS: readonly Tier[] = ['none', 'low', 'mid', 'high'];

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|software|basic render/;
const HIGH_RENDERER = /apple m\d|apple gpu|nvidia|geforce|rtx|radeon rx|radeon pro|\barc\b/;
const LOW_RENDERER =
  /mali-[gt]\d{1,2}\b|adreno \(tm\) [1-5]\d\d|powervr|intel\(r\) (hd|uhd) graphics [1-6]\d\d\b/;

export const TIER_DPR: Record<Exclude<Tier, 'none'>, { min: number; max: number }> = {
  low: { min: 0.6, max: 1 },
  mid: { min: 0.75, max: 1.5 },
  high: { min: 1, max: 1.75 },
};

function readOverride(): Tier | null {
  const value = new URLSearchParams(window.location.search).get('tier');
  return value !== null && (VALID_TIERS as readonly string[]).includes(value)
    ? (value as Tier)
    : null;
}

function readRenderer(gl: WebGL2RenderingContext): string {
  const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
  const raw = debugInfo
    ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
    : gl.getParameter(gl.RENDERER);
  return typeof raw === 'string' ? raw.toLowerCase() : '';
}

export function detectTier(): Tier {
  if (typeof window === 'undefined') return 'none';

  const override = readOverride();
  if (override !== null) return override;

  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2');
  if (!gl) return 'none';

  let renderer = '';
  try {
    renderer = readRenderer(gl);
    const loseContext = gl.getExtension('WEBGL_lose_context') as LoseContextExtension | null;
    loseContext?.loseContext();
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }

  const nav = navigator as Navigator & NavigatorWithHints;
  if (nav.connection?.saveData === true) return 'none';
  if (SOFTWARE_RENDERER.test(renderer)) return 'none';

  const cores = navigator.hardwareConcurrency || 4;
  const mem = nav.deviceMemory || 8;
  const mobile = window.matchMedia('(pointer: coarse)').matches;

  if (!mobile && cores >= 8 && HIGH_RENDERER.test(renderer)) return 'high';
  if (mem <= 4 || cores <= 4 || LOW_RENDERER.test(renderer)) return 'low';
  return 'mid';
}

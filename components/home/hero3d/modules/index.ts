/**
 * The modules of the hero scene, in the order they are drawn and built, and
 * where each plot sits on the drawing.
 *
 * On screen (the camera looks from +x +z): x - z runs to the right, x + z
 * runs toward the viewer. The plots are spread wide and shallow so the whole
 * system fits the band between the headline and the buttons.
 */
import type { ModuleSpec } from '../kit';
import core from './core';
import shop from './shop';
import stock from './stock';
import phone from './phone';
import laptop from './laptop';
import dash from './dash';
import gears from './gears';
import printer from './printer';

const LAYOUT: Record<string, { x: number; z: number }> = {
  core: { x: 0, z: 0 },
  shop: { x: 1.8, z: 1.6 },
  stock: { x: -2.65, z: 1.75 },
  phone: { x: -0.65, z: 2.55 },
  laptop: { x: 2.65, z: -0.95 },
  dash: { x: 1.65, z: -2.65 },
  gears: { x: -0.5, z: -2.1 },
  printer: { x: -2.25, z: -0.25 },
};

export const MODULES: ModuleSpec[] = [core, shop, stock, phone, laptop, dash, gears, printer].map((m) => ({
  ...m,
  ...LAYOUT[m.key],
}));

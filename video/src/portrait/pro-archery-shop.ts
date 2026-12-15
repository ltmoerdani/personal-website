import type { CamKey } from '../lib/Camera';

// Portrait cut for the pro-archery-shop exhibit (13 s, 390 frames). Scene timings from
// src/exhibits/ProArcheryShop.tsx: landing hero + "Shop" press at 84; storefront slides in
// 90-104; listing cards 120-165 (Easton X10 click at 165); product page 168-182; qty + at 215;
// Add to Cart at 245 (toast 246); camera pans to the cart badge 262-278 (badge 278, pencil
// ring 282, note 300); back to the landing frame-0 framing 352-368; loop fade 380-390.
// Scene coords are canvas px = app px * 1.111.
export const background = '#0a0a0a';
export const keys: CamKey[] = [
  [0, 640, 400, 1.7], // landing: header nav + hero CTA
  [78, 640, 400, 1.7],
  [96, 590, 430, 1.7], // storefront listing: the Easton X10 card (click at 165) and its neighbour
  [166, 590, 430, 1.7],
  [182, 1000, 422, 1.6], // product page: quantity, Add to Cart, toast
  [262, 1000, 422, 1.6],
  [278, 1300, 375, 1.8], // cart badge (278) + pencil ring (282) + note (300)
  [352, 1300, 375, 1.8],
  [368, 640, 400, 1.7], // back to the landing frame-0 framing
  [390, 640, 400, 1.7],
];

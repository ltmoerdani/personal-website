import React from 'react';
import { AbsoluteFill, Img, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion';
import { AppFrame } from '../lib/AppFrame';
import { INTER, MONO } from '../lib/fonts';
import { t, s, rp, path, W } from '../lib/motion';
import { Cursor } from '../lib/Cursor';
import { Circle, Note, PENCIL, PENCIL_ON_DARK } from '../lib/redline';
import { Icon } from '../lib/Icon';

/**
 * PRO Archery consumer side: the public landing page (RCD/proarchery/landing-page)
 * flows into its storefront (RCD/proarchery/shops/frontend): catalogue, product
 * page, add to cart. Light storefront under a dark header, as in the source.
 * Both screens are 1440x900 app px (AppFrame scale 1.111 on the 1600x1000 canvas).
 * Values come from the source: Tailwind/MUI classes resolved to px, the landing's
 * Inter, the storefront's Figtree (ttf copied to public/pro-archery-shop/fonts).
 */

export const SECONDS = 13;
const TOTAL = s(SECONDS); // 390

/* ---------- Story timing (global frames, 30 fps) ---------- */
const PRESS_SHOP = 84; // landing: "Shop" in the header
const SLIDE_A = 90; // landing slides out, storefront slides in
const SLIDE_B = 104;
const CARD_CLICK = 165; // Easton X10 card, first row
const PDP_A = 168; // listing -> product page (crossfade)
const PDP_B = 176;
const QTY_CLICK = 215; // quantity +
const ADD_CLICK = 245; // Add to Cart
const TOAST_IN = 246; // "Added to cart" toast
const BADGE_IN = 278; // header badge 0 -> 2 (a beat after the toast, once the view has reached the header)
const TOAST_OUT = 296;
const CIRCLE_AT = 282; // pencil ring on the cart badge
const NOTE_AT = 300; // margin note types in
const RED_OUT = 358; // redline fades before the return
const RED_GONE = 368;
const RETURN = 370; // storefront slides out, landing frame-0 state slides in
const RETURN_END = 384;

/* Cursor, canvas px (app px x 1.111). One pointer for the whole clip. */
const CURSOR_KEYS: [number, number, number][] = [
  [0, 760, 520], // over the hero: already moving at frame 0
  [26, 900, 300],
  [52, 548, 46], // onto the header's "Shop"
  [72, 552, 46],
  [84, 552, 46], // press
  [104, 552, 46],
  [120, 760, 380], // glide across the first row
  [136, 860, 380],
  [150, 620, 380],
  [160, 455, 392], // Easton X10 card
  [165, 455, 392], // click
  [180, 937, 409], // quantity plus on the product page
  [212, 937, 409],
  [215, 937, 409], // click +
  [228, 1007, 484], // Add to Cart
  [243, 1007, 484],
  [262, 1007, 484], // click at 245
  [290, 1180, 330],
  [340, 1100, 300],
  [370, 1100, 300],
  [384, 760, 520], // back to the frame-0 position
  [389, 760, 520],
];
const CLICKS = [PRESS_SHOP, CARD_CLICK, QTY_CLICK, ADD_CLICK];
const APPK = 1440 / 1600; // canvas px -> app px

/** Button press: down over 3 frames, up over 5 (CSS :active). */
const pressAt = (f: number, at: number) => t(f, at, at + 3) - t(f, at + 3, at + 8);

/* ---------- Hit boxes, app px (hover states are derived from the cursor) ---------- */
type Box = { x: number; y: number; w: number; h: number };
type P = { x: number; y: number };
const inside = (p: P, b: Box) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
const SHOP_NAV: Box = { x: 452, y: 18, w: 96, h: 40 }; // landing header "Shop"
const CARD_W = 202.4;
const CARD_H = 326;
const CARD_X = (i: number) => 308 + i * (CARD_W + 24);
const CARD_Y = (r: number) => 256 + r * (CARD_H + 24);
const cardBox = (i: number, r: number): Box => ({ x: CARD_X(i), y: CARD_Y(r), w: CARD_W, h: CARD_H });
const PLUS: Box = { x: 825, y: 368, w: 36, h: 40 }; // qty pill, right button
const ADD_BTN: Box = { x: 740, y: 412, w: 332, h: 48 };

/* ---------- Icons: verbatim markup (lucide-react 0.545 on the landing, MUI / react-icons in the storefront) ---------- */
const LUCIDE = {
  briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /><rect width="20" height="14" x="2" y="6" rx="2" />',
  search: '<path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" />',
  cart: '<circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />',
  chevron_down: '<path d="m6 9 6 6 6-6" />',
  chevron_left: '<path d="m15 18-6-6 6-6" />',
  chevron_right: '<path d="m9 18 6-6-6-6" />',
};
const MUI = {
  cart: 'M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2M1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2',
  search: 'M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14',
  arrow_down: 'M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z',
  chevron_right: 'M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
};
const REACT = {
  fi_cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
  bag: '<path fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="m320 264-89.6 112-38.4-44.88"/><path fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M80 176a16 16 0 0 0-16 16v216c0 30.24 25.76 56 56 56h272c30.24 0 56-24.51 56-54.75V192a16 16 0 0 0-16-16zm80 0v-32a96 96 0 0 1 96-96h0a96 96 0 0 1 96 96v32"/>',
  eye: '<path d="M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"/><path d="M12 3.5c3.432 0 6.124 1.534 8.054 3.241 1.926 1.703 3.132 3.61 3.616 4.46a1.6 1.6 0 0 1 0 1.598c-.484.85-1.69 2.757-3.616 4.461-1.929 1.706-4.622 3.24-8.054 3.24-3.432 0-6.124-1.534-8.054-3.24C2.02 15.558.814 13.65.33 12.8a1.6 1.6 0 0 1 0-1.598c.484-.85 1.69-2.757 3.616-4.462C5.875 5.034 8.568 3.5 12 3.5ZM1.633 11.945a.115.115 0 0 0-.017.055c.001.02.006.039.017.056.441.774 1.551 2.527 3.307 4.08C6.691 17.685 9.045 19 12 19c2.955 0 5.31-1.315 7.06-2.864 1.756-1.553 2.866-3.306 3.307-4.08a.111.111 0 0 0 .017-.056.111.111 0 0 0-.017-.056c-.441-.773-1.551-2.527-3.307-4.08C17.309 6.315 14.955 5 12 5 9.045 5 6.69 6.314 4.94 7.865c-1.756 1.552-2.866 3.306-3.307 4.08Z"/>',
  heart: '<path d="M349.6 64c-36.4 0-70.7 16.7-93.6 43.9C233.1 80.7 198.8 64 162.4 64 97.9 64 48 114.2 48 179.1c0 79.5 70.7 143.3 177.8 241.7L256 448l30.2-27.2C393.3 322.4 464 258.6 464 179.1 464 114.2 414.1 64 349.6 64zm-80.8 329.3l-4.2 3.9-8.6 7.8-8.6-7.8-4.2-3.9c-50.4-46.3-94-86.3-122.7-122-28-34.7-40.4-63.1-40.4-92.2 0-22.9 8.4-43.9 23.7-59.3 15.2-15.4 36-23.8 58.6-23.8 26.1 0 52 12.2 69.1 32.5l24.5 29.1 24.5-29.1c17.1-20.4 43-32.5 69.1-32.5 22.6 0 43.4 8.4 58.7 23.8 15.3 15.4 23.7 36.5 23.7 59.3 0 29-12.5 57.5-40.4 92.2-28.8 35.7-72.3 75.7-122.8 122z"/>',
  plus: '<path d="M368.5 240H272v-96.5c0-8.8-7.2-16-16-16s-16 7.2-16 16V240h-96.5c-8.8 0-16 7.2-16 16 0 4.4 1.8 8.4 4.7 11.3 2.9 2.9 6.9 4.7 11.3 4.7H240v96.5c0 4.4 1.8 8.4 4.7 11.3 2.9 2.9 6.9 4.7 11.3 4.7 8.8 0 16-7.2 16-16V272h96.5c8.8 0 16-7.2 16-16s-7.2-16-16-16z"/>',
  minus: '<path d="M368.5 240h-225c-8.8 0-16 7.2-16 16 0 4.4 1.8 8.4 4.7 11.3 2.9 2.9 6.9 4.7 11.3 4.7h225c8.8 0 16-7.2 16-16s-7.2-16-16-16z"/>',
};

const Lu: React.FC<{ n: keyof typeof LUCIDE; size?: number; color?: string; sw?: number }> = ({ n, size = 16, color = 'currentColor', sw = 2 }) => (
  <Icon svg={LUCIDE[n]} size={size} color={color} strokeWidth={sw} />
);
const Mui: React.FC<{ d: string; size?: number; color?: string }> = ({ d, size = 20, color = 'currentColor' }) => (
  <Icon svg={`<path d="${d}"/>`} size={size} color={color} fill="currentColor" stroke="none" viewBox="0 0 24 24" />
);

/* ---------- Figtree (storefront face, next/font/local in the shop) ---------- */
const FIG = 'Figtree';
const FIG_FILES: [number, string][] = [
  [400, 'Regular'],
  [500, 'Medium'],
  [600, 'SemiBold'],
  [700, 'Bold'],
  [900, 'Black'],
];
if (typeof document !== 'undefined' && typeof FontFace !== 'undefined') {
  const hold = delayRender('Figtree');
  Promise.all(
    FIG_FILES.map(([w, name]) => {
      const face = new FontFace(FIG, `url(${staticFile(`pro-archery-shop/fonts/Figtree-${name}.ttf`)})`, { weight: String(w) });
      (document.fonts as unknown as { add: (f: FontFace) => void }).add(face);
      return face.load();
    }),
  )
    .then(() => continueRender(hold))
    .catch((e) => {
      console.error('Figtree failed to load', e);
      continueRender(hold);
    });
}

/* ---------- Colours ---------- */
const BRAND = '#FF0A1B'; // landing --brand (CSS value)
const SHOP_RED = '#FF000D'; // storefront primary
const BLACK_HDR = 'rgba(0,0,0,0.95)';
const WHITE = '#FFFFFF';

/* ================= LANDING (landing-page, 1440 wide, hero visible) ================= */

const Landing: React.FC<{ lf: number; shopHover: boolean }> = ({ lf, shopHover }) => {
  const zoom = 1.1 - 0.1 * t(lf, 0, 90); // hero-zoom: scale(1.1) -> scale(1)
  const navItem = (label: string, on = false, hover = false, chevron = false) => (
    <div
      key={label}
      style={{
        whiteSpace: 'nowrap',
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        padding: '6px 8px',
        borderRadius: 8,
        fontSize: 16,
        fontWeight: 600,
        lineHeight: '24px',
        color: hover ? BRAND : WHITE,
        background: on ? BRAND : 'transparent',
      }}
    >
      {label}
      {chevron && <Lu n="chevron_down" size={16} />}
    </div>
  );
  const sq = (child: React.ReactNode) => (
    <div style={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', color: WHITE, flexShrink: 0 }}>{child}</div>
  );
  return (
    <AbsoluteFill style={{ background: '#000', fontFamily: INTER, color: WHITE }}>
      {/* SiteHeader: sticky, bg-black/95, border-b #1a1a1a, px-6 inside max-w-7xl (1280) */}
      <header style={{ position: 'absolute', left: 0, top: 0, width: 1440, height: 73, boxSizing: 'border-box', background: BLACK_HDR, borderBottom: '1px solid #1a1a1a', zIndex: 5 }}>
        <div style={{ position: 'absolute', left: 104, top: 0, width: 1232, height: 72, display: 'flex', alignItems: 'center', gap: 16 }}>
          <Img src={staticFile('pro-archery-shop/logo-pro-white.png')} style={{ height: 32, width: 155, flexShrink: 0 }} />
          <nav style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: 8 }}>
            {navItem('Home', true)}
            {navItem('Shop', false, shopHover, true)}
            {navItem('Club')}
            {navItem('Events')}
            {navItem('Support')}
            {navItem('Warranty')}
            {navItem('About')}
          </nav>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: BRAND, color: WHITE, padding: '8px 12px', fontSize: 14, fontWeight: 700, lineHeight: '20px', whiteSpace: 'nowrap' }}>
              <Lu n="briefcase" size={16} color={WHITE} />
              Become a dealer
            </div>
            {sq(<Lu n="search" size={20} color={WHITE} />)}
            {sq(<Lu n="cart" size={20} color={WHITE} />)}
            {sq(<Lu n="user" size={24} color={WHITE} />)}
          </div>
        </div>
      </header>

      {/* HeroSlider slide 1: min-h 90vh (810 at 900), bg-black, overlay gradient, centred */}
      <section style={{ position: 'absolute', left: 0, top: 73, width: 1440, height: 810, overflow: 'hidden', background: '#000' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${staticFile('pro-archery-shop/hero-home-1.jpg')})`, backgroundSize: 'cover', backgroundPosition: 'center', transform: `scale(${zoom})` }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.6) 70%, rgba(0,0,0,0.95) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
          <Img src={staticFile('pro-archery-shop/logo-pro-white.png')} style={{ height: 64, width: 310, opacity: 0.9, marginBottom: 24 }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, fontSize: 48, fontWeight: 700, letterSpacing: '-0.05em', lineHeight: 1, color: WHITE, marginBottom: 16 }}>
            <span>EQUIP</span>
            <Img src={staticFile('pro-archery-shop/red-arrow.png')} style={{ height: 24, width: 34 }} />
            <span>TRAIN</span>
            <Img src={staticFile('pro-archery-shop/red-arrow.png')} style={{ height: 24, width: 34 }} />
            <span>COMPETE</span>
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.4em', color: 'rgba(255,255,255,0.8)', marginBottom: 32 }}>BE AN ARCHER BE A PRO</div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '16px 32px', background: BRAND, color: WHITE, fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', lineHeight: '20px' }}>
            EXPLORE GEAR
          </div>
        </div>
        {/* prev / next: h-12 w-12, bg-black/30, border white/10 */}
        {[16, undefined].map((left, i) => (
          <div key={i} style={{ position: 'absolute', top: 381, left, right: left === undefined ? 16 : undefined, width: 48, height: 48, boxSizing: 'border-box', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: WHITE }}>
            <Lu n={i === 0 ? 'chevron_left' : 'chevron_right'} size={20} color={WHITE} />
          </div>
        ))}
        {/* dots: bottom-12, gap-6, active 48x2 brand, others 12x2 white/20 */}
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 48, display: 'flex', justifyContent: 'center', gap: 24 }}>
          <div style={{ width: 48, height: 2, background: BRAND }} />
          {[0, 1, 2, 3].slice(1).map((i) => (
            <div key={i} style={{ width: 12, height: 2, background: 'rgba(255,255,255,0.2)' }} />
          ))}
        </div>
      </section>
    </AbsoluteFill>
  );
};

/* ================= STOREFRONT (shops/frontend, MUI 1440) ================= */

type Prod = { brand: string; name: string; price: number; stock: 'in' | 'low' | 'left' | 'out'; img: string };
// Catalogue items with their own photos in the PRO Archery repo (landing-page/public/assets/products).
const PRODUCTS: Prod[] = [
  { brand: 'Easton', name: 'Easton X10 Carbon Arrow 3.2mm', price: 1250000, stock: 'in', img: 'easton-x10-3-2mm.png' },
  { brand: 'Fivics', name: 'Fivics Onix Riser', price: 3150000, stock: 'in', img: 'fivics-riser-onix.png' },
  { brand: 'Shibuya', name: 'Shibuya RC Pro G2 Recurve Sight 9"', price: 2450000, stock: 'low', img: 'shibuya-rc-pro-g2-recurve-sight.png' },
  { brand: 'Beiter', name: 'Beiter Out Nock 4.5/1X', price: 85000, stock: 'in', img: 'beiter-out-nock-4-5.png' },
  { brand: 'T.R.U. Ball', name: 'T.R.U. Ball Blade Pro Flex', price: 620000, stock: 'in', img: 'tru-ball-blade-pro-flex.png' },
  { brand: 'Archon', name: 'Archon Spotting Scope F1', price: 4900000, stock: 'in', img: 'archon-spotting-scope-f1.png' },
  { brand: 'Easton', name: 'Easton Avance Shaft 4mm', price: 485000, stock: 'left', img: 'easton-avance-shaft-4mm.png' },
  { brand: 'Fivics', name: 'Fivics Bowset Onix', price: 1890000, stock: 'in', img: 'fivics-bowset-onix.png' },
  { brand: 'Fivics', name: 'Fivics Bowset VX', price: 1650000, stock: 'out', img: 'fivics-bowset-vx.png' },
  { brand: 'Shibuya', name: 'Shibuya CP Pro G2 Compound Sight', price: 2750000, stock: 'in', img: 'shibuya-cp-pro-g2-compound-sight.png' },
];
const CHIP: Record<Prod['stock'], { label: string; bg: string; fg: string; bd: string }> = {
  in: { label: 'In Stock', bg: '#DCFCE7', fg: '#166534', bd: '#BBF7D0' },
  low: { label: 'Only 3 left', bg: '#FEF3C7', fg: '#92400E', bd: '#FDE68A' },
  left: { label: 'Only 4 left', bg: '#FEF3C7', fg: '#92400E', bd: '#FDE68A' },
  out: { label: 'Out of Stock', bg: '#FEE2E2', fg: '#991B1B', bd: '#FECACA' },
};
const IMG = CARD_W - 26; // 176.4: card inner width, 1:1 image

const ShopHeader: React.FC<{ badge: number; pop: number }> = ({ badge, pop }) => (
  <header style={{ position: 'absolute', left: 0, top: 0, width: 1440, height: 73, boxSizing: 'border-box', background: BLACK_HDR, borderBottom: '1px solid #1a1a1a', zIndex: 5, fontFamily: FIG }}>
    <Img src={staticFile('pro-archery-shop/shop-logo.png')} style={{ position: 'absolute', left: 24, top: 16.5, height: 40, width: 194 }} />
    {/* nav: lg gap 24; Shopping block is the active storefront item (bg primary, 700) */}
    <nav style={{ position: 'absolute', left: 242, top: 0, height: 73, display: 'flex', alignItems: 'center', gap: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 16px', background: SHOP_RED, color: WHITE, fontSize: 16, fontWeight: 700, whiteSpace: 'nowrap' }}>
        Shopping
        <Mui d={MUI.arrow_down} size={18} color={WHITE} />
      </div>
      {['Club', 'Events', 'Support', 'About'].map((l) => (
        <div key={l} style={{ fontSize: 16, fontWeight: 500, color: WHITE, whiteSpace: 'nowrap' }}>{l}</div>
      ))}
    </nav>
    {/* search: maxWidth 520, h 40, bg #0A0A0A, border #27272A, radius 8 */}
    <div style={{ position: 'absolute', left: 770, top: 16, width: 520, height: 40, boxSizing: 'border-box', background: '#0A0A0A', border: '1px solid #27272A', borderRadius: 8, display: 'flex', alignItems: 'center', padding: '0 40px 0 14px', fontSize: 14, color: '#A1A1AA' }}>
      Search name, SKU or brand
      <div style={{ position: 'absolute', right: 8, top: 10, width: 20, height: 20 }}>
        <Mui d={MUI.search} size={20} color="#A1A1AA" />
      </div>
    </div>
    {/* cart: IconButton 40x40 at the header's right edge; Badge error #E5342F, 20px high */}
    <div style={{ position: 'absolute', left: 1376, top: 16, width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#A1A1AA' }}>
      <Mui d={MUI.cart} size={22} color="#A1A1AA" />
    </div>
    {badge > 0 && (
      <div style={{ position: 'absolute', left: 1394, top: 12, minWidth: 20, height: 20, boxSizing: 'border-box', padding: '0 6px', borderRadius: 10, background: '#E5342F', color: WHITE, fontSize: 12, fontWeight: 600, lineHeight: '20px', textAlign: 'center', transform: `scale(${pop})`, transformOrigin: '50% 50%' }}>
        {badge}
      </div>
    )}
  </header>
);

const ProductCard: React.FC<{ p: Prod; i: number; r: number; hover: boolean }> = ({ p, i, r, hover }) => {
  const c = CHIP[p.stock];
  return (
    <div style={{ position: 'absolute', left: CARD_X(i), top: CARD_Y(r), width: CARD_W, height: CARD_H, boxSizing: 'border-box', border: '1px solid #C4CDD5', padding: 12, display: 'flex', flexDirection: 'column', gap: 12, background: WHITE, boxShadow: hover ? '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)' : 'none', fontFamily: FIG }}>
      <div style={{ position: 'relative', width: IMG, height: IMG, flex: 'none', background: '#F9FAFB', overflow: 'hidden' }}>
        <Img src={staticFile(`pro-archery-shop/products/${p.img}`)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${hover ? 1.05 : 1})` }} />
        {/* hover actions: 36px circles, rgba(0,0,0,.75), bottom 12, gap 8 */}
        {hover && (
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 12, display: 'flex', justifyContent: 'center', gap: 8 }}>
            {[REACT.eye, REACT.heart].map((svg, k) => (
              <div key={k} style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: WHITE }}>
                <Icon svg={svg} size={k === 0 ? 20 : 18} color={WHITE} fill="currentColor" stroke="none" viewBox={k === 0 ? '0 0 24 24' : '0 0 512 512'} />
              </div>
            ))}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <span style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#637381', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.brand}</span>
        <span style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.02em', padding: '2px 6px', borderRadius: 2, border: `0.5px solid ${c.bd}`, background: c.bg, color: c.fg, whiteSpace: 'nowrap', flex: 'none' }}>{c.label}</span>
      </div>
      <div style={{ fontSize: 16, fontWeight: 700, lineHeight: '20px', color: hover ? SHOP_RED : '#161C24', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.name}</div>
      <div style={{ marginTop: 'auto', fontSize: 18, fontWeight: 700, lineHeight: '22px', color: '#161C24' }}>{rp(p.price)}</div>
    </div>
  );
};

const Listing: React.FC<{ ap: P }> = ({ ap }) => {
  const sidebarTitle = (title: string, open = true) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 12 }}>
      <span style={{ fontSize: 14, fontWeight: 700, color: '#161C24' }}>{title}</span>
      <Icon svg={LUCIDE.chevron_down} size={16} color="#637381" style={{ transform: open ? 'rotate(180deg)' : 'none' }} />
    </div>
  );
  const check = (label: string, count?: number) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, height: 28, fontSize: 14, color: '#161C24' }}>
      <div style={{ width: 16, height: 16, boxSizing: 'border-box', border: '1.5px solid #919EAB', borderRadius: 2 }} />
      <span style={{ flex: 1 }}>{label}</span>
      {count !== undefined && <span style={{ fontSize: 13, color: '#637381' }}>{count}</span>}
    </div>
  );
  return (
    <>
      {/* breadcrumb, H1 and subtitle: LightSection bg #FFFFFF, Container xl px 24 */}
      <div style={{ position: 'absolute', left: 24, top: 90, display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#637381', fontFamily: FIG }}>
        Home <span>›</span> <span style={{ color: '#161C24' }}>Products</span>
      </div>
      <div style={{ position: 'absolute', left: 24, top: 112, fontSize: 30, fontWeight: 700, lineHeight: '36px', color: '#161C24', fontFamily: FIG }}>All Products</div>
      <div style={{ position: 'absolute', left: 24, top: 150, fontSize: 16, lineHeight: '24px', color: '#637381', fontFamily: FIG }}>Find the archery gear you need</div>

      {/* filter sidebar: 260 wide, Filter By + Delete All, sections with border-bottom #C4CDD5 */}
      <aside style={{ position: 'absolute', left: 24, top: 200, width: 260, fontFamily: FIG }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 16, borderBottom: '1px solid #C4CDD5', marginBottom: 20 }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: '#161C24' }}>Filter By</span>
          <span style={{ fontSize: 12, color: '#637381', textDecoration: 'underline' }}>Delete All</span>
        </div>
        <div style={{ paddingBottom: 20, marginBottom: 20, borderBottom: '1px solid #C4CDD5' }}>
          {sidebarTitle('Stock status')}
          {check('In stock')}
        </div>
        <div style={{ paddingBottom: 20, marginBottom: 20, borderBottom: '1px solid #C4CDD5' }}>
          {sidebarTitle('Manufacturer')}
          {check('Archon', 1)}
          {check('Beiter', 1)}
          {check('Easton', 2)}
          {check('Fivics', 3)}
          {check('Shibuya', 2)}
          {check('T.R.U. Ball', 1)}
        </div>
        <div style={{ paddingBottom: 20, marginBottom: 20, borderBottom: '1px solid #C4CDD5' }}>
          {sidebarTitle('Price range')}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {['Min', 'Max'].map((ph) => (
              <div key={ph} style={{ flex: 1, height: 36, boxSizing: 'border-box', border: '1px solid #C4CDD5', borderRadius: 4, padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: 14, color: '#919EAB' }}>{ph}</div>
            ))}
          </div>
        </div>
      </aside>

      {/* sort bar */}
      <div style={{ position: 'absolute', left: 308, top: 200, width: 1108, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: FIG, fontSize: 14, color: '#637381' }}>
        <span>10 products</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span>Sort</span>
          <div style={{ width: 180, height: 36, boxSizing: 'border-box', border: '1px solid #C4CDD5', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', color: '#161C24' }}>
            Relevance
            <Icon svg={LUCIDE.chevron_down} size={16} color="#637381" />
          </div>
        </div>
      </div>

      {/* product grid: 5 columns, gap 24 */}
      {PRODUCTS.map((p, k) => {
        const i = k % 5;
        const r = Math.floor(k / 5);
        return <ProductCard key={p.name} p={p} i={i} r={r} hover={inside(ap, cardBox(i, r))} />;
      })}
    </>
  );
};

/* Product detail: gallery left (522 square, centred in the 676 column), buy box right. */
const PdpPage: React.FC<{ f: number; ap: P }> = ({ f, ap }) => {
  const qty = f >= QTY_CLICK + 1 ? 2 : 1;
  const plusHover = inside(ap, PLUS);
  const addHover = inside(ap, ADD_BTN);
  const plusPress = pressAt(f, QTY_CLICK);
  const addPress = pressAt(f, ADD_CLICK);
  const toastIn = t(f, TOAST_IN, TOAST_IN + 10);
  const toastOut = t(f, TOAST_OUT, TOAST_OUT + 10);
  const toast = toastIn * (1 - toastOut);
  return (
    <>
      <div style={{ position: 'absolute', left: 24, top: 96, display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#637381', fontFamily: FIG }}>
        Home <Mui d={MUI.chevron_right} size={14} color="#637381" /> Products <Mui d={MUI.chevron_right} size={14} color="#637381" />
        <span style={{ color: '#161C24' }}>Easton X10 Carbon Arrow 3.2mm</span>
      </div>

      {/* gallery */}
      <div style={{ position: 'absolute', left: 101, top: 150, width: 522, height: 522, borderRadius: 12, background: '#F4F4F4', overflow: 'hidden' }}>
        <Img src={staticFile('pro-archery-shop/products/easton-x10-3-2mm.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* buy box: sticky column, 676 wide */}
      <div style={{ position: 'absolute', left: 740, top: 150, width: 676, fontFamily: FIG, color: '#111827' }}>
        <div style={{ fontSize: 14, fontWeight: 700, lineHeight: '20px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#0047AB' }}>Easton</div>
        <div style={{ marginTop: 4, fontSize: 36, fontWeight: 900, lineHeight: '43px', color: '#111827' }}>Easton X10 Carbon Arrow 3.2mm</div>
        <div style={{ marginTop: 8, fontFamily: MONO, fontSize: 13, lineHeight: '18px', color: '#6B7280' }}>SKU: ESN-X10-32</div>
        <div style={{ marginTop: 16, paddingBottom: 16, borderBottom: '1px solid #E5E7EB' }} />
        <div style={{ marginTop: 16, fontSize: 12, fontWeight: 700, lineHeight: '16px', textTransform: 'uppercase', color: '#525252' }}>Availability:</div>
        <div style={{ marginTop: 2, fontSize: 14, fontWeight: 600, lineHeight: '20px', color: '#166534' }}>12 units in stock</div>

        {/* quantity pill (border 1.5 #E5E7EB, radius 99) + price */}
        <div style={{ marginTop: 24, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ height: 40, boxSizing: 'border-box', border: '1.5px solid #E5E7EB', borderRadius: 99, display: 'flex', alignItems: 'stretch', overflow: 'hidden', background: WHITE }}>
            <div style={{ width: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4B5563' }}>
              <Icon svg={REACT.minus} size={22} color="#4B5563" fill="currentColor" stroke="none" viewBox="0 0 512 512" />
            </div>
            <div style={{ width: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: '#111827' }}>{qty}</div>
            <div style={{ width: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4B5563', background: plusHover ? '#F4F6F8' : 'transparent', transform: `scale(${1 - 0.1 * plusPress})` }}>
              <Icon svg={REACT.plus} size={22} color="#4B5563" fill="currentColor" stroke="none" viewBox="0 0 512 512" />
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 30, fontWeight: 900, lineHeight: '36px', color: SHOP_RED }}>{rp(1250000)}</div>
          </div>
        </div>

        {/* CTA row: Add to Cart (outlined) + Buy Now (contained), radius 6, 14px/700 */}
        <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
          <div style={{ flex: 1, height: 48, boxSizing: 'border-box', border: `1.5px solid ${SHOP_RED}`, borderRadius: 6, background: addHover ? 'rgba(255,0,13,0.04)' : 'transparent', color: SHOP_RED, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 14, fontWeight: 700, transform: `scale(${1 - 0.03 * addPress})` }}>
            <Icon svg={REACT.fi_cart} size={18} color={SHOP_RED} strokeWidth={2} />
            Add to Cart
          </div>
          <div style={{ flex: 1, height: 48, boxSizing: 'border-box', borderRadius: 6, background: SHOP_RED, color: WHITE, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 14, fontWeight: 700 }}>
            <Icon svg={REACT.bag} size={20} viewBox="0 0 512 512" color={WHITE} />
            Buy Now
          </div>
        </div>
      </div>

      {/* ProductDetailTabs: full width below the grid, labels from PRODUCT_DETAIL_TAB_LABELS */}
      <div style={{ position: 'absolute', left: 24, top: 712, width: 960, fontFamily: FIG }}>
        <div style={{ display: 'flex', gap: 32, borderBottom: '1px solid #E5E7EB' }}>
          {['Description', 'Additional Information', 'Reviews'].map((l, i) => (
            <div key={l} style={{ padding: '12px 0', fontSize: 14, fontWeight: 600, color: i === 0 ? SHOP_RED : '#637381', borderBottom: `2px solid ${i === 0 ? SHOP_RED : 'transparent'}`, marginBottom: -1 }}>{l}</div>
          ))}
        </div>
        <div style={{ paddingTop: 24, fontSize: 14, lineHeight: '20px', color: '#637381' }}>No description available.</div>
      </div>

      {/* react-hot-toast, top-centre: default white card, #363636 text, success #61d345 */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 16 + (1 - toastIn) * -12, display: 'flex', justifyContent: 'center', opacity: toast, zIndex: 20, pointerEvents: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 8, background: WHITE, color: '#363636', fontSize: 14, fontWeight: 500, lineHeight: '20px', boxShadow: '0 3px 10px rgba(0,0,0,0.1), 0 3px 3px rgba(0,0,0,0.05)', fontFamily: FIG, whiteSpace: 'nowrap' }}>
          <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#61d345', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
            <svg width="12" height="12" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          Added to cart
        </div>
      </div>
    </>
  );
};

/* ================= Composition: landing -> storefront listing -> product -> cart badge -> loop ================= */

const ProArcheryShop: React.FC = () => {
  const f = useCurrentFrame();
  const cur = path(f, CURSOR_KEYS);
  const ap: P = { x: cur.x * APPK, y: cur.y * APPK };

  // Landing: frozen at its frame-0 state once the return starts, so the last frame matches the first.
  const lf = f < RETURN ? f : 0;
  const landHover = inside(ap, SHOP_NAV) && f < SLIDE_B;

  const toShop = t(f, SLIDE_A, SLIDE_B);
  const toLanding = t(f, RETURN, RETURN_END);
  const landX = f < SLIDE_A ? 0 : f < SLIDE_B ? -W * toShop : f < RETURN ? -W : -W * (1 - toLanding);
  const shopX = f < SLIDE_A ? W : f < SLIDE_B ? W * (1 - toShop) : f < RETURN ? 0 : W * toLanding;

  // Storefront: listing until the card click, then the product page (crossfade).
  const pdpOn = t(f, PDP_A, PDP_B);
  const listOp = 1 - pdpOn;
  const pdpOp = pdpOn;
  const listHover = { x: ap.x, y: ap.y };

  // Cart badge: 0 -> 2 when Add to Cart lands, pops once.
  const badge = f >= BADGE_IN ? 2 : 0;
  const pop = f >= BADGE_IN ? 1 + 0.3 * (1 - t(f, BADGE_IN, BADGE_IN + 10)) : 1;

  // Redline fades out before the return; both marks draw in on the product page.
  const redOp = 1 - t(f, RED_OUT, RED_GONE);

  // Loop: base colour (the landing's #0a0a0a) at both ends.
  const base = Math.max(t(f, TOTAL - 10, TOTAL - 1, 0, 1), t(f, 0, 4, 1, 0));

  return (
    <AbsoluteFill style={{ background: '#0a0a0a', overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `translateX(${landX}px)` }}>
        <AppFrame width={1440} background="#000000" fontFamily={INTER} color={WHITE}>
          <Landing lf={lf} shopHover={landHover} />
        </AppFrame>
      </AbsoluteFill>

      <AbsoluteFill style={{ transform: `translateX(${shopX}px)` }}>
        <AppFrame width={1440} background="#FFFFFF" fontFamily={FIG} color="#161C24">
          <div style={{ position: 'absolute', left: 0, top: 73, width: 1440, height: 827, background: WHITE }} />
          {listOp > 0 && <div style={{ position: 'absolute', inset: 0, opacity: listOp }}><Listing ap={listHover} /></div>}
          {pdpOp > 0 && <div style={{ position: 'absolute', inset: 0, opacity: pdpOp }}><div style={{ position: 'absolute', left: 0, top: 73, width: 1440, height: 827, background: WHITE }} /><PdpPage f={f} ap={ap} /></div>}
          <ShopHeader badge={badge} pop={pop} />
        </AppFrame>
      </AbsoluteFill>

      {/* Redline: pencil ring on the cart badge + one margin note. Canvas px. */}
      {f >= CIRCLE_AT - 1 && f < RED_GONE && (
        <AbsoluteFill style={{ opacity: redOp, pointerEvents: 'none' }}>
          <Circle x={1543} y={13} w={34} h={22} start={CIRCLE_AT} dur={16} color={PENCIL_ON_DARK} />
          <Note x={1140} y={118} text="same stock, now in the cart" start={NOTE_AT} color={PENCIL} size={30} maxWidth={420} />
        </AbsoluteFill>
      )}

      <Cursor keys={CURSOR_KEYS} clicks={CLICKS} />

      {/* base-colour loop fade */}
      <AbsoluteFill style={{ background: '#0a0a0a', opacity: base, pointerEvents: 'none', zIndex: 60 }} />
    </AbsoluteFill>
  );
};

export default ProArcheryShop;

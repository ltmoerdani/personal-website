import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { INTER, MONO } from '../lib/fonts';
import { t, s, countUp, rp, loopOut, W, H } from '../lib/motion';
import { Cursor } from '../lib/Cursor';
import { Circle, Note, PENCIL_ON_DARK } from '../lib/redline';

export const SECONDS = 12;

// ProArchery admin portal, dark theme (style-v2.css :root tokens).
const BG = 'hsl(225 6% 13%)';
const CARD = 'hsl(225 7% 10%)';
const SEC = 'hsl(225 8% 17%)';
const LINE = 'hsl(225 5% 15%)';
const FG = 'hsl(0 0% 98%)';
const MUTED = 'hsl(0 0% 75%)';
const RED = 'hsl(3 100% 50%)';
const GREEN = 'hsl(142 76% 55%)';
const AMBER = 'hsl(48 96% 60%)';
const SIDE = 264;
const X0 = 296; // main content left (sidebar + 32)
const CW = 1272; // main content width

type NavItem = { label: string; sub?: string[]; active?: string };

const INV_NAV: NavItem[] = [
  { label: 'Dashboard' },
  {
    label: 'Products',
    sub: ['Inventory', 'Bundling Product', 'Custom Requests', 'Price Management', 'Product Stock', 'Stock Transactions', 'Transaction History', 'Locations'],
    active: 'Inventory',
  },
  { label: 'Product Attributes' },
  { label: 'Sales Order' },
  { label: 'Invoices' },
  { label: 'Warranty' },
  { label: 'Price Categories' },
  { label: 'Customers' },
  { label: 'Landing Page' },
  { label: 'Redemption Management' },
];

const POS_NAV: NavItem[] = [
  { label: 'Dashboard' },
  { label: 'Products' },
  { label: 'Product Attributes' },
  { label: 'Sales Order', sub: ['Order List', 'Point of Sale'], active: 'Point of Sale' },
  { label: 'Invoices' },
  { label: 'Warranty' },
  { label: 'Price Categories' },
  { label: 'Customers' },
  { label: 'Landing Page' },
  { label: 'Redemption Management' },
  { label: 'Marketing' },
];

const BADGE: Record<string, { fg: string; bg: string }> = {
  Publish: { fg: GREEN, bg: 'hsl(142 76% 36% / 0.2)' },
  Active: { fg: 'hsl(0 84% 65%)', bg: 'hsl(0 84% 60% / 0.15)' },
  Draft: { fg: AMBER, bg: 'hsl(48 96% 53% / 0.15)' },
};

const Badge: React.FC<{ label: string }> = ({ label }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', height: 32, padding: '0 14px', borderRadius: 999, fontSize: 18, fontWeight: 500, color: BADGE[label].fg, background: BADGE[label].bg }}>
    {label}
  </span>
);

// Placeholder product tile (no product photos exist for this clip).
const Tile: React.FC<{ size: number; radius: number }> = ({ size, radius }) => (
  <div style={{ width: size, height: size, borderRadius: radius, background: SEC, border: `1px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <svg width={size * 0.46} height={size * 0.46} viewBox="0 0 24 24">
      <path d="M12 3 L20 7 L20 17 L12 21 L4 17 L4 7 Z M4 7 L12 11 L20 7 M12 11 L12 21" fill="none" stroke={MUTED} strokeWidth="1.6" strokeLinejoin="round" opacity={0.45} />
    </svg>
  </div>
);

const Sidebar: React.FC<{ nav: NavItem[] }> = ({ nav }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, width: SIDE, height: H, background: CARD, borderRight: `1px solid ${LINE}`, color: FG, fontFamily: INTER }}>
    <div style={{ height: 96, display: 'flex', alignItems: 'center', paddingLeft: 24 }}>
      <Img src={staticFile('pro-archery/logo-pro-light.svg')} style={{ width: 180, height: 'auto' }} />
    </div>
    <div style={{ padding: '0 14px' }}>
      {nav.map((item) => (
        <React.Fragment key={item.label}>
          <div style={{ height: 44, display: 'flex', alignItems: 'center', padding: '0 12px', fontSize: 18, fontWeight: 500, color: item.sub ? FG : MUTED }}>{item.label}</div>
          {item.sub?.map((sub) => {
            const on = sub === item.active;
            return (
              <div key={sub} style={{ height: 38, marginLeft: 26, padding: '0 14px', display: 'flex', alignItems: 'center', borderRadius: 8, fontSize: 18, fontWeight: on ? 600 : 400, background: on ? RED : 'transparent', color: on ? '#fff' : MUTED }}>
                {sub}
              </div>
            );
          })}
        </React.Fragment>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 24, bottom: 28, display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ width: 44, height: 44, borderRadius: '50%', background: RED, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 600 }}>D</div>
      <div>
        <div style={{ fontSize: 18, fontWeight: 600 }}>Dinda Ayu</div>
        <div style={{ fontSize: 16, color: MUTED }}>Admin</div>
      </div>
    </div>
  </div>
);

/* ---------------- Screen 1: Inventory Management (fi = local frame) ---------------- */

const COLS = [
  { x: 20, label: 'Photo' },
  { x: 116, label: 'SKU' },
  { x: 306, label: 'SKU Vendor' },
  { x: 520, label: 'Product Name' },
  { x: 910, label: 'Unit' },
  { x: 1000, label: 'Status' },
  { x: 1110, label: 'Actions' },
];

const ROWS = [
  { sku: 'HYT-RX7-001', vendor: 'HOYT-RX7-BLK', name: 'Hoyt RX7 Ultra Compound Bow', variants: '3 variants', unit: 'PC', status: 'Publish' },
  { sku: 'MTW-V3X-002', vendor: 'MATHEWS-V3X33', name: 'Mathews V3X 33 Compound Bow', variants: '2 variants', unit: 'PC', status: 'Publish' },
  { sku: 'ESN-ACE-003', vendor: 'EASTON-ACE-350', name: 'Easton ACE Carbon Arrows 350', variants: '', unit: 'SET', status: 'Draft' },
  { sku: 'GWF-FLU-004', vendor: '-', name: 'Gateway Flu-Flu Feathers 4"', variants: '', unit: 'PACK', status: 'Draft' },
  { sku: 'PSE-EVO-005', vendor: 'PSE-EVOLVEX-33', name: 'PSE Evolve X 33 Compound Bow', variants: '4 variants', unit: 'PC', status: 'Active' },
];

const ROW_H = 74;
const ROW_TOP = 128; // below search bar (78) + table header (50)

const Inventory: React.FC<{ fi: number }> = ({ fi }) => (
  <AbsoluteFill style={{ background: BG, fontFamily: INTER, color: FG }}>
    <Sidebar nav={INV_NAV} />

    {/* header */}
    <div style={{ position: 'absolute', left: X0, top: 28, fontSize: 18, color: MUTED }}>
      Home &nbsp;&gt;&nbsp; <span style={{ color: FG }}>Inventory Management</span>
    </div>
    <div style={{ position: 'absolute', left: X0 + CW - 44, top: 18, width: 44, height: 44, borderRadius: '50%', background: RED, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 600 }}>D</div>

    {/* title block */}
    <div style={{ position: 'absolute', left: X0, top: 96, fontSize: 34, fontWeight: 600 }}>Inventory Management</div>
    <div style={{ position: 'absolute', left: X0, top: 146, fontSize: 18, color: MUTED }}>Manage your archery equipment inventory</div>
    <div style={{ position: 'absolute', left: X0 + CW - 244, top: 100, width: 244, height: 48, borderRadius: 8, background: RED, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 600 }}>+ Add New Product</div>

    {/* status legend banner */}
    <div style={{ position: 'absolute', left: X0, top: 196, width: CW, height: 146, boxSizing: 'border-box', padding: '14px 18px', borderRadius: 10, border: '1px solid hsl(0 0% 100% / 0.08)', background: 'hsl(0 0% 100% / 0.03)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 26, fontSize: 18, fontWeight: 600 }}>
        <span style={{ width: 20, height: 20, borderRadius: '50%', border: '1.5px solid hsl(217 91% 70%)', color: 'hsl(217 91% 70%)', fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>i</span>
        Status Produk
      </div>
      <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 0 }}>
        {[
          ['Publish', 'Product can be transacted in store (POS) and e-commerce'],
          ['Active', 'Product can be priced and transacted, but will NOT appear on e-commerce'],
          ['Draft', 'Product is not ready — cannot be priced or transacted'],
        ].map(([st, desc]) => (
          <div key={st} style={{ height: 28, display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 4, fontSize: 18, color: MUTED }}>
            <Badge label={st} />
            <span>{desc}</span>
          </div>
        ))}
      </div>
    </div>

    {/* table card */}
    <div style={{ position: 'absolute', left: X0, top: 362, width: CW, height: 568, boxSizing: 'border-box', borderRadius: 12, border: `1px solid ${LINE}`, background: CARD, overflow: 'hidden' }}>
      {/* search + filter */}
      <div style={{ position: 'absolute', left: 16, top: 16, width: 1080, height: 46, boxSizing: 'border-box', borderRadius: 8, border: `1px solid ${LINE}`, background: 'hsl(225 8% 17% / 0.5)', display: 'flex', alignItems: 'center', padding: '0 16px', fontSize: 18, color: MUTED }}>
        Search by SKU, product name or variant...
      </div>
      <div style={{ position: 'absolute', left: 1112, top: 16, width: 144, height: 46, boxSizing: 'border-box', borderRadius: 8, border: `1px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 500 }}>
        Filter &nbsp;›
      </div>

      {/* column header */}
      <div style={{ position: 'absolute', left: 0, top: 78, width: CW, height: 50, boxSizing: 'border-box', borderBottom: `1px solid ${LINE}` }}>
        {COLS.map((c) => (
          <div key={c.label} style={{ position: 'absolute', left: c.x, top: 0, height: 50, display: 'flex', alignItems: 'center', fontSize: 18, fontWeight: 500, color: MUTED }}>
            {c.label}
          </div>
        ))}
      </div>

      {/* rows, one by one */}
      {ROWS.map((r, i) => {
        const p = t(fi, 30 + i * 16, 42 + i * 16);
        return (
          <div key={r.sku} style={{ position: 'absolute', left: 0, top: ROW_TOP + i * ROW_H, width: CW, height: ROW_H, boxSizing: 'border-box', borderBottom: i < ROWS.length - 1 ? `1px solid ${LINE}` : 'none', opacity: p, transform: `translateX(${(1 - p) * 24}px)` }}>
            <div style={{ position: 'absolute', left: COLS[0].x, top: 11 }}>
              <Tile size={52} radius={8} />
            </div>
            <div style={{ position: 'absolute', left: COLS[1].x, top: 0, height: ROW_H, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 18 }}>{r.sku}</div>
            <div style={{ position: 'absolute', left: COLS[2].x, top: 0, height: ROW_H, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 18 }}>{r.vendor}</div>
            <div style={{ position: 'absolute', left: COLS[3].x, top: 0, height: ROW_H, display: 'flex', flexDirection: 'column', justifyContent: 'center', width: 380 }}>
              <div style={{ fontSize: 19, fontWeight: 600, whiteSpace: 'nowrap' }}>{r.name}</div>
              {r.variants && <div style={{ fontSize: 17, color: MUTED, marginTop: 2 }}>{r.variants}</div>}
            </div>
            <div style={{ position: 'absolute', left: COLS[4].x, top: 0, height: ROW_H, display: 'flex', alignItems: 'center', fontSize: 18 }}>{r.unit}</div>
            <div style={{ position: 'absolute', left: COLS[5].x, top: 0, height: ROW_H, display: 'flex', alignItems: 'center' }}>
              <Badge label={r.status} />
            </div>
            <div style={{ position: 'absolute', left: COLS[6].x, top: 0, height: ROW_H, display: 'flex', alignItems: 'center', gap: 8 }}>
              {[0, 1, 2, 3].map((k) => (
                <div key={k} style={{ width: 32, height: 32, boxSizing: 'border-box', borderRadius: 6, border: `1px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: MUTED, opacity: 0.6 }} />
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* footer */}
      <div style={{ position: 'absolute', left: 0, top: ROW_TOP + ROWS.length * ROW_H, width: CW, height: 70, boxSizing: 'border-box', borderTop: `1px solid ${LINE}` }}>
        <div style={{ position: 'absolute', left: 20, top: 0, height: 70, display: 'flex', alignItems: 'center', fontSize: 18, color: MUTED }}>
          Showing 1 to 5 of {countUp(fi, 30, 120, 709)} products
        </div>
        <div style={{ position: 'absolute', right: 20, top: 0, height: 70, display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 128, height: 40, boxSizing: 'border-box', borderRadius: 8, border: `1px solid ${LINE}`, background: SEC, display: 'flex', alignItems: 'center', padding: '0 12px', fontSize: 17, marginRight: 8 }}>10 / page</div>
          {['‹', '1', '2', '3', '…', '71', '›'].map((b, i) => (
            <div key={i} style={{ width: 40, height: 40, boxSizing: 'border-box', borderRadius: 8, border: b === '1' ? 'none' : `1px solid ${LINE}`, background: b === '1' ? RED : SEC, color: b === '1' ? '#fff' : MUTED, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: b === '1' ? 600 : 400 }}>
              {b}
            </div>
          ))}
        </div>
      </div>
    </div>
  </AbsoluteFill>
);

/* ---------------- Screen 2: Point of Sale + redline ---------------- */

const PRODUCTS = [
  { name: 'Compound Bow Pro X', price: 4500000, stock: 45 },
  { name: 'Recurve Bow Elite', price: 2750000, stock: 8 },
  { name: 'Target Face Olympic', price: 350000, stock: 25 },
  { name: 'Arm Guard Pro', price: 175000, stock: 32 },
  { name: 'Bow String Premium', price: 250000, stock: 40 },
  { name: 'Finger Tab Leather', price: 125000, stock: 28 },
];

const GRID = [
  { x: 288, y: 330 },
  { x: 540, y: 330 },
  { x: 288, y: 510 },
  { x: 540, y: 510 },
  { x: 288, y: 690 },
  { x: 540, y: 690 },
];

// Cursor clicks: [product index in grid, click frame]. Each adds one line to the cart.
const CLICKS = [
  { prod: 0, at: 196 },
  { prod: 1, at: 222 },
  { prod: 2, at: 246 },
];
const ADD = 3; // frames from click to cart line appearing

const PointOfSale: React.FC<{ f: number }> = ({ f }) => {
  const contrib = CLICKS.map((c) => PRODUCTS[c.prod].price * t(f, c.at + ADD, c.at + ADD + 14));
  const subtotal = contrib.reduce((a, b) => a + b, 0);
  const itemCount = CLICKS.filter((c) => f >= c.at + ADD).length;
  const checkoutP = t(f, 196, 214);
  const emptyOp = 1 - t(f, 196, 206);

  return (
    <AbsoluteFill style={{ background: BG, fontFamily: INTER, color: FG }}>
      <Sidebar nav={POS_NAV} />

      {/* header */}
      <div style={{ position: 'absolute', left: 288, top: 28, fontSize: 18, color: MUTED }}>
        Home &nbsp;&gt;&nbsp; Sales Order &nbsp;&gt;&nbsp; <span style={{ color: FG }}>Point of Sale</span>
      </div>
      <div style={{ position: 'absolute', right: 32, top: 18, height: 44, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ height: 40, boxSizing: 'border-box', border: `1px solid ${LINE}`, borderRadius: 8, padding: '0 16px', display: 'flex', alignItems: 'center', fontSize: 18 }}>Hold List</div>
        <div style={{ height: 40, borderRadius: 8, padding: '0 16px', background: RED, color: '#fff', display: 'flex', alignItems: 'center', fontSize: 17, fontWeight: 600 }}>Admin</div>
        <div style={{ fontFamily: MONO, fontSize: 18, color: MUTED }}>13:02:53</div>
        <div style={{ width: 44, height: 44, borderRadius: '50%', background: RED, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 600 }}>AD</div>
      </div>

      {/* products panel */}
      <div style={{ position: 'absolute', left: 288, top: 100, width: 48, height: 48, borderRadius: 10, background: SEC, border: `1px solid ${LINE}` }} />
      <div style={{ position: 'absolute', left: 352, top: 100, fontSize: 16, color: MUTED }}>Current branch</div>
      <div style={{ position: 'absolute', left: 352, top: 122, fontSize: 20, fontWeight: 600 }}>Toko Utama Jakarta</div>
      <div style={{ position: 'absolute', left: 672, top: 108, width: 104, height: 40, boxSizing: 'border-box', borderRadius: 8, border: `1px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>Change</div>

      <div style={{ position: 'absolute', left: 288, top: 170, width: 488, height: 60, boxSizing: 'border-box', borderRadius: 10, border: `2px solid ${RED}`, background: 'hsl(225 6% 11%)', display: 'flex', alignItems: 'center', padding: '0 16px', fontSize: 18, color: MUTED }}>
        <span style={{ flex: 1 }}>Scan Barcode or Search Product</span>
        <span style={{ fontFamily: MONO, fontSize: 14, border: `1px solid ${LINE}`, borderRadius: 4, padding: '2px 6px' }}>F9</span>
      </div>
      <div style={{ position: 'absolute', left: 288, top: 244, display: 'flex', alignItems: 'center', gap: 8, fontSize: 18, color: GREEN }}>
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: GREEN }} />
        Scanner Ready
      </div>

      <div style={{ position: 'absolute', left: 288, top: 290, fontSize: 20, fontWeight: 600 }}>Products</div>
      <div style={{ position: 'absolute', right: 1600 - 776, top: 292, fontSize: 18, color: MUTED }}>11 items</div>

      {PRODUCTS.map((p, i) => {
        const g = GRID[i];
        const hit = CLICKS.some((c) => c.prod === i && f >= c.at && f < c.at + 5);
        const low = p.stock < 10;
        return (
          <div key={p.name} style={{ position: 'absolute', left: g.x, top: g.y, width: 236, height: 160, boxSizing: 'border-box', borderRadius: 12, border: `1px solid ${hit ? RED : LINE}`, background: CARD, transform: `scale(${hit ? 0.97 : 1})` }}>
            <div style={{ position: 'absolute', right: 10, top: 10, padding: '2px 8px', borderRadius: 4, background: 'hsl(262 83% 58% / 0.2)', color: 'hsl(262 83% 75%)', fontSize: 14, fontWeight: 600 }}>PROMO</div>
            <div style={{ position: 'absolute', left: 90, top: 22 }}>
              <Tile size={56} radius={10} />
            </div>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', fontSize: 18, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden' }}>{p.name}</div>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 116, textAlign: 'center', fontFamily: MONO, fontSize: 18 }}>{rp(p.price)}</div>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', fontSize: 16, color: low ? AMBER : MUTED }}>Stock: {p.stock}</div>
          </div>
        );
      })}

      {/* cart panel */}
      <div style={{ position: 'absolute', left: 800, top: 0, width: 1, height: H, background: LINE }} />
      <div style={{ position: 'absolute', left: 824, top: 104, fontSize: 22, fontWeight: 600 }}>Current Sale</div>
      <div style={{ position: 'absolute', right: 24, top: 96, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: '50%', background: SEC, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 600, color: MUTED }}>G</div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 500 }}>Guest Customer</div>
          <div style={{ fontSize: 16, color: MUTED }}>Walk-in</div>
        </div>
      </div>

      {/* empty state */}
      <div style={{ position: 'absolute', left: 824, width: 752, top: 300, textAlign: 'center', opacity: emptyOp }}>
        <div style={{ fontSize: 20, fontWeight: 600 }}>Cart is empty</div>
        <div style={{ fontSize: 18, color: MUTED, marginTop: 6 }}>Scan or click products to add</div>
      </div>

      {/* cart lines */}
      {CLICKS.map((c, k) => {
        const start = c.at + ADD;
        const p = t(f, start, start + 12);
        const p0 = PRODUCTS[c.prod];
        return (
          <div key={k} style={{ position: 'absolute', left: 824, top: 170 + k * 84, width: 752, height: 84, boxSizing: 'border-box', borderBottom: `1px solid ${LINE}`, opacity: p, transform: `translateX(${(1 - p) * 30}px)`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 19, fontWeight: 600 }}>{p0.name}</div>
              <div style={{ fontFamily: MONO, fontSize: 17, color: MUTED, marginTop: 4 }}>1 × {rp(p0.price)}</div>
            </div>
            <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 500 }}>{rp(contrib[k])}</div>
          </div>
        );
      })}

      {/* summary */}
      <div style={{ position: 'absolute', left: 824, top: 712, width: 752, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 18 }}>
        <span style={{ color: MUTED }}>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
        <span style={{ fontFamily: MONO }}>{rp(subtotal)}</span>
      </div>
      <div style={{ position: 'absolute', left: 824, top: 756, width: 752, height: 1, background: LINE }} />
      <div style={{ position: 'absolute', left: 824, top: 770, width: 752, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 20, fontWeight: 700 }}>GRAND TOTAL</span>
        <span style={{ fontFamily: MONO, fontSize: 36, fontWeight: 700 }}>{rp(subtotal)}</span>
      </div>

      {/* buttons */}
      <div style={{ position: 'absolute', left: 824, top: 856, width: 300, height: 64, boxSizing: 'border-box', borderRadius: 10, border: `1px solid ${LINE}`, background: SEC, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 18, color: MUTED }}>
        Hold <span style={{ fontFamily: MONO, fontSize: 14, border: `1px solid ${LINE}`, borderRadius: 4, padding: '2px 6px' }}>F4</span>
      </div>
      <div style={{ position: 'absolute', left: 1140, top: 856, width: 436, height: 64, borderRadius: 10, background: `hsl(3 ${30 + 70 * checkoutP}% ${22 + 28 * checkoutP}%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 20, fontWeight: 600, color: `rgba(255,255,255,${0.45 + 0.55 * checkoutP})` }}>
        Checkout <span style={{ fontFamily: MONO, fontSize: 14, border: '1px solid rgba(255,255,255,0.35)', borderRadius: 4, padding: '2px 6px' }}>F12</span>
      </div>

      {/* redline: one pencil loop around the grand total, one margin note */}
      <Circle x={1240} y={770} w={320} h={56} start={286} dur={18} color={PENCIL_ON_DARK} />
      <Note x={1010} y={600} text="only possible once stock was true" start={296} color={PENCIL_ON_DARK} size={30} maxWidth={520} />

      <Cursor dark keys={[[170, 980, 740], [188, 406, 410], [214, 658, 410], [238, 406, 590], [262, 740, 700], [330, 740, 700]]} clicks={CLICKS.map((c) => c.at)} />
    </AbsoluteFill>
  );
};

/* ---------------- Composition ---------------- */

const ProArchery: React.FC = () => {
  const f = useCurrentFrame();
  const total = s(SECONDS); // 360 frames
  const SWITCH = 150; // slide from inventory to POS: 150 to 172
  const RETURN = 330; // POS hold ends, loop back to inventory frame-0 state

  // Inventory frame-local time; after RETURN it sits at frame 0 (rows hidden, count 0).
  const fi = f < RETURN ? f : 0;
  const slide = t(f, SWITCH, SWITCH + 22);
  const invX = f < RETURN ? -W * slide : 0;
  // Crossfade finishes 4 frames early so the last frame is fully inventory frame 0.
  const back = loopOut(f, total - 4, 8);
  const invOp = f < RETURN ? 1 : back;
  const posX = f < RETURN ? W * (1 - slide) : 0;
  const posOp = f < RETURN ? 1 : 1 - back;

  return (
    <AbsoluteFill style={{ background: BG, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `translateX(${invX}px)`, opacity: invOp }}>
        <Inventory fi={fi} />
      </AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateX(${posX}px)`, opacity: posOp }}>
        <PointOfSale f={f} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export default ProArchery;

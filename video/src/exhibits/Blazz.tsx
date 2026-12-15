import React from 'react';
import { AbsoluteFill, Freeze, staticFile, useCurrentFrame } from 'remotion';
import { AppFrame, toCanvas } from '../lib/AppFrame';
import { DM_SANS } from '../lib/fonts';
import { EASE_IN_OUT, loopOut, s, t } from '../lib/motion';
import { Circle, Note, PENCIL } from '../lib/redline';
import { Cursor } from '../lib/Cursor';
import { Icon } from '../lib/Icon';

// ---------------------------------------------------------------- tokens (src/app/globals.css :root)
const MAIN_BG = '#f8fafc'; // --main-bg
const CARD = '#ffffff'; // --card
const MUTED = '#f6f9fc'; // --muted / --background
const HEAD = '#0f172a'; // --heading-color
const BODY = '#475569'; // --body-color
const CAPTION = '#5a6a85'; // --caption-color
const FOREGROUND = '#2a3547'; // --foreground
const SIDEBAR_FG = '#11142d'; // --sidebar-foreground
const SIDEBAR_BORDER = '#e5eaef'; // --sidebar-border
const BORDER = '#ebf1f6'; // --border
const PRIMARY = '#1e4db7'; // --primary
const PRIMARY_50 = '#eef3fb'; // --primary-50
const PRIMARY_100 = '#dce7f5'; // --primary-100
const SECONDARY = '#0ea5e9'; // --secondary
const SUCCESS = '#22c55e'; // --success
const CHAT_BG = '#f7f9fc'; // .chat-bg
const CHAT_DOT = 'rgba(148,163,184,0.09)';

// ---------------------------------------------------------------- custom icons (verbatim, nav-items.tsx)
const NAV = {
  ringkasan: { vb: '0 0 24 24', svg: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 11.452V16.8c0 1.12 0 1.68.218 2.109c.192.376.497.682.874.873c.427.218.987.218 2.105.218h9.606c1.118 0 1.677 0 2.104-.218a2 2 0 0 0 .875-.873c.218-.428.218-.987.218-2.105v-5.352c0-.534 0-.801-.065-1.05a1.998 1.998 0 0 0-.28-.617c-.145-.213-.345-.39-.748-.741l-4.8-4.2c-.746-.653-1.12-.98-1.54-1.104c-.37-.11-.764-.11-1.135 0c-.42.124-.792.45-1.538 1.102L5.093 9.044c-.402.352-.603.528-.747.74a2 2 0 0 0-.281.618C4 10.65 4 10.918 4 11.452Z" />` },
  pesan: { vb: '0 0 24 24', svg: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m5.6 19.92l1.524-1.219l.01-.008c.318-.255.479-.383.658-.474c.16-.082.331-.142.508-.178c.199-.041.406-.041.822-.041h8.681c1.118 0 1.678 0 2.105-.218a2 2 0 0 0 .874-.874C21 16.48 21 15.92 21 14.804V7.197c0-1.118 0-1.678-.218-2.105a2.001 2.001 0 0 0-.875-.874C19.48 4 18.92 4 17.8 4H6.2c-1.12 0-1.68 0-2.108.218a1.999 1.999 0 0 0-.874.874C3 5.52 3 6.08 3 7.2v11.471c0 1.066 0 1.599.218 1.872a1 1 0 0 0 .783.377c.35 0 .766-.334 1.599-1Z" />` },
  kontak: { vb: '0 0 24 24', svg: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 4h-.8c-1.12 0-1.68 0-2.108.218a1.999 1.999 0 0 0-.874.874C4 5.52 4 6.08 4 7.2v9.6c0 1.12 0 1.68.218 2.108a2 2 0 0 0 .874.874c.427.218.987.218 2.105.218H8M8 4h8.8c1.12 0 1.68 0 2.107.218c.377.192.683.497.875.874c.218.427.218.987.218 2.105v9.607c0 1.118 0 1.677-.218 2.104a2.002 2.002 0 0 1-.875.874c-.427.218-.986.218-2.104.218H8M8 4v16m4-9h4m-4-3h4" />` },
  kampanye: { vb: '0 0 256 256', svg: `<path fill="currentColor" d="M216 80h-32V48a16 16 0 0 0-16-16H40a16 16 0 0 0-16 16v128a8 8 0 0 0 13 6.22L72 154v30a16 16 0 0 0 16 16h93.59L219 230.22a8 8 0 0 0 5 1.78a8 8 0 0 0 8-8V96a16 16 0 0 0-16-16M66.55 137.78L40 159.25V48h128v88H71.58a8 8 0 0 0-5.03 1.78M216 207.25l-26.55-21.47a8 8 0 0 0-5-1.78H88v-32h80a16 16 0 0 0 16-16V96h32Z" />` },
  template: { vb: '0 0 32 32', svg: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M12 15h8m-8 4h8m8 5V11c0-1.105-.892-2-1.997-2H17c-2 0-2-3-5-3H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2Z" />` },
  otomatisasi: { vb: '0 0 32 32', svg: `<path fill="currentColor" d="M16 27c-3.6 0-7.1-1.8-9.2-5H12v-2H4v8h2v-3.7c2.5 3 6.1 4.7 10 4.7zm15-4v-2h-2.1c-.1-.6-.4-1.2-.7-1.8l1.5-1.5l-1.4-1.4l-1.5 1.5c-.5-.3-1.1-.6-1.8-.7V15h-2v2.1c-.6.1-1.2.4-1.8.7l-1.5-1.5l-1.4 1.4l1.5 1.5c-.3.5-.6 1.1-.7 1.8H17v2h2.1c.1.6.4 1.2.7 1.8l-1.5 1.5l1.4 1.4l1.5-1.5c.5.3 1.1.6 1.8.7V29h2v-2.1c.6-.1 1.2-.4 1.8-.7l1.5 1.5l1.4-1.4l-1.5-1.5c.3-.5.6-1.1.7-1.8zm-7 2c-1.7 0-3-1.3-3-3s1.3-3 3-3s3 1.3 3 3s-1.3 3-3 3m-4-15h5.2C21.9 4.9 15.1 3.5 10 6.8c-3.1 2-5 5.5-5 9.2H3C3 8.8 8.8 3 16 3c3.9 0 7.5 1.7 10 4.7V4h2v8h-8z" />` },
  gayaBicara: { vb: '0 0 24 24', svg: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h8m-8-4h8m-4 8v2m-5 3h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h1" /><circle cx="8" cy="5" r="1.5" fill="currentColor" />` },
  pengetahuan: { vb: '0 0 24 24', svg: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2a8 8 0 0 0-8 8c0 3.4 2.1 6.3 5 7.5V20h6v-2.5c2.9-1.2 5-4.1 5-7.5a8 8 0 0 0-8-8Z" /><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20h6M12 14v4" />` },
  persetujuan: { vb: '0 0 24 24', svg: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2l4-4m6 2a9 9 0 1 1-18 0a9 9 0 0 1 18 0Z" />` },
  jamOperasional: { vb: '0 0 24 24', svg: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6l4 2m6-2a10 10 0 1 1-20 0a10 10 0 0 1 20 0Z" />` },
  analitik: { vb: '0 0 24 24', svg: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3v18a2 2 0 0 0 2 2h16M3 12h18M3 6h18M3 18h18" />` },
  label: { vb: '0 0 24 24', svg: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m7.5 3.5l13 13a2.121 2.121 0 0 1 0 3L18 22a2.121 2.121 0 0 1-3 0l-13-13V3.5zm0 0H3.5v4" /><circle cx="7" cy="8" r="1" fill="currentColor" />` },
  tim: { vb: '0 0 24 24', svg: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20c0-1.657-2.239-3-5-3s-5 1.343-5 3m14-3c0-1.23-1.234-2.287-3-2.75M3 17c0-1.23 1.234-2.287 3-2.75m12-4.014a3 3 0 1 0-4-4.472m-8 4.472a3 3 0 0 1 4-4.472M12 14a3 3 0 1 1 0-6a3 3 0 0 1 0 6Z" />` },
  pengaturan: { vb: '0 0 16 16', svg: `<path fill="currentColor" fill-rule="evenodd" d="M3.5 2h-1v5h1zm6.1 5H6.4L6 6.45v-1L6.4 5h3.2l.4.5v1zm-5 3H1.4L1 9.5v-1l.4-.5h3.2l.4.5v1zm3.9-8h-1v2h1zm-1 6h1v6h-1zm-4 3h-1v3h1zm7.9 0h3.19l.4-.5v-.95l-.4-.5H11.4l-.4.5v.95zm2.1-9h-1v6h1zm-1 10h1v2h-1z" clip-rule="evenodd" />` },
  langganan: { vb: '0 0 24 24', svg: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 11v4.8c0 1.12 0 1.68.218 2.108a2 2 0 0 0 .874.874c.427.218.987.218 2.105.218h11.606c1.118 0 1.677 0 2.104-.218c.377-.192.683-.498.875-.874c.218-.428.218-.986.218-2.104V11M3 11V9m0 2h18M3 9v-.8c0-1.12 0-1.68.218-2.108c.192-.377.497-.682.874-.874C4.52 5 5.08 5 6.2 5h11.6c1.12 0 1.68 0 2.107.218c.377.192.683.497.875.874c.218.427.218.987.218 2.105V9M3 9h18M7 15h4m10-4V9" />` },
  dukungan: { vb: '0 0 24 24', svg: `<path fill="currentColor" fill-rule="evenodd" d="M12.26 21.997a10.276 10.276 0 0 1-.52 0a10.004 10.004 0 0 1-8.983-6.173a10.034 10.034 0 0 1 .017-7.69A10.015 10.015 0 0 1 4.908 4.95l.042-.042a10.015 10.015 0 0 1 3.167-2.126a10.034 10.034 0 0 1 7.753-.006a10.015 10.015 0 0 1 3.186 2.138l.03.03c.913.917 1.65 2.01 2.153 3.223a10.012 10.012 0 0 1 .76 3.985a10.004 10.004 0 0 1-6.226 9.112a10.013 10.013 0 0 1-3.512.733Zm1.772-6.55l2.874 2.873a8.004 8.004 0 0 1-9.812 0l2.874-2.874a4.007 4.007 0 0 0 4.064 0Zm-5.478-1.415L5.68 16.906a8.004 8.004 0 0 1 0-9.812l2.874 2.874a4.007 4.007 0 0 0 0 4.064Zm1.528-1.463a2.01 2.01 0 0 1-.014-1.087a1.99 1.99 0 0 1 .518-.896a1.99 1.99 0 0 1 1.932-.518c.328.088.639.26.896.518a1.99 1.99 0 0 1 .518 1.932c-.088.328-.26.639-.518.896a1.99 1.99 0 0 1-1.932.518a1.991 1.991 0 0 1-.896-.518a1.99 1.99 0 0 1-.504-.845Zm3.95-4.015a4.007 4.007 0 0 0-4.064 0L7.094 5.68a8.004 8.004 0 0 1 9.812 0l-2.874 2.874Zm4.288 8.352a8.004 8.004 0 0 0 0-9.812l-2.874 2.874a4.007 4.007 0 0 1 0 4.064l2.874 2.874Z" clip-rule="evenodd" />` },
  developer: { vb: '0 0 24 24', svg: `<path fill="currentColor" d="M7.312 9H5.688L3.5 15h1.607l.446-1.226h1.894L7.893 15H9.5Zm-1.394 3.774L6.5 11.18l.582 1.595ZM14.744 9h-3.5v6h1.5v-2h2a1.473 1.473 0 0 0 1.5-1.5v-1a1.473 1.473 0 0 0-1.5-1.5m0 2.5h-2v-1h2zM18 9h1.5v6H18z" /><path fill="currentColor" d="M22 6v12H2V6zm0-2H2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2" />` },
  user: { vb: '0 0 24 24', svg: `<g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="6" r="4" /><path stroke-linecap="round" d="M19.998 18c.002-.164.002-.331.002-.5c0-2.485-3.582-4.5-8-4.5s-8 2.015-8 4.5S4 22 12 22c2.231 0 3.84-.157 5-.437" /></g>` },
  logout: { vb: '0 0 24 24', svg: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m12 15l3-3m0 0l-3-3m3 3H4m5-4.751V7.2c0-1.12 0-1.68.218-2.108c.192-.377.497-.682.874-.874C10.52 4 11.08 4 12.2 4h4.6c1.12 0 1.68 0 2.107.218c.377.192.683.497.875.874c.218.427.218.987.218 2.105v9.607c0 1.118 0 1.677-.218 2.104a2.002 2.002 0 0 1-.875.874c-.427.218-.986.218-2.104.218h-4.606c-1.118 0-1.678 0-2.105-.218a2 2 0 0 1-.874-.874C9 18.48 9 17.92 9 16.8v-.05" />` },
} as const;

// lucide-react geometry (pinned 0.577; $S/specs/lucide-icons-0.577-geometry-from-1.31.json)
const L = {
  search: `<path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" />`,
  plus: `<path d="M5 12h14" /><path d="M12 5v14" />`,
  sparkles: `<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /><path d="M20 2v4" /><path d="M22 4h-4" /><circle cx="4" cy="20" r="2" />`,
  paperclip: `<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551" />`,
  layoutTemplate: `<rect width="18" height="7" x="3" y="3" rx="1" /><rect width="9" height="7" x="3" y="14" rx="1" /><rect width="5" height="7" x="16" y="14" rx="1" />`,
  mic: `<path d="M12 19v3" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><rect x="9" y="2" width="6" height="13" rx="3" />`,
  send: `<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" /><path d="m21.854 2.147-10.94 10.939" />`,
  phone: `<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />`,
  video: `<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" /><rect x="2" y="6" width="14" height="12" rx="2" />`,
  ellipsisVertical: `<circle cx="12" cy="12" r="1" /><circle cx="12" cy="5" r="1" /><circle cx="12" cy="19" r="1" />`,
  chevronDown: `<path d="m6 9 6 6 6-6" />`,
  moonStar: `<path d="M18 5h4" /><path d="M20 3v4" /><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />`,
  messageSquare: `<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />`,
  messageSquarePlus: `<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" /><path d="M12 8v6" /><path d="M9 11h6" />`,
  arrowRight: `<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />`,
  loader: `<path d="M21 12a9 9 0 1 1-6.219-8.56" />`,
} as const;


// ------------------------------------------------------------------ icon paths

// ------------------------------------------------------------------ frame map (30 fps)
export const SECONDS = 10;
const TOTAL = s(SECONDS); // 300
// Until RETURN the showcase plays; after it the screen is pinned at showcase frame 0
// and crossfaded to the same look, so the last frame equals frame 0.
const RETURN = 294;
const VEIL_START = 284; // the fade-out begins exactly as the pencil marks leave

const T_IN = 34; // inbound message arrives; the Raka row unread pill ticks 0 -> 1
const CLICK_AI = 96; // Sparkles button press
const POPOVER = 100; // popover + "Membuat saran..."
const SUGGEST = 124; // suggestion arrives (loading -> success)
const CLICK_USE = 158; // "Pakai" press
const INSERT = 160; // the draft lands in the composer
const CLICK_SEND = 214; // Send press
const SENT = 216; // outgoing bubble + ticks
const SENT_FADE = 8;
const TICKS_IN = 224;
const CIRCLE_IN = 224; // ring complete by 242
const NOTE_IN = 228; // 25 chars -> complete at 258; fully readable until 283

// ------------------------------------------------------------------ measured geometry (app px @1280)
const LIST_W = 416;
const THREAD_X = 270 + LIST_W; // 686
const THREAD_W = 1280 - THREAD_X; // 594
const HEADER_H = 69;
const COMPOSER_TOP = 726;
const PILL = { x: 754, y: 738, w: 458, h: 50 };
const SEND = { x: 1220, y: 738 }; // 40px circle
const AI_GLYPH = { x: 372, y: 762 }; // Sparkles icon centre inside the pill
const POP = { x: 807, y: 573, w: 320, h: 170 };
const USE = { x: 820, y: 702, w: 229, h: 28 };
const RERUN = { x: 1057, y: 702, w: 57, h: 28 };

const C = (px: number, py: number) => [toCanvas(px), toCanvas(py)] as const;

// ------------------------------------------------------------------ data (fictional)
type Row = { name: string; preview: string; time: string; unread?: number };

const ROWS: Row[] = [
  { name: 'Dinda Ayu', preview: 'Kalau pesan sekarang bisa...', time: '14.05' },
  { name: 'Raka Pratama', preview: 'Ongkir ke Surabaya berapa kak?', time: '13.51', unread: 1 },
  { name: 'Sari Wulandari', preview: 'Terima kasih, pesanan sudah...', time: '13.22' },
  { name: 'Hendra Saputra', preview: 'Ada promo untuk pembelian...', time: '13.07', unread: 3 },
  { name: 'Toko Kopi Sedap', preview: 'Oke kak, invoice sudah kami...', time: '11.09' },
  { name: 'Warung Bu Tini', preview: 'Kopi Tora Bali 1 kg masih...', time: '09.49', unread: 5 },
];

const IN_1 = 'Selamat siang, Kopi Gayo 250 gram ready kak?';
const OUT_1 = 'Selamat siang Kak Dinda, ready kak. Harganya Rp 85.000 per bungkus ya.';
const IN_2 = 'Stoknya masih banyak kan? Saya butuh 3 bungkus.';
const IN_3 = 'Kalau pesan sekarang bisa dikirim hari ini?';
const SUGGESTION = 'Halo Kak, Kopi Gayo 250 gram Rp 85.000 per bungkus. Stoknya masih ada, bisa kami kirim hari ini ya.';

// ------------------------------------------------------------------ shared bits
const one: React.CSSProperties = { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };

const Avatar: React.FC<{ size: number; text: string; fontSize?: number; ring?: string; x?: number; y?: number }> = ({ size, text, fontSize = 15, ring = '#fff', x, y }) => (
  <div style={{ position: x !== undefined ? 'absolute' : 'relative', left: x, top: y, width: size, height: size, borderRadius: '50%', background: MUTED, boxShadow: `inset 0 0 0 1px ${ring}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize, lineHeight: 1, fontWeight: 600, color: CAPTION, textTransform: 'capitalize', flex: 'none' }}>{text}</div>
);

const Ticks: React.FC<{ o: number }> = ({ o }) => (
  <span style={{ display: 'inline-flex', opacity: o }}>
    <svg width="18" height="18" viewBox="0 0 16 16" style={{ display: 'block' }}>
      <path fill="none" stroke={PRIMARY} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="m1.75 9.75l2.5 2.5m3.5-4l2.5-2.5m-4.5 4l2.5 2.5l6-6.5" />
    </svg>
  </span>
);

const AttrUser: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={SECONDARY} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block', flex: 'none' }}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
);

const WORKSPACE_CHEVRON = `<path fill="currentColor" d="M19.696 8.72a1.22 1.22 0 0 1-.3.64l-6.09 6.76a1.85 1.85 0 0 1-.58.46a1.7 1.7 0 0 1-1.42.03a1.75 1.75 0 0 1-.62-.42l-6.1-6.83a1.28 1.28 0 0 1-.31-.64a1.31 1.31 0 0 1 .56-1.26a1.36 1.36 0 0 1 .68-.21h13a1.293 1.293 0 0 1 1.15.76c.081.228.092.476.03.71" />`;

// Nav glyph: fixed 36px box, 20.8px icon.
const NavGlyph: React.FC<{ icon: keyof typeof NAV; color: string }> = ({ icon, color }) => {
  const g = NAV[icon];
  return (
    <div style={{ width: 36, height: 20.8, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon svg={g.svg} size={20.8} color={color} viewBox={g.vb} stroke={color} />
    </div>
  );
};

// ------------------------------------------------------------------ shell
const Sidebar: React.FC = () => (
  <div style={{ position: 'absolute', left: 0, top: 0, width: 270, height: 800, background: MAIN_BG, borderRight: `1px solid ${SIDEBAR_BORDER}`, overflow: 'hidden' }}>
    {/* brand row: px-6 pb-2, min-height 70, justify-between */}
    <div style={{ display: 'flex', alignItems: 'center', height: 70, padding: '0 24px 8px', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 }}>
        <svg width={34.6} height={36} viewBox="0 0 44 46" fill="none" aria-hidden style={{ flex: 'none' }}>
          <rect x="3" y="2" width="14" height="42" rx="7" fill="#2F7CF6" />
          <rect x="20" y="3" width="16" height="16" rx="8" fill="#44B8FF" />
          <rect x="20" y="22" width="22" height="22" rx="11" fill="#FFD54A" />
        </svg>
        <span style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600, letterSpacing: '-0.5px', color: HEAD }}>Blazz</span>
      </div>
      <div style={{ width: 20, height: 20, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, lineHeight: 1 }}>🇮🇩</div>
    </div>

    {/* nav: section label 32px block, items 44px + 2px; clipped at the footer band like the real scroll region */}
    <div style={{ position: 'absolute', left: 24, right: 24, top: 70, bottom: 800 - 546 + 16, overflow: 'hidden' }}>
      {([
        ['BERANDA', [['ringkasan', 'Ringkasan'], ['pesan', 'Pesan'], ['kontak', 'Kontak']]],
        ['JANGKAU', [['kampanye', 'Kampanye'], ['template', 'Template pesan'], ['otomatisasi', 'Otomatisasi']]],
        ['ASISTEN BLAZZ', [['gayaBicara', 'Gaya bicara'], ['pengetahuan', 'Pengetahuan bisnis'], ['jamOperasional', 'Jam operasional']]],
      ] as [string, [keyof typeof NAV, string][]][]).map(([section, items]) => (
        <div key={section} style={{ marginTop: 12 }}>
          <div style={{ height: 32, display: 'flex', alignItems: 'center', padding: '0 12px', marginLeft: -10, fontSize: 11, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.88px', textTransform: 'uppercase', color: FOREGROUND, opacity: 0.7 }}>{section}</div>
          {items.map(([icon, name]) => {
            const active = name === 'Pesan';
            return (
              <div key={name} style={{ display: 'flex', alignItems: 'center', minHeight: 44, marginBottom: 2, padding: '6px 9px 6px 8px', borderRadius: 10, background: active ? PRIMARY : 'transparent', color: active ? '#fff' : FOREGROUND, boxSizing: 'border-box' }}>
                <NavGlyph icon={icon} color={active ? '#fff' : FOREGROUND} />
                <span style={{ fontSize: 16, lineHeight: '24px', ...one }}>{name}</span>
                {active ? (
                  <span style={{ marginLeft: 'auto', height: 24, minWidth: 24, padding: '0 6px', borderRadius: 9999, background: SECONDARY, color: '#fff', fontSize: 11, lineHeight: '24px', fontWeight: 500, textAlign: 'center', boxSizing: 'border-box' }}>11</span>
                ) : null}
              </div>
            );
          })}
        </div>
      ))}
    </div>

    {/* footer (measured 1280): promo 546..660, switcher 672..713, profile 726..787 */}
    <div style={{ position: 'absolute', left: 16, right: 16, top: 546 }}>
      <div style={{ position: 'relative', height: 114, borderRadius: 10, background: PRIMARY_50, padding: 16, boxSizing: 'border-box', overflow: 'hidden' }}>
        <div style={{ fontSize: 18, lineHeight: '20px', fontWeight: 600, color: SIDEBAR_FG, maxWidth: 120 }}>Workspace Hub</div>
        <div style={{ marginTop: 8, fontSize: 12, lineHeight: '18px', color: CAPTION, maxWidth: 120 }}>Kelola chat, campaign, dan pengaturan dalam satu tempat.</div>
        <div style={{ marginTop: 12, display: 'inline-flex', alignItems: 'center', height: 36, padding: '0 14px', borderRadius: 8, background: PRIMARY, color: '#fff', fontSize: 13, lineHeight: '20px', fontWeight: 600 }}>Pengaturan</div>
        <img src={staticFile('blazz/workspace-24.svg')} alt="" style={{ position: 'absolute', right: 4, bottom: 4, height: 90, width: 'auto', opacity: 0.95 }} />
      </div>
      <div style={{ marginTop: 12, height: 41, borderRadius: 14, border: `1px solid ${SIDEBAR_BORDER}`, background: MAIN_BG, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', boxSizing: 'border-box', boxShadow: '0 1px 2px rgba(16,24,40,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 13, lineHeight: '20px', color: SIDEBAR_FG, minWidth: 0 }}>
          <span style={{ flex: 'none' }}>Tim:&nbsp;</span>
          <span style={{ fontWeight: 500, ...one }}>Toko Nusantara</span>
        </div>
        <Icon svg={WORKSPACE_CHEVRON} size={16} color={SIDEBAR_FG} fill={SIDEBAR_FG} stroke="none" />
      </div>
      <div style={{ marginTop: 13, height: 61, borderRadius: 10, border: `1px solid ${SIDEBAR_BORDER}`, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '0 10px', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
          <div style={{ width: 36, height: 36, borderRadius: 14, background: MUTED, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
            <Icon svg={NAV.user.svg} size={20} color={CAPTION} stroke={CAPTION} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 15, lineHeight: '24px', fontWeight: 600, color: HEAD, textTransform: 'capitalize', width: 90, ...one }}>Admin</div>
            <div style={{ fontSize: 12, lineHeight: '16px', fontWeight: 500, color: CAPTION, ...one }}>Lihat Profil</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon svg={L.moonStar} size={20} color={CAPTION} />
          </div>
          <div style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon svg={NAV.logout.svg} size={20} color={CAPTION} stroke={CAPTION} />
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ------------------------------------------------------------------ list column
const ListColumn: React.FC<{ preview: string; unreadRaka: number }> = ({ preview, unreadRaka }) => (
  <div style={{ position: 'absolute', left: 270, top: 0, width: LIST_W, height: 800, background: CARD, borderRight: `1px solid ${BORDER}` }}>
    {/* toolbar: px-5 pt-4 pb-4 border-b, header+count, search, chips */}
    <div style={{ position: 'absolute', left: 0, top: 0, width: LIST_W, padding: '16px 20px', boxSizing: 'border-box', borderBottom: `1px solid ${BORDER}` }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <h2 style={{ margin: 0, fontSize: 16, lineHeight: '24px', fontWeight: 600, letterSpacing: '-0.4px', color: HEAD }}>Chat</h2>
        <span style={{ marginLeft: 10, height: 24, minWidth: 24, padding: '0 8px', borderRadius: 9999, background: MUTED, color: CAPTION, fontSize: 12, lineHeight: '24px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box' }}>{ROWS.length}</span>
        <div style={{ marginLeft: 'auto', width: 40, height: 40, borderRadius: '50%', background: PRIMARY, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon svg={L.plus} size={18} color="#fff" />
        </div>
      </div>
      <div style={{ marginTop: 16, height: 46, borderRadius: 18, border: '1px solid rgba(235,241,246,0.8)', background: CARD, display: 'flex', alignItems: 'center', padding: '0 14px', boxSizing: 'border-box', boxShadow: '0 1px 2px rgba(16,24,40,0.04)' }}>
        <Icon svg={L.search} size={17} strokeWidth={2.25} color={CAPTION} />
        <span style={{ marginLeft: 10, fontSize: 14, lineHeight: '20px', color: CAPTION }}>Search name or number...</span>
      </div>
      <div style={{ marginTop: 16, paddingBottom: 4, display: 'flex', gap: 6, overflow: 'hidden' }}>
        {([['Semua', true, 6], ['Personal', false, 5], ['Chat Grup', false, 1], ['Belum dibaca', false, 3], ['Milikku', false, 2], ['Diarsipkan', false, 0]] as [string, boolean, number][]).map(([label, active, count]) => (
          <div key={label} style={{ height: 36, flex: 'none', borderRadius: 9999, padding: '0 12px', display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, lineHeight: '16px', fontWeight: 600, background: active ? PRIMARY : MUTED, color: active ? '#fff' : CAPTION }}>
            {label}
            {count > 0 ? <span style={{ fontSize: 11, fontWeight: 700, color: active ? 'rgba(255,255,255,0.8)' : CAPTION }}>{count}</span> : null}
          </div>
        ))}
      </div>
    </div>

    {/* rows: 68px, 8px gap; absolute inset 8/8 inside px-1.5 py-2 */}
    <div style={{ position: 'absolute', left: 0, top: 190, width: LIST_W, height: 610, padding: '8px 6px', boxSizing: 'border-box', overflow: 'hidden' }}>
      {ROWS.map((row, i) => {
        const top = 8 + i * 76;
        const active = i === 0;
        const unread = i === 1 ? unreadRaka : row.unread ?? 0;
        return (
          <div key={row.name} style={{ position: 'absolute', left: 8, right: 8, top, height: 68, borderRadius: 18, background: active ? 'rgba(30,77,183,0.08)' : 'transparent', boxShadow: active ? '0 0 0 1px rgba(30,77,183,0.10)' : 'none', padding: '12px 44px 12px 14px', boxSizing: 'border-box' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <Avatar size={44} text={row.name[0] ?? ''} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                  <h3 style={{ margin: 0, fontSize: 16, lineHeight: '20px', fontWeight: active || row.unread ? 600 : 500, letterSpacing: '-0.4px', color: SIDEBAR_FG, ...one }}>{row.name}</h3>
                  <span style={{ marginLeft: 8, flex: 'none', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: CAPTION, fontVariantNumeric: 'tabular-nums' }}>{row.time}</span>
                </div>
                <div style={{ marginTop: 2, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                  <p style={{ margin: 0, flex: 1, minWidth: 0, fontSize: 14, lineHeight: '19.25px', fontWeight: unread ? 500 : 400, color: CAPTION, ...one }}>{active ? preview : row.preview}</p>
                  {unread > 0 ? (
                    <span style={{ marginLeft: 8, flex: 'none', height: 20, minWidth: 20, padding: '0 4px', borderRadius: 9999, background: PRIMARY, color: '#fff', fontSize: 11, lineHeight: '20px', fontWeight: 700, textAlign: 'center', boxSizing: 'border-box' }}>{unread}</span>
                  ) : null}
                </div>
              </div>
            </div>
            {active ? (
              <div style={{ position: 'absolute', right: 12, top: '50%', width: 28, height: 28, marginTop: -14, borderRadius: '50%', background: 'rgba(246,249,252,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon svg={L.chevronDown} size={16} color={BODY} />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  </div>
);

// ------------------------------------------------------------------ bubble
const Bubble: React.FC<{ out?: boolean; x: number; y: number; w: number; text: string; time: string; ticks?: number; tag?: boolean; opacity?: number; dy?: number }> = ({ out, x, y, w, text, time, ticks = 1, tag, opacity = 1, dy = 0 }) => (
  <div
    style={{
      position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', opacity, transform: dy ? `translateY(${dy}px)` : undefined,
      padding: '12px 16px 9px', borderRadius: out ? '18px 14px 18px 18px' : '14px 18px 18px 18px',
      border: `1px solid ${out ? PRIMARY_100 : 'rgba(235,241,246,0.7)'}`, background: out ? PRIMARY_50 : CARD,
      color: BODY, fontSize: 15, lineHeight: '22.5px', boxShadow: '0 1px 2px rgba(16,24,40,0.05)',
    }}
  >
    <div style={{ whiteSpace: 'pre-wrap', overflowWrap: 'break-word' }}>{text}</div>
    <div style={{ marginTop: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      {out && tag ? (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, height: 18, padding: '0 8px', borderRadius: 9999, border: '1px solid rgba(14,165,233,0.2)', background: 'rgba(14,165,233,0.1)', color: SECONDARY, fontSize: 11, lineHeight: 1, fontWeight: 500, whiteSpace: 'nowrap' }}>
          <AttrUser />
          Admin
        </span>
      ) : <span />}
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}>
        <p style={{ margin: 0, fontSize: 13, lineHeight: 1, color: CAPTION, fontVariantNumeric: 'tabular-nums' }}>{time}</p>
        {out ? <Ticks o={ticks} /> : null}
      </div>
    </div>
  </div>
);

// ------------------------------------------------------------------ thread
const Thread: React.FC<{ f: number }> = ({ f }) => {
  const inOp = t(f, T_IN, T_IN + 10);
  const inY = t(f, T_IN, T_IN + 12, 10, 0);
  const popOp = t(f, POPOVER, POPOVER + 8);
  const popScale = t(f, POPOVER, POPOVER + 8, 0.96, 1, (v) => v);
  const loading = f >= POPOVER && f < SUGGEST;
  const sugOp = t(f, SUGGEST, SUGGEST + 8);
  const pressed = f >= CLICK_USE && f < CLICK_USE + 5;
  const inserted = f >= INSERT;
  const sent = f >= SENT;
  const sentOp = t(f, SENT, SENT + SENT_FADE);
  const ticksOp = t(f, TICKS_IN, TICKS_IN + 8);

  return (
    <div style={{ position: 'absolute', left: THREAD_X, top: 0, width: THREAD_W, height: 800, background: CHAT_BG, backgroundImage: `radial-gradient(circle, ${CHAT_DOT} 1px, transparent 1px)`, backgroundSize: '24px 24px', borderLeft: `1px solid ${BORDER}` }}>
      {/* header: px-6 py-3.5, 69px */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: THREAD_W, height: HEADER_H, background: CARD, borderBottom: '1px solid rgba(235,241,246,0.7)', boxSizing: 'border-box', padding: '14px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Avatar size={40} text="D" fontSize={14} ring={SIDEBAR_BORDER} />
          <div style={{ minWidth: 0, flex: 1 }}>
            <p style={{ margin: 0, fontSize: 16, lineHeight: '16px', fontWeight: 600, letterSpacing: '-0.4px', color: HEAD }}>Dinda Ayu</p>
            <p style={{ margin: '4px 0 0', display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, lineHeight: '20px', color: CAPTION }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: SUCCESS, flex: 'none' }} />
              +62 812-4000-1043
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 'none' }}>
            {[L.search, L.phone, L.video].map((svg, i) => (
              <div key={i} style={{ width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: i > 0 ? 0.45 : 1 }}>
                <Icon svg={svg} size={16} color={CAPTION} />
              </div>
            ))}
            <div style={{ width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon svg={L.ellipsisVertical} size={16} color={CAPTION} />
            </div>
          </div>
        </div>
      </div>

      {/* body: measured bubble tops 127 / 223 / 342 / 507 app px */}
      <div style={{ position: 'absolute', left: 0, top: HEADER_H, width: THREAD_W, height: COMPOSER_TOP - HEADER_H, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: 8, width: THREAD_W, height: 54, display: 'flex', alignItems: 'center', gap: 12, padding: '0 20px', boxSizing: 'border-box' }}>
          <div style={{ flex: 1, height: 1, background: 'rgba(235,241,246,0.6)' }} />
          <span style={{ flex: 'none', height: 24, padding: '0 12px', borderRadius: 9999, border: '1px solid rgba(235,241,246,0.6)', background: 'rgba(255,255,255,0.8)', color: CAPTION, fontSize: 11, lineHeight: '22px', fontWeight: 500 }}>Hari ini</span>
          <div style={{ flex: 1, height: 1, background: 'rgba(235,241,246,0.6)' }} />
        </div>

        <Bubble x={12} y={127 - HEADER_H} w={349} text={IN_1} time={'14.27'} />
        <Bubble out x={THREAD_W - 36 - 349} y={223 - HEADER_H} w={349} text={OUT_1} time="14.29" tag ticks={1} />
        <Bubble x={12} y={342 - HEADER_H} w={349} text={IN_2} time="14.47" />

        {f >= T_IN ? (
          <Bubble x={12} y={507 - HEADER_H} w={349} text={IN_3} time="14.05" opacity={inOp} dy={inY} />
        ) : null}

        {sent ? (
          <Bubble out x={THREAD_W - 36 - 349} y={507 - HEADER_H + 96} w={349} text={SUGGESTION} time="14.06" tag ticks={ticksOp} opacity={sentOp} />
        ) : null}
      </div>

      {/* composer: px-5 py-3; attach 40, pill 458x50, send 40 */}
      <div style={{ position: 'absolute', left: 0, top: COMPOSER_TOP, width: THREAD_W, height: 74, padding: '12px 20px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', border: '1px solid rgba(30,77,183,0.1)', background: PRIMARY_50, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
          <Icon svg={L.paperclip} size={16} color={PRIMARY} />
        </div>
        <div style={{ position: 'relative', width: PILL.w, height: PILL.h, borderRadius: 18, border: '1px solid rgba(235,241,246,0.8)', background: CARD, display: 'flex', alignItems: 'center', gap: 6, padding: '0 6px', boxSizing: 'border-box', boxShadow: '0 1px 2px rgba(16,24,40,0.04)' }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, lineHeight: 1, flex: 'none' }}>😊</div>
          <div style={{ width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
            <Icon svg={L.sparkles} size={16} color={f >= POPOVER ? PRIMARY : CAPTION} />
          </div>
          <div style={{ width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
            <Icon svg={L.layoutTemplate} size={16} color={CAPTION} />
          </div>
          <div style={{ width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
            <Icon svg={L.mic} size={16} color={CAPTION} />
          </div>
          <div style={{ flex: 1, minWidth: 0, fontSize: 14, lineHeight: '24px', color: inserted ? BODY : CAPTION, whiteSpace: 'nowrap', overflow: 'hidden' }}>
            {inserted ? SUGGESTION : 'Type your message...'}
          </div>
        </div>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: PRIMARY, opacity: inserted ? 1 : 0.4, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
          <Icon svg={L.send} size={16} color="#fff" />
        </div>
      </div>

      {/* AI popover: measured 320x170 at (807,573); loading shrinks to a strip */}
      {f >= POPOVER && f < CLICK_USE + 4 ? (
        <div style={{ position: 'absolute', left: POP.x - THREAD_X, top: POP.y, width: POP.w, height: loading ? 86 : POP.h, borderRadius: 14, border: `1px solid ${BORDER}`, background: CARD, padding: 12, boxSizing: 'border-box', boxShadow: '0 8px 24px rgba(16,24,40,0.12), 0 2px 6px rgba(16,24,40,0.06)', opacity: popOp, transform: `scale(${popScale})`, transformOrigin: 'left bottom' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, lineHeight: '16px', fontWeight: 500, color: CAPTION }}>
            <Icon svg={L.sparkles} size={12} color={CAPTION} />
            Saran balasan AI
          </div>
          {loading ? (
            <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, lineHeight: '20px', color: CAPTION }}>
              <Icon svg={L.loader} size={12} color={CAPTION} />
              Membuat saran...
            </div>
          ) : (
            <>
              <p style={{ margin: '8px 0 0', padding: 8, borderRadius: 8, background: MUTED, fontSize: 14, lineHeight: '22.75px', color: BODY, opacity: sugOp }}>{SUGGESTION}</p>
              <div style={{ marginTop: 8, display: 'flex', gap: 8, opacity: sugOp }}>
                <div style={{ width: USE.w, height: USE.h, borderRadius: 8, background: pressed ? '#183e94' : PRIMARY, color: '#fff', fontSize: 12, lineHeight: '16px', fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 12px', boxSizing: 'border-box' }}>Pakai</div>
                <div style={{ width: RERUN.w, height: RERUN.h, borderRadius: 8, border: `1px solid ${BORDER}`, background: MUTED, color: BODY, fontSize: 12, lineHeight: '16px', fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 12px', boxSizing: 'border-box' }}>Ulang</div>
              </div>
            </>
          )}
        </div>
      ) : null}
    </div>
  );
};

// ------------------------------------------------------------------ screen
const Screen: React.FC<{ f: number }> = ({ f }) => {
  const preview = f >= SENT ? SUGGESTION : f >= T_IN ? IN_3 : 'Kalau pesan sekarang bisa...';
  const unreadRaka = f >= T_IN ? 1 : 0;
  return (
    <>
      <Sidebar />
      <ListColumn preview={preview} unreadRaka={unreadRaka} />
      <Thread f={f} />
    </>
  );
};

// ------------------------------------------------------------------ exhibit
const Blazz: React.FC = () => {
  const raw = useCurrentFrame();
  const f = raw < RETURN ? raw : 0;
  // Redline geometry in canvas px. The sent bubble is app (895..1244, 603..714).
  // Circle draws bottom = y + h + 16 (12px ry pad + 4px overshoot), so h is capped to keep
  // the whole ellipse >=6px above the canvas bottom (1000) and clear of the composer (top 907.5).
  const circle = { x: C(902, 0)[0], y: C(0, 598)[1], w: C(330, 0)[0], h: C(0, 110)[1] };
  const note = { x: C(742, 0)[0], y: C(0, 474)[1], w: C(300, 0)[0] };

  return (
    <AbsoluteFill style={{ background: MAIN_BG, fontFamily: DM_SANS, color: FOREGROUND }}>
      <AppFrame background={MAIN_BG} fontFamily={DM_SANS} color={FOREGROUND}>
        <Screen f={f} />
      </AppFrame>

      {/* The pencil marks the reply the person actually sent. It stays mounted to RETURN so the
          veil fades it out; once the screen resets under a fully opaque veil it is covered. */}
      {raw < RETURN ? (
        <>
          <Circle x={circle.x - 9} y={circle.y - 8} w={circle.w + 18} h={circle.h + 18} start={CIRCLE_IN} dur={18} />
          <Note x={note.x} y={note.y} text="AI drafts, a person sends" start={NOTE_IN} size={30} maxWidth={note.w} color={PENCIL} />
        </>
      ) : null}

      <Cursor
        keys={[
          [56, 1560, 960],
          [CLICK_AI - 6, ...C(AI_GLYPH.x, AI_GLYPH.y + 10)],
          [CLICK_AI, ...C(AI_GLYPH.x, AI_GLYPH.y + 10)],
          [CLICK_USE - 8, ...C(USE.x + 90, USE.y + 16)],
          [CLICK_USE, ...C(USE.x + 90, USE.y + 16)],
          [CLICK_SEND - 8, ...C(SEND.x + 20, SEND.y + 22)],
          [CLICK_SEND, ...C(SEND.x + 20, SEND.y + 22)],
          [TICKS_IN + 14, 1560, 960],
        ]}
        clicks={[CLICK_AI, CLICK_USE, CLICK_SEND]}
      />

      {/* veil: opaque by RETURN, so the screen's reset to its frame-0 state is hidden; flat to the end */}
      <AbsoluteFill style={{ background: MAIN_BG, opacity: Math.max(t(raw, VEIL_START, RETURN, 0, 1, EASE_IN_OUT), t(raw, 0, 10, 1, 0, EASE_IN_OUT)), pointerEvents: 'none', zIndex: 100 }} />
    </AbsoluteFill>
  );
};

export default Blazz;

import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { AppFrame } from '../lib/AppFrame';
import { INTER } from '../lib/fonts';
import { t, s, W, EASE_IN_OUT } from '../lib/motion';
import { Cursor } from '../lib/Cursor';
import { Circle, Note, PENCIL } from '../lib/redline';
import { Icon } from '../lib/Icon';

/**
 * MyArchery admin, Skoring Kualifikasi (RCD/myarchery/admin, route
 * /dashboard/event/:id/scoring-qualification), desktop 1440x900.
 * Px, colours, labels and icon paths come from the admin source: theme.scss
 * (:root tokens), _variables.scss (Bootstrap 5 overrides), layouts/ma/dashboard,
 * components/ma (buttons, toolbar-filters, icons) and the scoring-qualification
 * page. Archer names and clubs are invented. Logo and fallback avatar are copied
 * from the repo into public/myarchery/.
 */

export const SECONDS = 12;
const TOTAL = s(SECONDS);
const APP_W = 1440;
const K = W / APP_W; // app px -> canvas px
const BASE = '#F8F8FB'; // body background ($body-bg)

/* ---------- tokens ---------- */
const BLUE = '#0d47a1'; // --ma-blue
const BLUE_400 = '#3d6cb4'; // --ma-blue-400
const BLUE_50 = '#e8eaf1'; // --ma-blue-50 (footer)
const PRI_50 = '#e7edf6'; // --ma-primary-blue-50 (thead, active knob)
const BLUE_200 = '#90aad4'; // active session tab bar
const YELLOW = '#ffb420'; // --ma-yellow (active category tab bar)
const RED = '#bf152c'; // --ma-red (bud rest icon)
const GRAY_400 = '#afafaf'; // --ma-gray-400 (inactive session tab)
const GRAY_200 = '#e2e2e2'; // --ma-gray-200 (disabled tab)
const GRAY_50 = '#f6f6f6'; // --ma-gray-50 (editor panel, active row)
const INK = '#1c1c1c'; // --ma-txt-black
const BODY = '#495057'; // $body-color
const DARK = '#343a40'; // $dark
const DANGER = '#f46a6a'; // $danger
const BORDER = '#eff2f7'; // $border-color
const PLACE = '#6a7187'; // SelectScore placeholder
const FOCUS = '#2684ff'; // react-select focus

/* ---------- icons: verbatim inner markup from the admin's icon components ---------- */
const ICON = {
  home: '<path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"/><path d="M9 22V12H15V22"/>',
  file: '<path d="M13 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V9L13 2Z"/><path d="M13 2V9H20"/>',
  budrest:
    '<path d="M17.5365 1.55697C17.6737 1.61366 17.7909 1.70977 17.8734 1.83313C17.9559 1.95649 18 2.10156 18 2.24997V5.99997H21.75C21.8985 5.99971 22.0438 6.04355 22.1674 6.12594C22.291 6.20833 22.3873 6.32557 22.4442 6.46278C22.5011 6.59999 22.5159 6.75099 22.4869 6.89666C22.4578 7.04232 22.3862 7.17608 22.281 7.28097L19.281 10.281C19.2112 10.3506 19.1284 10.4057 19.0373 10.4433C18.9462 10.4809 18.8486 10.5001 18.75 10.5H14.5605L13.4505 11.6115C13.5098 11.8338 13.5172 12.0669 13.4722 12.2926C13.4271 12.5183 13.3307 12.7306 13.1905 12.9131C13.0503 13.0956 12.8701 13.2435 12.6636 13.3452C12.4572 13.447 12.2302 13.4999 12 13.5C11.6022 13.5 11.2207 13.3419 10.9394 13.0606C10.6581 12.7793 10.5 12.3978 10.5 12L10.5015 11.931C10.5118 11.7069 10.5722 11.488 10.6783 11.2904C10.7844 11.0927 10.9334 10.9214 11.1145 10.789C11.2955 10.6566 11.504 10.5665 11.7245 10.5253C11.9449 10.4841 12.1719 10.4929 12.3885 10.551L13.5 9.43947V5.24997C13.4998 5.15141 13.5191 5.05379 13.5567 4.96268C13.5942 4.87156 13.6494 4.78875 13.719 4.71897L16.719 1.71897C16.824 1.61415 16.9577 1.54281 17.1032 1.51397C17.2487 1.48513 17.3995 1.5001 17.5365 1.55697ZM18.4395 8.99997L19.9395 7.49997H17.25C17.0511 7.49997 16.8603 7.42095 16.7197 7.2803C16.579 7.13965 16.5 6.94888 16.5 6.74997V4.06047L15 5.56047V8.99997H18.4395ZM20.9175 10.764C21.1763 12.6317 20.842 14.5335 19.9617 16.201C19.0814 17.8684 17.6996 19.2173 16.0115 20.0572C14.3233 20.897 12.414 21.1855 10.553 20.8818C8.69208 20.578 6.97353 19.6975 5.63998 18.3645C4.30642 17.0314 3.42523 15.3132 3.12078 13.4524C2.81634 11.5916 3.10402 9.68216 3.94323 7.99365C4.78243 6.30514 6.13077 4.92285 7.79788 4.04191C9.465 3.16098 11.3667 2.8259 13.2345 3.08397L12.66 3.65847C12.4222 3.89626 12.2408 4.18432 12.129 4.50147L12 4.49997C10.5112 4.50019 9.05615 4.94351 7.82014 5.77346C6.58413 6.60342 5.6231 7.78246 5.05943 9.16044C4.49577 10.5384 4.35497 12.053 4.65497 13.5112C4.95496 14.9695 5.68219 16.3055 6.74403 17.3491C7.80586 18.3926 9.15427 19.0966 10.6175 19.3712C12.0808 19.6459 13.5927 19.4788 14.9607 18.8914C16.3286 18.3039 17.4908 17.3225 18.2992 16.0723C19.1076 14.8221 19.5256 13.3596 19.5 11.871C19.816 11.7592 20.1029 11.5783 20.34 11.3415L20.916 10.764H20.9175ZM12 6.74997C10.9617 6.74997 9.94663 7.05788 9.08327 7.63476C8.21991 8.21163 7.54701 9.03157 7.14965 9.99088C6.75229 10.9502 6.64832 12.0058 6.85089 13.0242C7.05346 14.0426 7.55348 14.9781 8.2877 15.7123C9.02193 16.4465 9.95739 16.9465 10.9758 17.1491C11.9942 17.3517 13.0498 17.2477 14.0091 16.8503C14.9684 16.453 15.7884 15.7801 16.3652 14.9167C16.9421 14.0534 17.25 13.0383 17.25 12H15.75C15.75 12.7417 15.5301 13.4667 15.118 14.0834C14.706 14.7 14.1203 15.1807 13.4351 15.4645C12.7499 15.7483 11.9959 15.8226 11.2684 15.6779C10.541 15.5332 9.87281 15.1761 9.34836 14.6516C8.82392 14.1272 8.46676 13.459 8.32207 12.7316C8.17738 12.0041 8.25164 11.2501 8.53547 10.5649C8.8193 9.87969 9.29994 9.29402 9.91663 8.88196C10.5333 8.4699 11.2583 8.24997 12 8.24997V6.74997Z" fill="currentColor"/>',
  medal:
    '<path d="M15.1133 0.927766C14.8771 1.13777 13.0396 4.78433 13.0396 4.78433L11.6724 10.299L16.9924 9.8112C16.9924 9.8112 21.4177 1.58183 21.5074 1.39152C21.6671 1.04589 21.7524 0.903704 21.1421 0.903704C20.5317 0.901517 15.3342 0.730891 15.1133 0.927766Z" fill="#176CC7"/>' +
    '<path d="M17.8677 9.46937C17.6031 9.32718 9.80681 9.20468 9.62306 9.46937C9.45681 9.70999 9.55088 10.9722 9.61431 11.1231C9.72806 11.3856 12.2328 12.4028 12.2328 12.4028V13.035C12.2328 13.035 12.4034 13.105 13.8646 13.105C15.3259 13.105 15.6168 13.0306 15.6168 13.0306L15.6278 12.4225C15.6278 12.4225 17.8021 11.3025 17.9159 11.1472C18.0165 11.0181 18.1324 9.61156 17.8677 9.46937ZM15.6059 11.4687C15.6059 11.4687 15.6365 11.1669 15.4856 11.0925C15.3346 11.0159 12.7249 11.0291 12.5193 11.04C12.3137 11.0509 12.3137 11.4184 12.3137 11.4184L10.6796 10.5544L10.6512 10.2656L16.7631 10.2984L16.7762 10.6878L15.6059 11.4687Z" fill="#FCC11A"/>' +
    '<path d="M12.9151 11.3398C12.7095 11.3398 12.5542 11.5717 12.5542 11.9392C12.5542 12.2848 12.6723 12.5692 12.9326 12.5539C13.1798 12.5408 13.2979 12.228 13.2804 11.9348C13.2586 11.5914 13.1754 11.3398 12.9151 11.3398Z" fill="#FDFFFF"/>' +
    '<path d="M6.41162 20.1448C6.41162 25.3861 11.1607 27.567 14.3129 27.473C17.9857 27.3636 21.9363 24.5767 21.6104 19.5761C21.3041 14.8839 17.3032 12.6439 13.8513 12.6701C9.83943 12.6986 6.41162 15.5664 6.41162 20.1448Z" fill="#F8932A"/>' +
    '<path d="M14.1136 26.5324C14.0589 26.5324 14.002 26.5324 13.9473 26.5302C12.3067 26.4755 10.6398 25.8564 9.45422 24.708C8.18547 23.4786 7.40235 21.9233 7.39797 20.1361C7.38703 15.4418 11.4098 13.7158 13.9977 13.7158H14.0195C17.5261 13.7311 20.5558 16.3518 20.6345 20.0464C20.6695 21.6914 19.9958 23.4327 18.6745 24.7321C17.443 25.9418 15.6252 26.5324 14.1136 26.5324Z" fill="#FCC11A"/>' +
    '<path d="M5.58029 0.813597C5.44248 0.940472 10.7122 10.3248 10.7122 10.3248C10.7122 10.3248 11.5959 10.4386 13.569 10.4561C15.5422 10.4736 16.52 10.3423 16.52 10.3423C16.52 10.3423 12.4228 0.907659 12.1778 0.813597C12.0575 0.765472 10.4344 0.747972 8.84842 0.730472C7.26029 0.710784 5.71154 0.691097 5.58029 0.813597Z" fill="#2E9DF4"/>' +
    '<path d="M11.4387 14.7328C11.1193 14.4593 9.49398 15.284 8.35211 17.1718C7.58648 18.4384 7.52086 20.0593 8.00867 20.0856C8.49648 20.1118 8.48992 18.5084 9.55086 17.1062C10.8327 15.4196 11.9002 15.1287 11.4387 14.7328Z" fill="#FEFFFA"/>' +
    '<path d="M14.0809 14.6348C13.6543 14.6348 12.9893 17.4545 12.4665 17.8023C11.9437 18.1501 9.23556 17.8176 9.20493 18.1982C9.17431 18.5788 11.2152 20.1626 11.4537 20.7466C11.6921 21.3307 10.4234 23.9448 10.7734 24.1985C11.1212 24.4523 13.3065 22.6301 14.0349 22.6301C14.794 22.6301 16.7496 24.5748 17.0756 24.3079C17.419 24.0279 16.3165 21.4729 16.4893 20.8866C16.6643 20.3004 19.0377 19.0491 18.9437 18.4804C18.8496 17.9095 16.0934 18.3382 15.5859 17.8635C15.0784 17.3888 14.5402 14.6348 14.0809 14.6348Z" fill="#F8932A"/>',
  chevronRight: '<path d="M9 18L15 12L9 6"/>',
  chevronLeft: '<path d="M15 18L9 12L15 6"/>',
  x: '<path d="M18 6L6 18"/><path d="M6 6L18 18"/>',
  search:
    '<path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z"/><path d="M21 21L16.65 16.65"/>',
  branch:
    '<path d="M12 16.5V7.5"/><path d="M5 4.5H19V7.5H5V4.5Z"/><path d="M4 16L7 12.5H16.987L20 16"/><path d="M2 16.5H6V20.5H2V16.5Z"/><path d="M10 16.5H14V20.5H10V16.5Z"/><path d="M18 16.5H22V20.5H18V16.5Z"/>',
  download: '<path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15"/><path d="M7 10L12 15L17 10"/><path d="M12 15V3"/>',
  // react-select DownChevron (the shot and rank selects' dropdown indicator)
  select:
    '<path d="M4.516 7.548c0.436-0.446 1.043-0.481 1.576 0l3.908 3.747 3.908-3.747c0.533-0.481 1.141-0.446 1.574 0 0.436 0.445 0.408 1.197 0 1.615-0.406 0.418-4.695 4.502-4.695 4.502-0.217 0.223-0.502 0.335-0.787 0.335s-0.57-0.112-0.789-0.335c0 0-4.287-4.084-4.695-4.502s-0.436-1.17 0-1.615z"/>',
  // boxicons bx-power-off (glyph eb03 from assets/fonts/boxicons.svg, em box 1024, ascent 960)
  power:
    '<path transform="translate(0 960) scale(1 -1)" d="M512 64c188.203 0 341.333 153.131 341.333 341.333 0 142.933-88.405 265.429-213.333 316.203v-94.848c76.373-44.373 128-126.848 128-221.355 0-141.184-114.816-256-256-256s-256 114.816-256 256c0 94.507 51.627 177.024 128 221.355v94.848c-124.928-50.773-213.333-173.269-213.333-316.203 0-188.203 153.131-341.333 341.333-341.333zM469.333 874.667h85.333v-426.667h-85.333z"/>',
};

/* ---------- timing (frames at 30 fps) ---------- */
const OPEN_CLICK = 36; // chevron on Raka Pratama's row
const OPEN_AT = 37; // score editor mounts, columns collapse to Total
const SHOT_CLICK = [70, 88, 106, 124, 142, 160]; // 6 shots of end 6
const CLOSE_CLICK = 184; // the panel's X saves
const SAVE_AT = 188; // editor closes, columns return, toast, Total updates
const MOVE = 192; // rank rows reorder
const MOVE_END = 206;
const TOAST_OUT = 246;
const CIRCLE_AT = 214;
const NOTE_AT = 222;

/* ---------- scoring data (fictional archers, real rules) ---------- */
const SHOTS = ['X', '10', '9', 'M', '8', '7']; // end 6, typed in the editor
const PRE_ENDS: string[][] = [
  ['9', '8', 'X', '7', '8', 'M'],
  ['10', '7', '9', '8', '8', '6'],
  ['8', '9', '6', '10', '7', '8'],
  ['7', '9', '8', '7', 'M', '8'],
  ['9', '7', '8', '10', '6', '5'],
];
// editor rules (editor-form.jsx): m = 0, x = 10 and counts as X, X+10 counts x or 10
const val = (v: string) => (v === 'X' ? 10 : v === 'M' ? 0 : Number(v));
const endSum = (vs: string[]) => vs.reduce((a, v) => a + val(v), 0);
const isX = (v: string) => v === 'X';
const isTen = (v: string) => v === 'X' || v === '10';
const ALL_PRE = ([] as string[]).concat(...PRE_ENDS);
const PRE_TOTAL = PRE_ENDS.reduce((a, e) => a + endSum(e), 0); // 222
const PRE_X = ALL_PRE.filter(isX).length;
const PRE_X10 = ALL_PRE.filter(isTen).length;
const E6_TOTAL = endSum(SHOTS); // 44
const E6_X = SHOTS.filter(isX).length;
const E6_X10 = SHOTS.filter(isTen).length;

type Stat = { total: number; arrows: number; x10: number; x: number };
type Archer = { bud: string; name: string; club: string; before: Stat; after?: Stat };
const ARCHERS: Archer[] = [
  { bud: '1A', name: 'Dimas Aditya', club: 'Padepokan Busur', before: { total: 296, arrows: 36, x10: 9, x: 3 } },
  { bud: '2A', name: 'Bagas Wicaksono', club: 'Klub Panahan Garuda', before: { total: 288, arrows: 36, x10: 8, x: 2 } },
  { bud: '3A', name: 'Galih Permana', club: 'Gelora Busur Timur', before: { total: 262, arrows: 36, x10: 7, x: 1 } },
  { bud: '4A', name: 'Yoga Prasetyo', club: 'Sakti Archery Club', before: { total: 240, arrows: 36, x10: 6, x: 1 } },
  { bud: '5A', name: 'Sandi Wijaya', club: 'Wirasatya Archery', before: { total: 231, arrows: 36, x10: 5, x: 0 } },
  { bud: '6A', name: 'Ilham Maulana', club: 'Taruna Busur', before: { total: 226, arrows: 36, x10: 5, x: 1 } },
  {
    bud: '7A',
    name: 'Raka Pratama',
    club: 'Klub Panahan Garuda',
    before: { total: PRE_TOTAL, arrows: 30, x10: PRE_X10, x: PRE_X },
    after: { total: PRE_TOTAL + E6_TOTAL, arrows: 36, x10: PRE_X10 + E6_X10, x: PRE_X + E6_X },
  },
  { bud: '8A', name: 'Fajar Nugroho', club: 'Harapan Panah', before: { total: 188, arrows: 36, x10: 3, x: 0 } },
];
// rank order once the score is saved (Raka moves from 7 to 3)
const AFTER_ORDER = ['Dimas Aditya', 'Bagas Wicaksono', 'Raka Pratama', 'Galih Permana', 'Yoga Prasetyo', 'Sandi Wijaya', 'Ilham Maulana', 'Fajar Nugroho'];
const RAKA = 6; // index in ARCHERS
const TABS = ['Recurve', 'Compound', 'Barebow'];

/* ---------- layout (app px, measured from the source's flow) ---------- */
const VIEW_TOP = 375.5; // top of the white table area (below the toolbar)
const THEAD_H = 52; // th: 12 + 24px icon + 12, plus the header's bottom border
const ROW_H = 34; // td: 2 + 28px expander + 2 + border (measured on the still)
const BODY_TOP = VIEW_TOP + THEAD_H + 2; // tbody top border 2px
const ROW_TOP = (i: number) => BODY_TOP + i * ROW_H;
const CHEV = { x: 1318, y: ROW_TOP(RAKA) + ROW_H / 2 };
const CLOSE = { x: 1312, y: 405 };
const SHOT_Y = 700; // end 6 row inside the editor grid (measured on the still)
const SHOT_X = [930, 992, 1054, 1116, 1178, 1241];
const REST = { x: 1000, y: 800 };

/* ---------- small pieces ---------- */
const Header: React.FC = () => (
  <header style={{ position: 'absolute', left: 0, top: 0, width: APP_W, height: 70, background: '#fff', boxShadow: '0 12px 24px rgba(18,38,63,0.03)', zIndex: 3 }}>
    {/* .navbar-header: max-width 85%, centred */}
    <div style={{ position: 'absolute', left: 108, top: 0, width: 1224, height: 70 }}>
      {/* .navbar-brand-box: 250px, padding 0 24px, logo img height 64 */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: 250, height: 70, padding: '0 24px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Img src={staticFile('myarchery/myachery.png')} style={{ height: 64, width: 'auto' }} />
      </div>
      {/* ProfileMenu (lg+): avatar + name, Logout */}
      <div style={{ position: 'absolute', right: 12, top: 0, height: 70, display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Img src={staticFile('myarchery/avatar-man.png')} style={{ width: 36, height: 36, borderRadius: '50%', background: '#f6f6f6', padding: 3, boxSizing: 'border-box', objectFit: 'cover' }} />
          <span style={{ marginLeft: 8, marginRight: 4, color: '#000', fontSize: 13 }}>Rizky Hidayat</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', padding: '6px 12px', color: DARK, fontSize: 13, lineHeight: '19.5px' }}>
          <Icon svg={ICON.power} size={16} color={DANGER} fill="currentColor" stroke="none" viewBox="0 0 1024 1024" style={{ marginRight: 4 }} />
          Logout
        </div>
      </div>
    </div>
  </header>
);

const SubNav: React.FC = () => {
  const items: { label: string; icon: string }[] = [
    { label: 'Dashboard', icon: ICON.home },
    { label: 'Skoring Kualifikasi', icon: ICON.budrest },
    { label: 'Skoring Eliminasi', icon: ICON.budrest },
    { label: 'Dokumen', icon: ICON.file },
  ];
  return (
    <div style={{ background: BLUE, color: '#fff' }}>
      <div style={{ width: 1224, margin: '0 auto', padding: '0 12px', boxSizing: 'border-box' }}>
        <ul style={{ display: 'flex', gap: 48, listStyle: 'none', margin: '0 0 16px', padding: '10px 0' }}>
          {items.map((it, i) => (
            <li key={it.label}>
              <div style={{ display: 'block', padding: '8px 12px', borderRadius: 8, color: '#fff', background: i === 1 ? 'rgba(255,255,255,0.25)' : 'transparent' }}>
                <span style={{ display: 'inline-block' }}>
                  <Icon svg={it.icon} size={16} color="#fff" fill={i === 1 || i === 2 ? 'currentColor' : 'none'} stroke={i === 1 || i === 2 ? 'none' : '#fff'} />
                </span>
                <span style={{ marginLeft: 8 }}>{it.label}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const KnobRow: React.FC<{ label: string; options: string[]; active: string; marginTop?: number }> = ({ label, options, active, marginTop = 0 }) => (
  <div style={{ display: 'flex', alignItems: 'center', minHeight: 32, marginTop }}>
    <div style={{ flexShrink: 0, minWidth: 100, color: INK, fontWeight: 600 }}>{label}:</div>
    <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: 6, flexGrow: 1 }}>
      {options.map((o) => {
        const on = o === active;
        return (
          <li key={o}>
            <div
              style={{
                padding: '4px 8px',
                border: `1px solid ${on ? BLUE : BLUE_400}`,
                borderRadius: 8,
                background: on ? PRI_50 : 'transparent',
                boxShadow: on ? `0 0 0 1px ${BLUE}` : 'none',
                color: on ? BLUE : BLUE_400,
                fontWeight: 600,
                lineHeight: '19.5px',
              }}
            >
              {o}
            </div>
          </li>
        );
      })}
    </ul>
  </div>
);

/** Toolbar: category tabs (ToolbarHeader) + knobs (left) and actions (right) */
const Toolbar: React.FC = () => (
  <div>
    <div style={{ background: '#fff', marginBottom: 4 }}>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex' }}>
        {TABS.map((tab) => (
          <li key={tab} style={{ flexGrow: 1 }}>
            <div style={{ position: 'relative', width: '100%', padding: 12, background: '#fff', color: BLUE, fontWeight: 500, textAlign: 'center', boxSizing: 'border-box' }}>
              {tab}
              {tab === TABS[0] && <div style={{ position: 'absolute', left: 0, bottom: 0, width: '100%', height: 5, background: YELLOW }} />}
            </div>
          </li>
        ))}
      </ul>
    </div>
    <div style={{ background: '#fff', display: 'flex' }}>
      <div style={{ flexGrow: 1, padding: 24 }}>
        <KnobRow label="Kelas" options={['Dewasa', 'Remaja']} active="Dewasa" />
        <KnobRow label="Jenis Regu" options={['Individu Putra', 'Individu Putri']} active="Individu Putra" marginTop={10} />
      </div>
      <div style={{ flexShrink: 0, marginTop: 'auto', padding: 24 }}>
        <div>
          {/* HorizontalSpaced: Babak Eliminasi, Cari peserta, Lihat Bagan */}
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ flexGrow: 1, minWidth: 120, position: 'relative' }}>
              <label style={{ display: 'inline-block', marginBottom: 8, color: BODY }}>Babak Eliminasi</label>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 38, boxSizing: 'border-box', border: '1px solid #cccccc', borderRadius: 4, background: '#fff' }}>
                <div style={{ padding: '2px 8px', color: '#808080' }}>Pilih jumlah</div>
                <div style={{ display: 'flex', alignItems: 'center', alignSelf: 'stretch' }}>
                  <div style={{ width: 1, alignSelf: 'stretch', margin: '8px 0', background: '#cccccc' }} />
                  <div style={{ padding: 8, display: 'flex' }}>
                    <Icon svg={ICON.select} size={20} color="#cccccc" viewBox="0 0 20 20" fill="#cccccc" stroke="none" />
                  </div>
                </div>
              </div>
            </div>
            <div style={{ flexGrow: 1, alignSelf: 'flex-end', position: 'relative' }}>
              <div style={{ height: 36, boxSizing: 'border-box', padding: '8px 12px', border: '1px solid #ced4da', borderRadius: 4, background: '#fff', color: PLACE, fontSize: 12, lineHeight: '18px', opacity: 1 }}>
                <span style={{ opacity: 0.6 }}>Cari peserta</span>
              </div>
              <div style={{ position: 'absolute', right: 0, top: 4, bottom: 4, margin: 0, padding: '0 8px', borderRadius: 6, background: PRI_50, color: BLUE, display: 'flex', alignItems: 'center' }}>
                <Icon svg={ICON.search} size={16} color={BLUE} />
              </div>
            </div>
            <div style={{ flexGrow: 1, alignSelf: 'flex-end' }}>
              <div style={{ display: 'inline-block', minWidth: 0, padding: '7.52px 12px', border: `1px solid ${BLUE}`, borderRadius: 8, color: BLUE, lineHeight: '1.5', textAlign: 'center', verticalAlign: 'middle' }}>
                <Icon svg={ICON.branch} size={20} color={BLUE} strokeWidth={1.5} />
              </div>
            </div>
          </div>
          {/* second row: Unduh Dokumen (block) and Lanjut ke Eliminasi */}
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <div style={{ flexGrow: 1 }}>
              <div style={{ display: 'block', width: '100%', boxSizing: 'border-box', padding: '7.52px 12px', border: `1px solid ${BLUE}`, borderRadius: 8, color: BLUE, lineHeight: '1.5', textAlign: 'center', verticalAlign: 'middle' }}>
                <span style={{ display: 'inline-flex', verticalAlign: 'middle' }}>
                  <Icon svg={ICON.download} size={16} color={BLUE} />
                </span>{' '}
                <span>Unduh Dokumen</span>
              </div>
            </div>
            <div style={{ flexGrow: 1, minWidth: 104, boxSizing: 'border-box', padding: '7.52px 12px', background: BLUE, border: `1px solid ${BLUE}`, borderRadius: 8, color: '#fff', lineHeight: '1.5', textAlign: 'center' }}>
              Lanjut ke Eliminasi
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

/** Presence checkbox (rc-checkbox, blue when checked, grey when the editor locks the row) */
const Presence: React.FC<{ disabled: boolean }> = ({ disabled }) => (
  <span style={{ position: 'relative', display: 'inline-block', width: 16, height: 16, verticalAlign: 'middle' }}>
    <span
      style={{
        position: 'absolute',
        inset: 0,
        boxSizing: 'border-box',
        border: `1px solid ${disabled ? '#d9d9d9' : BLUE}`,
        borderRadius: 2,
        background: disabled ? '#f3f3f3' : BLUE,
      }}
    >
      <span
        style={{
          position: 'absolute',
          left: '25%',
          top: '50%',
          width: 5.71428571,
          height: 9.14285714,
          border: `2px solid ${disabled ? '#cccccc' : '#fff'}`,
          borderTop: 0,
          borderLeft: 0,
          transform: 'rotate(45deg) scale(1) translate(-50%, -50%)',
        }}
      />
    </span>
  </span>
);

const ScoreTable: React.FC<{ f: number; open: boolean }> = ({ f, open }) => {
  const done = f >= SAVE_AT;
  const e = t(f, MOVE, MOVE_END, 0, 1, EASE_IN_OUT);
  const th: React.CSSProperties = { padding: 12, color: INK, fontWeight: 600, textAlign: 'center', verticalAlign: 'top', borderBottom: `1px solid ${BORDER}` };
  const td: React.CSSProperties = { padding: 2, borderBottom: `1px solid ${BORDER}`, verticalAlign: 'middle', textAlign: 'center' };
  const name: React.CSSProperties = { textAlign: 'left' };

  return (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start' }}>
      <div style={{ flexGrow: 1, minWidth: 0 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16, color: BODY, verticalAlign: 'top' }}>
          <thead style={{ background: PRI_50, verticalAlign: 'bottom' }}>
            <tr>
              <th style={th}>
                <Icon svg={ICON.budrest} size={24} color={RED} fill="currentColor" stroke="none" />
              </th>
              <th style={th}>
                <Icon svg={ICON.medal} size={24} viewBox="0 0 28 28" stroke="none" />
              </th>
              <th style={{ ...th, ...name }}>Nama Peserta</th>
              <th style={{ ...th, ...name }}>Klub</th>
              {!open && (
                <>
                  <th style={th}>Sesi 1</th>
                  <th style={th}>Sesi 2</th>
                  <th style={th}>Jumlah Panah</th>
                </>
              )}
              <th style={th}>Total</th>
              {!open && (
                <>
                  <th style={th}>X+10</th>
                  <th style={th}>X</th>
                </>
              )}
              <th style={th} />
            </tr>
          </thead>
          <tbody style={{ borderTop: `2px solid ${BODY}` }}>
            {(e < 0.5 ? ARCHERS : AFTER_ORDER.map((n) => ARCHERS.find((x) => x.name === n)!)).map((a) => {
              const i = ARCHERS.indexOf(a);
              const after = a.after ?? a.before;
              const st = done ? after : a.before;
              const active = open && i === RAKA;
              // Re-sort after the save: rows that change place dip out, the list swaps to the new
              // order at the midpoint, and Raka's row lands with a brief tint that fades.
              const moves = AFTER_ORDER.indexOf(a.name) !== i;
              const dip = moves ? 1 - Math.sin(e * Math.PI) * 0.85 : 1;
              const pos = (e < 0.5 ? ARCHERS : AFTER_ORDER.map((n) => ARCHERS.find((x) => x.name === n)!)).indexOf(a);
              const rank = pos + 1;
              const landed = i === RAKA ? t(f, MOVE_END - 6, MOVE_END + 2) * (1 - t(f, MOVE_END + 40, MOVE_END + 60)) : 0;
              const rowFill = active ? GRAY_50 : landed > 0 ? `rgba(255,180,32,${0.18 * landed})` : '#fff';
              // Cells carry the row's fill (tr backgrounds don't paint as a layer).
              const tdr = { ...td, background: rowFill, opacity: dip };
              return (
                <tr key={a.name}>
                  <td style={tdr}>{a.bud}</td>
                  <td style={tdr}>{rank}</td>
                  <td style={{ ...tdr, ...name, maxWidth: 200, whiteSpace: 'nowrap' }}>{a.name}</td>
                  <td style={{ ...tdr, ...name, maxWidth: 300, whiteSpace: 'nowrap' }}>{a.club}</td>
                  {!open && (
                    <>
                      <td style={tdr}>{st.total}</td>
                      <td style={tdr} />
                      <td style={tdr}>{st.arrows}</td>
                    </>
                  )}
                  <td style={tdr}>{st.total}</td>
                  {!open && (
                    <>
                      <td style={tdr}>{st.x10}</td>
                      <td style={tdr}>{st.x}</td>
                    </>
                  )}
                  <td style={tdr}>
                    <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 16, whiteSpace: 'nowrap' }}>
                      <Presence disabled={open} />
                      <div style={{ padding: '6px 10px', color: BLUE, display: 'flex' }}>
                        <Icon svg={active ? ICON.chevronLeft : ICON.chevronRight} size={16} color={BLUE} />
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/** One shot cell: react-select with the source's overrides (min 52 / max 64, focus ring, placeholder "-") */
const ShotSelect: React.FC<{ value: string; focused: boolean }> = ({ value, focused }) => (
  <div style={{ minWidth: 52, maxWidth: 64, width: '100%', position: 'relative' }}>
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
        position: 'relative',
        background: '#fff',
        border: `1px solid ${focused ? FOCUS : '#cccccc'}`,
        borderRadius: 4,
        boxShadow: focused ? `0 0 0 1px ${FOCUS}` : 'none',
      }}
    >
      <div style={{ flex: 1, minWidth: 0, padding: '0 0 0 4px', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        {value ? (
          <span style={{ color: '#333', textTransform: 'uppercase' }}>{value}</span>
        ) : (
          <span style={{ color: PLACE, opacity: 0.6 }}>-</span>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', padding: '0 4px 0 0' }}>
        <Icon svg={ICON.select} size={20} color="#cccccc" viewBox="0 0 20 20" fill="#cccccc" stroke="none" />
      </div>
    </div>
  </div>
);

const Editor: React.FC<{ f: number }> = ({ f }) => {
  const fade = t(f, OPEN_AT, OPEN_AT + 10);
  const landed = SHOT_CLICK.map((c) => f >= c + 2);
  const nLanded = landed.filter(Boolean).length;
  // live footer and end total: each landed shot counts up over 8 frames
  const e6 = SHOTS.reduce((a, v, j) => a + val(v) * t(f, SHOT_CLICK[j] + 2, SHOT_CLICK[j] + 10), 0);
  const total = PRE_TOTAL + Math.round(e6);
  const xPlus = PRE_X10 + SHOTS.filter((v, j) => landed[j] && isTen(v)).length;
  const xCount = PRE_X + SHOTS.filter((v, j) => landed[j] && isX(v)).length;
  const endTotal = Math.round(e6);
  const focus = nLanded < SHOTS.length ? nLanded : -1; // the source moves focus to the next shot

  const cell: React.CSSProperties = { padding: '8px 4px', textAlign: 'center', verticalAlign: 'middle', borderBottom: `1px solid ${BORDER}` };
  const head: React.CSSProperties = { padding: 12, color: INK, fontWeight: 600, borderBottom: `1px solid ${BORDER}`, verticalAlign: 'top' };
  const stat = (label: string, value: number, big?: boolean) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, fontWeight: 600 }}>
      <span>{label}</span>
      <span style={{ fontSize: big ? 18 : undefined }}>{value}</span>
    </div>
  );

  return (
    <div style={{ flex: 'none', width: 496, boxSizing: 'border-box', padding: 8, background: GRAY_50, opacity: fade, transform: `translateX(${(1 - fade) * 12}px)` }}>
      {/* EditorHeader: session tabs, Akumulasi Skor, close */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', gap: 8 }}>
          {[
            { label: 'Sesi 1', on: true, off: false },
            { label: 'Sesi 2', on: false, off: false },
            { label: 'S-Off', on: false, off: true },
          ].map((tab) => (
            <li key={tab.label}>
              <div style={{ position: 'relative', padding: '4px 8px 0', fontSize: 14, fontWeight: 600, color: tab.off ? GRAY_200 : tab.on ? BLUE : GRAY_400 }}>
                {tab.label}
                {tab.on && <div style={{ position: 'absolute', top: 0, left: 8, width: '40%', height: 2, background: BLUE_200 }} />}
              </div>
            </li>
          ))}
        </ul>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span>Akumulasi Skor</span>
          <span style={{ color: BLUE, fontSize: 14, fontWeight: 600 }}>{PRE_TOTAL}</span>
          <div style={{ padding: '6px 10px', color: BLUE, display: 'flex' }}>
            <Icon svg={ICON.x} size={16} color={BLUE} />
          </div>
        </div>
      </div>

      {/* SessionBody: End x Shot grid */}
      <div style={{ marginTop: 8 }}>
        <div style={{ minWidth: 480, background: '#fff', borderRadius: 8 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', margin: 0, color: BODY, verticalAlign: 'top' }}>
            <thead>
              <tr>
                <th style={{ ...head, textAlign: 'center' }}>End</th>
                <th style={head} colSpan={SHOTS.length}>
                  Shot
                </th>
                <th style={{ ...head, textAlign: 'center' }}>Total</th>
              </tr>
            </thead>
            <tbody style={{ borderTop: `2px solid ${BODY}` }}>
              {[0, 1, 2, 3, 4, 5].map((r) => {
                const vals = r < PRE_ENDS.length ? PRE_ENDS[r] : SHOTS.map((v, j) => (landed[j] ? v : ''));
                const rowTotal = r < PRE_ENDS.length ? endSum(PRE_ENDS[r]) : endTotal;
                return (
                  <tr key={r}>
                    <td style={cell}>{r + 1}</td>
                    {vals.map((v, j) => (
                      <td key={j} style={cell}>
                        <ShotSelect value={v} focused={r === PRE_ENDS.length && focus === j} />
                      </td>
                    ))}
                    <td style={cell}>{rowTotal}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {/* SessionStatsFooter */}
        <div style={{ padding: 12, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 48 }}>
          {stat('X+10:', xPlus)}
          {stat('X:', xCount)}
          {stat('Total:', total, true)}
        </div>
      </div>
    </div>
  );
};

const Page: React.FC<{ f: number }> = ({ f }) => {
  const open = f >= OPEN_AT && f < SAVE_AT;
  const toastIn = t(f, SAVE_AT, SAVE_AT + 6);
  const toastOut = 1 - t(f, TOAST_OUT, TOAST_OUT + 10);
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: APP_W, minHeight: 900, display: 'flex', flexDirection: 'column', background: BASE, color: BODY, fontSize: 13, lineHeight: 1.5 }}>
      <Header />
      <main style={{ flex: 1, paddingTop: 70 }}>
        <SubNav />
        {/* Container (1320, px 12) + ContentLayoutWrapper margins 40 / 80 */}
        <div style={{ width: 1320, boxSizing: 'border-box', margin: '40px auto 80px', padding: '0 12px' }}>
          <Toolbar />
          <div style={{ background: '#fff', padding: '0 30px 30px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              <div style={{ flexGrow: 1, minWidth: 0 }}>
                <ScoreTable f={f} open={open} />
              </div>
              {open && <Editor f={f} />}
            </div>
          </div>
        </div>
      </main>
      <footer style={{ flex: 'none', height: 60, background: BLUE_50, color: BODY, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        2026 &copy; MyArchery. Designed &amp; Developed by Reka Cipta Digital
      </footer>
      {/* react-hot-toast, top-centre at 80 px; success style = --ma-primary-blue-50 */}
      {f >= SAVE_AT && f < TOAST_OUT + 10 && (
        <div style={{ position: 'absolute', left: 0, top: 80, width: APP_W, display: 'flex', justifyContent: 'center', pointerEvents: 'none', opacity: toastIn * toastOut, transform: `translateY(${(1 - toastIn) * -6}px)` }}>
          <div style={{ display: 'flex', alignItems: 'center', padding: '8px 10px', borderRadius: 8, background: PRI_50, color: '#363636', fontSize: 13, lineHeight: 1.3, boxShadow: '0 3px 10px rgba(0,0,0,0.1), 0 3px 3px rgba(0,0,0,0.05)' }}>
            <span style={{ width: 20, height: 20, borderRadius: '50%', background: '#61d345', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2.5 6.2L4.9 8.5L9.5 3.8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span style={{ margin: '4px 10px' }}>Berhasil simpan skor</span>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------- cursor path (canvas px) ---------- */
const CLICKS = [OPEN_CLICK, ...SHOT_CLICK, CLOSE_CLICK];
const CURSOR_KEYS: [number, number, number][] = (() => {
  const keys: [number, number, number][] = [
    [0, 700, 470],
    [24, 820, 540],
    [OPEN_CLICK, CHEV.x, CHEV.y],
    [OPEN_CLICK + 18, CHEV.x, CHEV.y],
  ];
  let prev = { x: CHEV.x, y: CHEV.y };
  SHOT_CLICK.forEach((c, j) => {
    const target = { x: SHOT_X[j], y: SHOT_Y };
    keys.push([c - 14, prev.x, prev.y], [c, target.x, target.y]);
    prev = target;
  });
  keys.push([CLOSE_CLICK - 14, prev.x, prev.y], [CLOSE_CLICK, CLOSE.x, CLOSE.y], [CLOSE_CLICK + 20, REST.x, REST.y]);
  return keys.map(([f, x, y]): [number, number, number] => [f, x * K, y * K]);
})();

const MyArchery: React.FC = () => {
  const f = useCurrentFrame();
  // Loop: frame 0 and the last frame are both the base colour (lib/motion loopOut rule);
  // the page fades in over the first 6 frames (0.2 s) and fades to base over the last 12.
  const veil = Math.max(1 - t(f, 0, 6), t(f, TOTAL - 12, TOTAL - 1, 0, 1, EASE_IN_OUT));
  // Row of Raka Pratama after the move (rank 3): the Circle hugs it
  const ROW3_TOP = ROW_TOP(2);
  return (
    <div style={{ position: 'absolute', inset: 0, background: BASE, overflow: 'hidden' }}>
      <AppFrame width={APP_W} background={BASE} fontFamily={INTER} color={BODY}>
        <Page f={f} />
      </AppFrame>
      <Cursor keys={CURSOR_KEYS} clicks={CLICKS} />
      {/* loop around the updated Total cell (x 978-1086 app) on Raka's new row */}
      <Circle x={978 * K} y={ROW3_TOP * K} w={108 * K} h={ROW_H * K} start={CIRCLE_AT} color={PENCIL} width={3} />
      <Note x={900 * K} y={748 * K} text={'scored at the desk,\nranked live'} start={NOTE_AT} color={PENCIL} maxWidth={440} />
      <div style={{ position: 'absolute', inset: 0, background: BASE, opacity: veil, pointerEvents: 'none', zIndex: 60 }} />
    </div>
  );
};

export default MyArchery;

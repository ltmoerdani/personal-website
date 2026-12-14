import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { loadFont as loadGeist } from '@remotion/google-fonts/Geist';
import { AppFrame } from '../lib/AppFrame';
import { INTER, MONO } from '../lib/fonts';
import { t, s, rp, loopOut, path } from '../lib/motion';
import { Cursor } from '../lib/Cursor';
import { Circle, Note, Underline, PENCIL } from '../lib/redline';
import { Icon } from '../lib/Icon';

/**
 * PRO Archery admin (RCD/proarchery/Inventory/frontend), light theme, 1440x900.
 * Every value below comes from the app's own source: Tailwind classes resolved
 * through the project config, CSS tokens from app/globals.css, lucide 0.358.0
 * paths, the app's logo; product photos are the catalogue's own shots.
 * Fonts: the app loads Inter, Geist and JetBrains Mono from public/fonts via
 * next/font/local. @remotion/google-fonts/Geist is installed here for the
 * breadcrumb's display face; Inter and JetBrains Mono come from src/lib/fonts
 * (same families). Geist is only used at 14px semibold in the crumb.
 */

export const SECONDS = 13;
const TOTAL = s(SECONDS);

/* ---------- Story timing (global frames, 30 fps) ----------
 * Inventory: the cursor is already moving at frame 0, glides down the table
 * (rows take the real hover tint), stops on the Active row's CloudUpload
 * ("Set Publish"), the real "Publish to E-commerce" dialog opens, the cursor
 * confirms, the dialog closes, the badge turns Active -> Publish after the
 * refetch and the real toast "Product Published" drops in. Then the cursor
 * goes to the header's "Open POS" (a Link to /dashboard/point-of-sale) and
 * clicks it: that click is what takes the scene to the POS. */
const UPLOAD_CLICK = 62; // CloudUpload on the PSE row
const DIALOG_IN = 66; // dialog opens (fade + zoom-in-95, ~200 ms)
const CONFIRM_CLICK = 102; // "Publish to E-commerce"
const DIALOG_OUT = 108; // closes after the request
const PUBLISHED = 114; // refetch: badge + actions switch to Publish
const POS_CLICK = 156; // header "Open POS"
const CUT = 160; // inventory slides out, POS slides in
const CUT_END = CUT + 5;
// POS beat: two products clicked into the cart, quantity on the second upped once.
const ADD_AT = [192, 212];
const PLUS_AT = 230;
const TOTAL_UP = 256; // GRAND TOTAL finishes counting up, then holds to the return

/* Cursor, canvas px (app px x 1.111). One pointer for the whole clip. */
const CURSOR_KEYS: [number, number, number][] = [
  [0, 940, 500], // over row 3's product name: already in motion at frame 0
  [18, 1010, 590],
  [40, 1180, 690], // down to the PSE row
  [56, 1401, 686], // onto CloudUpload ("Set Publish")
  [72, 1401, 686],
  [94, 940, 628], // to the dialog's "Publish to E-commerce"
  [112, 940, 628],
  [146, 1521, 38], // up to the header's "Open POS"
  [CUT + 4, 1521, 38],
  [186, 470, 640], // first product card
  [194, 470, 640],
  [206, 470, 762], // second product card
  [214, 470, 762],
  [226, 1382, 308], // qty plus on the second cart line (Recurve Bow Elite)
  [236, 1382, 308],
  [250, 1260, 900],
];
const CLICKS = [UPLOAD_CLICK, CONFIRM_CLICK, POS_CLICK, ...ADD_AT, PLUS_AT];
const APPK = 1440 / 1600; // canvas px -> app px

/** Button press: down over 3 frames, up over 5 (CSS :active). */
const pressAt = (f: number, at: number) => t(f, at, at + 3) - t(f, at + 3, at + 8);

/* ---------- Icons: verbatim lucide-react 0.358.0 inner markup ---------- */
const I = {
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  shopping_cart:
    '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  sliders_horizontal:
    '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
  tags: '<path d="m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19"/><path d="M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="6.5" cy="9.5" r=".5" fill="currentColor"/>',
  boxes:
    '<path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"/><path d="m7 16.5-4.74-2.85"/><path d="m7 16.5 5-3"/><path d="M7 16.5v5.17"/><path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"/><path d="m17 16.5-5-3"/><path d="m17 16.5 4.74-2.85"/><path d="M17 16.5v5.17"/><path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"/><path d="M12 8 7.26 5.15"/><path d="m12 8 4.74-2.85"/><path d="M12 13.5V8"/>',
  monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
  receipt:
    '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  globe:
    '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  shield:
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  settings:
    '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  store:
    '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/>',
  menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
  square_pen: '<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z"/>',
  share_2:
    '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  external_link: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  arrow_down_to_line: '<path d="M12 17V3"/><path d="m6 11 6 6 6-6"/><path d="M19 21H5"/>',
  cloud_upload: '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M12 12v9"/><path d="m16 16-4-4-4 4"/>',
  sparkles:
    '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
  trash_2:
    '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
  barcode: '<path d="M3 5v14"/><path d="M8 5v14"/><path d="M12 5v14"/><path d="M17 5v14"/><path d="M21 5v14"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  chevrons_up_down: '<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
  chevron_down: '<path d="m6 9 6 6 6-6"/>',
  chevrons_left: '<path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/>',
  chevron_left: '<path d="m15 18-6-6 6-6"/>',
  chevron_right: '<path d="m9 18 6-6-6-6"/>',
  chevrons_right: '<path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/>',
  chevron_first: '<path d="m17 18-6-6 6-6"/><path d="M7 6v12"/>',
  chevron_last: '<path d="m7 18 6-6-6-6"/><path d="M17 6v12"/>',
  minus: '<path d="M5 12h14"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  pause: '<rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/>',
  wallet: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  clipboard_list:
    '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
  layers:
    '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  list_tree: '<path d="M21 12h-8"/><path d="M21 6H8"/><path d="M21 18h-8"/><path d="M3 6v4c0 1.1.9 2 2 2h3"/><path d="M3 10v6c0 1.1.9 2 2 2h3"/>',
  folder_tree:
    '<path d="M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"/><path d="M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"/><path d="M3 5a2 2 0 0 0 2 2h3"/><path d="M3 3v13a2 2 0 0 0 2 2h3"/>',
  book_open: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  package:
    '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  bar_chart_3: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  building_2:
    '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
  package_open:
    '<path d="M12 22v-9"/><path d="M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z"/><path d="M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13"/><path d="M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z"/>',
  percent: '<line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  ticket_percent:
    '<path d="M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 1 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M9 9h.01"/><path d="m15 9-6 6"/><path d="M15 15h.01"/>',
  trophy:
    '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  file_text:
    '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  phone:
    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  life_buoy:
    '<circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/><circle cx="12" cy="12" r="4"/>',
  layout_grid:
    '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  list: '<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>',
  dollar_sign: '<line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
} as const;
type IconName = keyof typeof I;

/* ---------- Tokens (app/globals.css :root, light) ---------- */
const BG = '#FFFFFF';
const CARD = '#FFFFFF';
const FG = '#000000'; // hsl(0 0% 0%)
const MUTED = '#737373'; // muted-foreground 0 0% 45%
const MID = '#4D4D4D'; // input text in the capture (0 0% 30%)
const LINE = '#E6E6E6'; // border 0 0% 90%
const SEC = '#F2F2F2'; // secondary 0 0% 95%
const RED = '#FF000D'; // primary 3 100% 50%
const RED_CTA = '#E50B00'; // primary-cta 3 100% 45%
const MUTED_BG = '#F5F5F5'; // bg-muted (0 0% 96%)
const GREEN_TXT = '#22C55E'; // text-green-500
const GREEN_INK = '#16A34A'; // text-green-600 (Scanner Ready)
const GREEN_CARD = 'rgba(34,197,94,0.05)';
const GREEN_EDGE = 'rgba(34,197,94,0.3)';
const AMBER_TXT = '#F59E0B'; // text-amber-500
const AMBER_INK = '#D97706'; // text-amber-600
const AMBER_CARD = 'rgba(245,158,11,0.05)';
const AMBER_EDGE = 'rgba(245,158,11,0.3)';
const BADGE: Record<string, { fg: string; bg: string; bd: string }> = {
  // inventory-v2-status-badge.tsx inline styles, verbatim
  Publish: { fg: 'hsl(142 76% 45%)', bg: 'hsl(142 76% 36% / 0.15)', bd: 'hsl(142 76% 36% / 0.3)' },
  Draft: { fg: 'hsl(48 96% 60%)', bg: 'hsl(48 96% 53% / 0.12)', bd: 'hsl(48 96% 53% / 0.25)' },
  Active: { fg: 'hsl(0 84% 55%)', bg: 'hsl(0 84% 60% / 0.12)', bd: 'hsl(0 84% 60% / 0.25)' },
};

/* ---------- Fonts: the app's local fonts, closest available faces here ---------- */
// Geist Variable (display, crumb only) is not in @remotion/google-fonts; Inter
// semibold is the closest installed face. Inter and JetBrains Mono are the
// app's exact families (src/lib/fonts).
const DISPLAY = INTER;

/* ---------- Icon helper (lucide geometry at lucide-react's default stroke) ---------- */
const Ic: React.FC<{ n: IconName; size?: number; color?: string; sw?: number; style?: React.CSSProperties }> = ({ n, size = 16, color = 'currentColor', sw = 2, style }) => (
  <Icon svg={I[n]} size={size} color={color} strokeWidth={sw} style={style} />
);

/* ---------- Product photo: the catalogue's own shots (landing-page public/assets/products),
   the same files the storefront exhibit (A.2) uses, so both show the same stock. ---------- */
const CROP = 800 / 520;
const Photo: React.FC<{ w: number; h: number; radius: number; img: string }> = ({ w, h, radius, img }) => (
  <div style={{ width: w, height: h, borderRadius: radius, overflow: 'hidden', flexShrink: 0, border: `1px solid ${LINE}`, background: '#fff' }}>
    {/* The shots are 800x800 catalogue cards (logo band, title, product, footer); a thumbnail
        this small shows only the product: crop to the square around it (y 210-730 of 800). */}
    <Img src={staticFile(`pro-archery-shop/products/${img}`)} style={{ width: w * CROP, height: h * CROP, marginLeft: -(w * CROP - w) / 2, marginTop: -h * CROP * (210 / 800), display: 'block' }} />
  </div>
);

/* ---------- Shell: dashboard-nav.tsx (static nav) + dashboard-header.tsx ---------- */
type Child = { label: string; icon: IconName };
type Nav = { label: string; icon: IconName; children?: Child[] };

const NAV: Nav[] = [
  { label: 'Dashboard', icon: 'target' },
  {
    label: 'Products',
    icon: 'shopping_cart',
    children: [
      { label: 'Inventory', icon: 'boxes' },
      { label: 'Price Management', icon: 'dollar_sign' },
      { label: 'Product Stock', icon: 'package' },
      { label: 'Stock Transactions', icon: 'history' },
      { label: 'Transaction History', icon: 'bar_chart_3' },
      { label: 'Locations', icon: 'building_2' },
      { label: 'Bundling', icon: 'package_open' },
      { label: 'Custom Requests', icon: 'clipboard_list' },
    ],
  },
  { label: 'Product Attributes', icon: 'sliders_horizontal' },
  { label: 'Price Categories', icon: 'tags' },
  { label: 'Users', icon: 'users' },
  { label: 'Customers', icon: 'user' },
  { label: 'Sales Order', icon: 'receipt', children: [{ label: 'Point of Sale', icon: 'monitor' }, { label: 'Order List', icon: 'clipboard_list' }] },
  { label: 'Marketing', icon: 'megaphone' },
  { label: 'Landing Page', icon: 'globe' },
  { label: 'Administration', icon: 'shield' },
  { label: 'Settings', icon: 'settings' },
  { label: 'Warranty Claims', icon: 'shield' },
];

const Sidebar: React.FC<{ active: string; open: string }> = ({ active, open }) => (
  <aside style={{ position: 'absolute', left: 0, top: 0, width: 256, height: 900, background: CARD, borderRight: `1px solid ${LINE}`, fontFamily: INTER, color: MUTED, display: 'flex', flexDirection: 'column' }}>
    {/* h-16 px-4: logo 140x30 (measured 27.5 tall at x 26–175), menu button (Menu h-5) */}
    <div style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', flexShrink: 0 }}>
      <Img src={staticFile('pro-archery/logo-pro-light.svg')} style={{ width: 149, height: 30, marginLeft: 10 }} />
      <div style={{ width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#111' }}>
        <Ic n="menu" size={20} color="#111" />
      </div>
    </div>
    {/* nav: flex-1 space-y-1 px-3 py-4, items text-sm px-3 py-2 rounded-lg */}
    <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
      {NAV.map((item) => {
        const groupOn = item.children?.some((c) => c.label === active) ?? false;
        const isOpen = item.label === open;
        return (
          <React.Fragment key={item.label}>
            <div style={{ height: 36, display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8, borderRadius: 8, fontSize: 14, background: groupOn ? SEC : 'transparent', color: groupOn ? MUTED : MUTED, flexShrink: 0 }}>
              <Ic n={item.icon} size={20} />
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.children && <Ic n="chevron_down" size={16} style={{ transform: isOpen ? 'rotate(180deg)' : 'none' }} />}
            </div>
            {item.children && isOpen &&
              item.children.map((c) => {
                const on = c.label === active;
                return (
                  <div key={c.label} style={{ height: 36, display: 'flex', alignItems: 'center', padding: '0 12px', marginLeft: 16, gap: 8, borderRadius: 8, fontSize: 14, background: on ? SEC : 'transparent', color: on ? RED : MUTED, flexShrink: 0 }}>
                    <Ic n={c.icon} size={16} />
                    <span>{c.label}</span>
                  </div>
                );
              })}
          </React.Fragment>
        );
      })}
    </nav>
    {/* SidebarFooter: "Static Menu" switch + divider + profile */}
    <div style={{ borderTop: `1px solid ${LINE}`, flexShrink: 0 }}>
      <div style={{ height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', fontSize: 12, color: MUTED }}>
        <span>Static Menu</span>
        <div style={{ width: 34, height: 20, borderRadius: 999, background: RED, position: 'relative' }}>
          <div style={{ position: 'absolute', right: 1.5, top: 1.5, width: 17, height: 17, borderRadius: '50%', background: '#FFFFFF' }} />
        </div>
      </div>
      <div style={{ height: 1, background: LINE, margin: '0 16px' }} />
      <div style={{ height: 56, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px' }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#331816', color: '#F2F2F2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, flexShrink: 0 }}>N</div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: FG, whiteSpace: 'nowrap' }}>Demo Admin</div>
          <div style={{ fontSize: 12, color: MUTED, whiteSpace: 'nowrap' }}>demo@example.test</div>
        </div>
      </div>
      <div style={{ height: 12 }} />
    </div>
  </aside>
);

/** dashboard-header.tsx: hidden lg:flex h-16 px-6, crumb left (Home › current), theme toggle + red "Open POS" h-9 right. */
const TopBar: React.FC<{ crumb: string; posHover?: number; posPress?: number }> = ({ crumb, posHover = 0, posPress = 0 }) => (
  <header style={{ position: 'absolute', left: 256, top: 0, width: 1184, height: 64, boxSizing: 'border-box', background: CARD, borderBottom: `1px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', fontFamily: INTER }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: MUTED }}>
      <span>Home</span>
      <span style={{ color: MUTED }}>›</span>
      <span style={{ fontFamily: DISPLAY, fontWeight: 600, color: FG, textTransform: 'capitalize', letterSpacing: '-0.01em' }}>{crumb}</span>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <Ic n="sun" size={16} color={FG} />
      {/* hover:bg-primary-cta/90 */}
      <div style={{ height: 36, boxSizing: 'border-box', borderRadius: 8, background: RED_CTA, opacity: 1 - 0.1 * posHover, transform: `scale(${1 - 0.03 * posPress})`, color: '#FFFFFF', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 6, fontSize: 14, fontWeight: 500 }}>
        <Ic n="shopping_cart" size={12} color="#FFFFFF" />
        Open POS
      </div>
    </div>
  </header>
);

/* ================= BEAT 1: Inventory Management (app/dashboard/inventory-v2) ================= */

// The capture's 5 rows (the mock returned five), statuses exactly as captured.
// Catalogue items that have their own photo in the repo; SKUs and statuses are sample data.
// Row 5 (Easton X10, Active) is the one published here and bought in the storefront exhibit.
const ROWS = [
  { sku: ['FVC-ONX-', 'R25'], vendor: ['FIVICS-', 'ONIX-25'], name: 'Fivics Onix Riser', variants: '3 variants', unit: 'PC', status: 'Publish', img: 'fivics-riser-onix.png' },
  { sku: ['SBY-RCP-', 'G2-9'], vendor: ['SHIBUYA-', 'RCPG2'], name: 'Shibuya RC Pro G2 Recurve Sight 9"', variants: '2 variants', unit: 'PC', status: 'Publish', img: 'shibuya-rc-pro-g2-recurve-sight.png' },
  { sku: ['BTR-ONK-', '451X'], vendor: ['BEITER-', 'ON451X'], name: 'Beiter Out Nock 4.5/1X', variants: '', unit: 'PACK', status: 'Draft', img: 'beiter-out-nock-4-5.png' },
  { sku: ['TRU-BLD-', 'PFX'], vendor: ['-'], name: 'T.R.U. Ball Blade Pro Flex', variants: '', unit: 'PC', status: 'Draft', img: 'tru-ball-blade-pro-flex.png' },
  { sku: ['ESN-X10-', '32'], vendor: ['EASTON-', 'X10-32'], name: 'Easton X10 Carbon Arrow 3.2mm', variants: '', unit: 'SET', status: 'Active', img: 'easton-x10-3-2mm.png' },
];

// inventory-v2-row.tsx render order per status.
const ROW_ACTION = (status: string): IconName[] => {
  if (status === 'Publish') return ['barcode', 'share_2', 'eye', 'external_link', 'arrow_down_to_line', 'square_pen', 'trash_2'];
  if (status === 'Active') return ['barcode', 'share_2', 'eye', 'external_link', 'cloud_upload', 'square_pen', 'trash_2'];
  return ['barcode', 'share_2', 'eye', 'sparkles', 'square_pen', 'trash_2'];
};
const PUB_ROW = 4; // PSE Evolve X 33: Active -> Publish
const ROW_TOP = 290.5; // app px: first row's top edge
const ROW_H = 73;

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const b = BADGE[status];
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: 22, padding: '0 12px', borderRadius: 999, fontSize: 13, fontWeight: status === 'Draft' ? 600 : 500, lineHeight: '20px', color: b.fg, background: b.bg, border: `1px solid ${b.bd}`, whiteSpace: 'nowrap' }}>
      {status}
    </span>
  );
};

const Inventory: React.FC<{ fi: number }> = ({ fi }) => {
  // Where the pointer is, in app px: drives the row hover tint and the button hover.
  const cur = path(fi, CURSOR_KEYS);
  const ax = cur.x * APPK + 3; // the arrow's tip sits ~3 px into the svg
  const ay = cur.y * APPK + 3;
  const dialogUp = fi >= DIALOG_IN - 2 && fi < DIALOG_OUT + 8;
  const hoverRow = !dialogUp && ax > 280 && ax < 1418 ? Math.floor((ay - ROW_TOP) / ROW_H) : -1;
  const published = fi >= PUBLISHED;
  const posHover = t(fi, 140, 146) * (fi < CUT ? 1 : 0);
  return (
    <div style={{ position: 'absolute', inset: 0, background: BG, fontFamily: INTER, color: FG }}>
      <Sidebar active="Inventory" open="Products" />
      <TopBar crumb="Inventory V2" posHover={posHover} posPress={pressAt(fi, POS_CLICK)} />

      {/* container mx-auto p-6 lg:p-8: content x 280–1418 (capture), y 88 start */}
      <div style={{ position: 'absolute', left: 280, top: 88, width: 1138 }}>
        {/* SectionHead: h1 text-2xl semibold (24/32) glyphs at y94.5; p mt-1 text-sm; button y122.5 h40 */}
        <div style={{ position: 'relative', paddingBottom: 0 }}>
          <div style={{ position: 'absolute', right: 0, top: 34.5, height: 40, boxSizing: 'border-box', borderRadius: 8, background: RED_CTA, color: '#FFFFFF', display: 'flex', alignItems: 'center', padding: '0 16px', gap: 8, fontSize: 14, fontWeight: 500 }}>
            <Ic n="plus" size={16} color="#FFFFFF" />
            Add New Product
          </div>
          <div style={{ fontSize: 24, fontWeight: 600, lineHeight: '32px', letterSpacing: '-0.015em' }}>Inventory Management</div>
          <div style={{ marginTop: 4, fontSize: 14, lineHeight: '20px', color: MUTED }}>Manage your archery equipment inventory</div>
        </div>

        {/* Card: y 168.5–773.5; p-4 border-b filter bar (h 72), table, p-4 border-t pagination */}
        <div style={{ marginTop: 24.5, boxSizing: 'border-box', border: `1px solid ${LINE}`, borderRadius: 8, background: CARD, overflow: 'hidden' }}>
          {/* filter bar: p-4, search flex-1, filters grid 600 (1fr/1.15fr/0.85fr, gap 8) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 16, borderBottom: `1px solid ${LINE}`, height: 72, boxSizing: 'border-box' }}>
            <div style={{ flex: 1, height: 40, boxSizing: 'border-box', border: `1px solid ${LINE}`, borderRadius: 6, display: 'flex', alignItems: 'center', padding: '0 14px 0 16px', gap: 10, color: MUTED, fontSize: 14 }}>
              <Ic n="search" size={16} color={MUTED} />
              <span>Search by SKU, product name or variant...</span>
            </div>
            <div style={{ width: 600, display: 'grid', gridTemplateColumns: '1fr 1.15fr 0.85fr', gap: 8 }}>
              {['Search brands...', 'Search product types...'].map((ph) => (
                <div key={ph} style={{ height: 40, boxSizing: 'border-box', border: `1px solid ${LINE}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', color: MUTED, fontSize: 14, gap: 4 }}>
                  <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{ph}</span>
                  <Ic n="chevron_down" size={16} color={MUTED} style={{ opacity: 0.5 }} />
                </div>
              ))}
              <div style={{ height: 40, boxSizing: 'border-box', border: `1px solid ${LINE}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', color: FG, fontSize: 14, gap: 4 }}>
                <span>All Status</span>
                <Ic n="chevron_down" size={16} color={MUTED} style={{ opacity: 0.5 }} />
              </div>
            </div>
          </div>

          {/* table header: text-xs uppercase tracking-wider font-medium, px-4 py-3, height 50 */}
          <div style={{ display: 'flex', alignItems: 'center', height: 50, boxSizing: 'border-box', borderBottom: `1px solid ${LINE}`, color: MUTED, fontSize: 12, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <div style={{ width: 95.5, flexShrink: 0, paddingLeft: 16 }}>PHOTO</div>
            <div style={{ width: 128, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 4 }}>SKU <Ic n="chevrons_up_down" size={16} color={MUTED} style={{ opacity: 0.4 }} /></div>
            <div style={{ width: 161.5, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 4 }}>SKU Vendor <Ic n="chevrons_up_down" size={16} color={MUTED} style={{ opacity: 0.4 }} /></div>
            <div style={{ width: 238.5, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 4 }}>PRODUCT NAME <Ic n="chevrons_up_down" size={16} color={MUTED} style={{ opacity: 0.4 }} /></div>
            <div style={{ width: 82, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 4 }}>UNIT <Ic n="chevrons_up_down" size={16} color={MUTED} style={{ opacity: 0.4 }} /></div>
            <div style={{ flex: 1, minWidth: 0 }}>STATUS</div>
            <div style={{ width: 358, flexShrink: 0, textAlign: 'center' }}>ACTIONS</div>
          </div>

          {/* rows: px-4 py-3, border-b, 73 high; photo 48; text starts x 305.5 (card x 279.5 + 16 = 295.5 + 10) */}
          {ROWS.map((r, i) => {
            // The PSE row (Active) turns Publish once the dialog is confirmed and the list refetches.
            const flip = i === PUB_ROW ? t(fi, PUBLISHED - 4, PUBLISHED + 6) : 0;
            const status = i === PUB_ROW && published ? 'Publish' : r.status;
            // hover:bg-secondary/50 (#F2F2F2 at 50% on white)
            const rowBg = hoverRow === i ? '#F8F8F8' : 'transparent';
            return (
              <div key={r.sku.join('')} style={{ display: 'flex', alignItems: 'flex-start', height: 73, boxSizing: 'border-box', borderBottom: `1px solid ${LINE}`, padding: '0 16px', background: rowBg, flexShrink: 0 }}>
                <div style={{ width: 79, flexShrink: 0, paddingTop: 12 }}>
                  <Photo w={48} h={48} radius={8} img={r.img} />
                </div>
                {/* SKU: mono 14/20, wraps on the hyphen break, copy icon h-8 w-8 */}
                <div style={{ width: 124, flexShrink: 0, paddingTop: 18, display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                  <div style={{ fontFamily: MONO, fontSize: 14, lineHeight: '20px', color: MID }}>
                    {r.sku.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                  <Ic n="copy" size={16} color={MUTED} sw={1.6} style={{ marginTop: 2 }} />
                </div>
                {/* SKU vendor: mono, copy + pencil */}
                <div style={{ width: 161.5, flexShrink: 0, paddingTop: 18, display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                  {r.vendor[0] === '-' ? (
                    <div style={{ width: 30, fontFamily: MONO, fontSize: 14, lineHeight: '20px', color: MUTED }}>-</div>
                  ) : (
                    <>
                      <div style={{ fontFamily: MONO, fontSize: 14, lineHeight: '20px', color: MID }}>
                        {r.vendor.map((line) => (
                          <div key={line}>{line}</div>
                        ))}
                      </div>
                      <Ic n="copy" size={16} color={MUTED} sw={1.6} style={{ marginTop: 2 }} />
                    </>
                  )}
                  <Ic n="square_pen" size={16} color={MUTED} sw={1.6} style={{ marginTop: 2 }} />
                </div>
                {/* Product name: text-sm font-medium (14/20), copy right after; variants text-xs mt-1 */}
                <div style={{ width: 238.5, flexShrink: 0, paddingTop: 18 }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                    <div style={{ fontSize: 14, fontWeight: 500, lineHeight: '20px', color: FG }}>{r.name}</div>
                    <Ic n="copy" size={16} color={MUTED} sw={1.6} style={{ marginTop: 2 }} />
                  </div>
                  {r.variants && <div style={{ marginTop: 2, fontSize: 12, lineHeight: '16px', color: MUTED }}>{r.variants}</div>}
                </div>
                {/* Unit: text-sm muted */}
                <div style={{ width: 82, flexShrink: 0, paddingTop: 18, fontSize: 14, lineHeight: '20px', color: MUTED }}>{r.unit}</div>
                {/* Status */}
                <div style={{ flex: 1, paddingTop: 18 }}>
                  <div style={{ opacity: i === PUB_ROW ? 1 - Math.sin(flip * Math.PI) * 0.75 : 1 }}>
                    <StatusBadge status={status} />
                  </div>
                </div>
                {/* Actions: 6–7 buttons 30x30, gap 8, right at card right-16 */}
                <div style={{ width: 358, flexShrink: 0, paddingTop: 18, display: 'flex', justifyContent: 'center', gap: 8 }}>
                  {ROW_ACTION(status).map((ic, k) => {
                    // CloudUpload: hover:bg-green-50 hover:text-green-700, pressed while the dialog opens.
                    const up = ic === 'cloud_upload' && i === PUB_ROW;
                    const hov = up ? t(fi, 50, 56) * (1 - t(fi, DIALOG_IN, DIALOG_IN + 4)) : 0;
                    const press = up ? pressAt(fi, UPLOAD_CLICK) : 0;
                    return (
                      <div key={k} style={{ width: 30, height: 30, boxSizing: 'border-box', borderRadius: 6, background: hov > 0.5 ? '#F0FDF4' : SEC, transform: `scale(${1 - press * 0.06})`, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
                        <Ic n={ic} size={13} color={ic === 'cloud_upload' ? (hov > 0.5 ? '#15803D' : GREEN_INK) : MUTED} />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Pagination: p-4 border-t; info text-sm; controls py-4, page-size w-[100px], buttons h-9, page input w-16 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 16, height: 89, boxSizing: 'border-box' }}>
            <div style={{ fontSize: 14, lineHeight: '20px', color: MUTED }}>Showing 1-10 of 709 items</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 16, paddingBottom: 16 }}>
              <div style={{ width: 100, height: 36, boxSizing: 'border-box', border: `1px solid ${LINE}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 14, color: FG }}>
                10 / page <Ic n="chevron_down" size={16} color={MUTED} style={{ opacity: 0.5 }} />
              </div>
              {(['chevron_first', 'chevron_left'] as IconName[]).map((n) => (
                <div key={n} style={{ width: 36, height: 36, boxSizing: 'border-box', border: `1px solid ${LINE}`, borderRadius: 6, background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Ic n={n} size={16} color={MUTED} />
                </div>
              ))}
              <div style={{ width: 64, height: 36, boxSizing: 'border-box', border: `1px solid ${LINE}`, borderRadius: 6, background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>1</div>
              <div style={{ fontSize: 14, color: FG, whiteSpace: 'nowrap' }}>of 71</div>
              <div style={{ width: 36, height: 36, boxSizing: 'border-box', border: `1px solid ${LINE}`, borderRadius: 6, background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>Go</div>
              {(['chevron_right', 'chevrons_right'] as IconName[]).map((n, k) => (
                <div key={n} style={{ width: 36, height: 36, boxSizing: 'border-box', border: `1px solid ${LINE}`, borderRadius: 6, background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Ic n={n} size={k ? 15 : 16} color={MUTED} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <PublishDialog fi={fi} />
      <PublishedToast fi={fi} />
    </div>
  );
};

/* publish-confirmation-modal.tsx in components/ui/dialog.tsx: overlay bg-black/80; content
   max-w 480, grid gap-4, border, p-6, sm:rounded-lg, shadow-lg, centred; title text-xl semibold. */
const PublishDialog: React.FC<{ fi: number }> = ({ fi }) => {
  const open = t(fi, DIALOG_IN, DIALOG_IN + 6) * (1 - t(fi, DIALOG_OUT, DIALOG_OUT + 5));
  if (open <= 0) return null;
  const zoom = 0.95 + 0.05 * open;
  const busy = fi >= CONFIRM_CLICK + 2; // "Publishing..." while the request runs
  const btnHover = t(fi, 90, 94);
  const press = pressAt(fi, CONFIRM_CLICK);
  const p = ROWS[PUB_ROW];
  const GREEN_BOX = { backgroundColor: 'hsl(142 76% 45% / 0.1)', border: '1px solid hsl(142 76% 45% / 0.2)', color: 'hsl(142 76% 35%)' };
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, background: `rgba(0,0,0,${0.8 * open})` }} />
      <div style={{ position: 'absolute', left: 480, top: 300, width: 480, boxSizing: 'border-box', background: BG, border: `1px solid ${LINE}`, borderRadius: 8, padding: 24, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', gap: 16, opacity: open, transform: `scale(${zoom})`, transformOrigin: '50% 50%', fontFamily: INTER }}>
        <div style={{ position: 'absolute', right: 16, top: 16, opacity: 0.7 }}>
          <Ic n="x" size={16} color={FG} />
        </div>
        <div style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600, letterSpacing: '-0.015em', color: FG }}>Publish to E-commerce</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, background: SEC, borderRadius: 8 }}>
          <Photo w={48} h={48} radius={8} img={p.img} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, lineHeight: '20px', fontWeight: 600, color: FG }}>{p.name}</div>
            <div style={{ fontSize: 12, lineHeight: '16px', fontFamily: MONO, color: MUTED }}>{p.sku.join('')}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: 12, borderRadius: 8, fontSize: 14, lineHeight: 1.5, ...GREEN_BOX }}>
          <Ic n="info" size={18} color="hsl(142 76% 35%)" style={{ marginTop: 2, flexShrink: 0 }} />
          <div>
            <strong>The product will appear in the e-commerce catalog.</strong>
            <br />
            The product is ready to be purchased by customers.
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <div style={{ height: 40, boxSizing: 'border-box', padding: '0 16px', borderRadius: 6, background: SEC, color: FG, display: 'flex', alignItems: 'center', fontSize: 14, fontWeight: 500, opacity: busy ? 0.5 : 1 }}>Cancel</div>
          <div style={{ height: 40, boxSizing: 'border-box', padding: '0 16px', borderRadius: 6, background: btnHover > 0.5 ? '#15803D' : '#16A34A', color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: 4, fontSize: 14, fontWeight: 500, transform: `scale(${1 - press * 0.04})`, opacity: busy ? 0.5 : 1 }}>
            {busy ? (
              'Publishing...'
            ) : (
              <>
                <Ic n="cloud_upload" size={16} color="#FFFFFF" />
                Publish to E-commerce
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

/* components/ui/toast.tsx: viewport top-centre (p-4, md:max-w-[420px]); toast rounded-md
   border p-6 pr-8 shadow-lg bg-background; title text-sm semibold, description text-sm opacity-90.
   Copy from app/dashboard/inventory-v2/page.tsx handlePublish. */
const PublishedToast: React.FC<{ fi: number }> = ({ fi }) => {
  const inn = t(fi, PUBLISHED, PUBLISHED + 10);
  if (inn <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: 510, top: 16, width: 420, boxSizing: 'border-box', background: BG, border: `1px solid ${LINE}`, borderRadius: 6, padding: '24px 32px 24px 24px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)', opacity: inn, transform: `translateY(${(1 - inn) * -24}px)`, fontFamily: INTER, color: FG }}>
      <div style={{ fontSize: 14, lineHeight: '20px', fontWeight: 600 }}>Product Published</div>
      <div style={{ fontSize: 14, lineHeight: '20px', opacity: 0.9 }}>
        {ROWS[PUB_ROW].name} was published. Status: Publish — the product can now be purchased by customers.
      </div>
    </div>
  );
};

/* ================= BEAT 2: Point of Sale (app/dashboard/point-of-sale) ================= */

// Same catalogue and prices as the storefront exhibit (A.2); stock counts are sample data.
const CATALOGUE = [
  { name: 'Easton X10 Carbon Arrow 3.2mm', sku: 'ESN-X10-32', price: 1250000, stock: 12, unit: 'SET', low: false, img: 'easton-x10-3-2mm.png' },
  { name: 'Fivics Onix Riser', sku: 'FVC-ONX-R25', price: 3150000, stock: 6, unit: 'PC', low: true, img: 'fivics-riser-onix.png' },
  { name: 'Shibuya RC Pro G2 Recurve Sight 9"', sku: 'SBY-RCP-G2-9', price: 2450000, stock: 3, unit: 'PC', low: true, img: 'shibuya-rc-pro-g2-recurve-sight.png' },
  { name: 'Beiter Out Nock 4.5/1X', sku: 'BTR-ONK-451X', price: 85000, stock: 40, unit: 'PACK', low: false, img: 'beiter-out-nock-4-5.png' },
  { name: 'T.R.U. Ball Blade Pro Flex', sku: 'TRU-BLD-PFX', price: 620000, stock: 18, unit: 'PC', low: false, img: 'tru-ball-blade-pro-flex.png' },
  { name: 'Archon Spotting Scope F1', sku: 'ARC-SSC-F1', price: 4900000, stock: 9, unit: 'PC', low: false, img: 'archon-spotting-scope-f1.png' },
  { name: 'Easton Avance Shaft 4mm', sku: 'ESN-AVC-4', price: 485000, stock: 4, unit: 'PC', low: true, img: 'easton-avance-shaft-4mm.png' },
  { name: 'Fivics Bowset Onix', sku: 'FVC-BST-ONX', price: 1890000, stock: 15, unit: 'PC', low: false, img: 'fivics-bowset-onix.png' },
];


// pos-product-card list view: flex items-center gap-3 p-3; photo h-12 w-12; info flex-1;
// price text-xs semibold shrink-0; stock indicator shrink-0 flex-col (Stock + unit).
const POSProduct: React.FC<{ p: typeof CATALOGUE[number]; i: number; hit: number }> = ({ p, i, hit }) => (
  <div style={{ height: 74.5, boxSizing: 'border-box', borderRadius: 8, border: `1px solid ${p.low ? AMBER_EDGE : GREEN_EDGE}`, background: p.low ? AMBER_CARD : GREEN_CARD, display: 'flex', alignItems: 'center', gap: 12, padding: 12, transform: `scale(${1 - hit * 0.008})` }}>
    <Photo w={48} h={48} radius={8} img={p.img} />
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 12, fontWeight: 500, lineHeight: '16px', color: FG, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</div>
      <div style={{ marginTop: 2, fontSize: 11, lineHeight: '14px', color: MUTED, whiteSpace: 'nowrap' }}>{p.sku}</div>
    </div>
    <div style={{ flexShrink: 0, fontFamily: MONO, fontSize: 12, fontWeight: 600, lineHeight: '16px', color: FG, whiteSpace: 'nowrap' }}>{rp(p.price)}</div>
    <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0, width: 60 }}>
      <div style={{ fontSize: 10, lineHeight: '14px', fontWeight: 500, color: p.low ? AMBER_TXT : GREEN_TXT, whiteSpace: 'nowrap' }}>Stock: {p.stock}</div>
      <div style={{ fontSize: 10, lineHeight: '14px', color: MUTED }}>{p.unit}</div>
    </div>
  </div>
);

const CartLine: React.FC<{ line: { p: typeof CATALOGUE[number]; qty: number }; top: number; op: number; pop: number }> = ({ line, top, op, pop }) => (
  <div style={{ position: 'absolute', left: 17, top, width: 646, height: 94, boxSizing: 'border-box', border: `1px solid ${LINE}`, borderRadius: 8, background: '#FFFFFF', padding: '8px 10px', opacity: op, transform: `translateY(${(1 - pop) * 6}px)` }}>
    <div style={{ fontSize: 12, fontWeight: 500, lineHeight: '16px', color: FG }}>{line.p.name}</div>
    <div style={{ marginTop: 1, fontFamily: MONO, fontSize: 11, lineHeight: '16px', color: MUTED }}>{line.p.sku}</div>
    <div style={{ marginTop: 1, fontSize: 11, lineHeight: '16px', color: MUTED }}>{rp(line.p.price)} / {line.p.unit}</div>
    <div style={{ position: 'absolute', right: 9, top: 36, display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap' }}>
      <div style={{ width: 24, height: 24, boxSizing: 'border-box', border: `1px solid ${LINE}`, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Ic n="minus" size={12} color={FG} />
      </div>
      <div style={{ width: 40, height: 24, boxSizing: 'border-box', border: `1px solid ${LINE}`, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 12, fontWeight: 500 }}>{line.qty}</div>
      <div style={{ width: 24, height: 24, boxSizing: 'border-box', border: `1px solid ${LINE}`, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Ic n="plus" size={12} color={FG} />
      </div>
      <div style={{ width: 92, textAlign: 'right', fontFamily: MONO, fontSize: 12, fontWeight: 500, color: FG, whiteSpace: 'nowrap' }}>{rp(line.p.price * line.qty)}</div>
      <Ic n="x" size={12} color={MUTED} style={{ marginLeft: 2 }} />
    </div>
  </div>
);

const PointOfSale: React.FC<{ f: number }> = ({ f }) => {
  const lines = ADD_AT.map((at, k) => ({ p: CATALOGUE[k], qty: k === 1 && f >= PLUS_AT ? 2 : 1, start: at }));
  const subtotal = lines.reduce((sum, l) => (f >= l.start ? sum + l.p.price * l.qty : sum), 0);
  const items = lines.reduce((n, l) => n + (f >= l.start ? l.qty : 0), 0);
  // GRAND TOTAL: counts up as the first line lands and again when the plus is pressed, then holds >= 1.5 s.
  const shown = Math.round(
    (ADD_AT[0] <= f ? CATALOGUE[0].price * t(f, ADD_AT[0], ADD_AT[0] + 18) : 0) +
      (ADD_AT[1] <= f ? CATALOGUE[1].price * t(f, ADD_AT[1], ADD_AT[1] + 18) : 0) +
      (PLUS_AT <= f ? CATALOGUE[1].price * t(f, PLUS_AT, PLUS_AT + 14) : 0),
  );
  const grand = f >= TOTAL_UP ? subtotal : shown;
  const clock = `14.${String(22 + Math.floor(f / 30)).padStart(2, '0')}.${String((f * 2) % 60).padStart(2, '0')}`;
  const emptyOp = 1 - t(f, ADD_AT[0], ADD_AT[0] + 8);
  const hover = (i: number) => (i < 2 ? pressAt(f, ADD_AT[i]) : 0);

  return (
    <div style={{ position: 'absolute', inset: 0, background: BG, fontFamily: INTER, color: FG }}>
      <Sidebar active="Point of Sale" open="Sales Order" />
      <TopBar crumb="Point Of Sale" />

      {/* pos-layout: left panel from x 256 to 729 (border-r), right panel bg-card from 730 */}
      <div style={{ position: 'absolute', left: 256, top: 64, width: 466, height: 836, boxSizing: 'border-box', borderRight: `1px solid ${LINE}`, background: CARD, overflow: 'hidden' }}>
        {/* header (p-4 pb-0 space-y-4): branch, scanner, scanner-ready, separator */}
        <div style={{ position: 'absolute', left: 16, top: 16, width: 439 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 41, height: 41, borderRadius: 8, background: MUTED_BG, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Ic n="store" size={20} color={FG} sw={1.7} />
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 500, lineHeight: '16px', color: MUTED }}>Current Branch</div>
                <div style={{ fontSize: 14, lineHeight: '20px', color: FG }}>Main Outlet</div>
              </div>
            </div>
            <div style={{ height: 32, boxSizing: 'border-box', borderRadius: 6, background: MUTED_BG, color: '#A3A3A3', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 4, fontSize: 12, fontWeight: 500 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A3A3A3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m17 11 4 4-4 4"/><path d="m21 15H9"/><path d="m7 13-4-4 4-4"/><path d="M3 9h12"/></svg>
              Change
            </div>
          </div>
          {/* scanner: h-11 border-2, barcode left, F9 chip right */}
          <div style={{ marginTop: 12, height: 44, boxSizing: 'border-box', border: `2px solid ${LINE}`, borderRadius: 6, background: '#FFFFFF', display: 'flex', alignItems: 'center', padding: '0 14px 0 14px', gap: 8 }}>
            <Ic n="barcode" size={18} color={FG} />
            <span style={{ flex: 1, fontSize: 14, color: MUTED }}>Scan Barcode or Search Product</span>
            <span style={{ fontSize: 10, fontWeight: 500, background: MUTED_BG, borderRadius: 4, padding: '4px 8px', color: MUTED }}>F9</span>
          </div>
          <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 500, color: GREEN_INK }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: GREEN_TXT }} />
            Scanner Ready
          </div>
          <div style={{ marginTop: 12, height: 1, background: LINE }} />
          {/* Products header: text-sm semibold + text-xs count; view toggle 2x h-7 w-7 in a bordered pill */}
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>Products</span>
              <span style={{ fontSize: 12, color: MUTED }}>8 items</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', border: `1px solid ${LINE}`, borderRadius: 6, padding: 2 }}>
              <div style={{ height: 28, width: 28, borderRadius: 4, background: SEC, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Ic n="list" size={16} color={FG} />
              </div>
              <div style={{ height: 28, width: 28, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Ic n="layout_grid" size={16} color={FG} />
              </div>
            </div>
          </div>
        </div>
        {/* product list: p-4, space-y? gap 8; scroll area with a 6px scrollbar on the right */}
        <div style={{ position: 'absolute', left: 20, top: 215, width: 436, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {CATALOGUE.map((p, i) => (
            <POSProduct key={p.sku} p={p} i={i} hit={hover(i)} />
          ))}
        </div>
        <div style={{ position: 'absolute', right: 8, top: 215, width: 6, height: 410, borderRadius: 999, background: '#D9D9D9' }} />
      </div>

      {/* right panel: Current Sale */}
      <div style={{ position: 'absolute', left: 722, top: 64, width: 718, height: 836, background: CARD }}>
        <div style={{ position: 'absolute', left: 17, top: 0, width: 684, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 14, fontWeight: 600 }}>Current Sale</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: MUTED }}>
              <Ic n="clock" size={14} color={MUTED} />
              <span style={{ fontFamily: MONO, fontVariantNumeric: 'tabular-nums' }}>{clock}</span>
            </span>
          </div>
          {/* customer chip: bg-muted rounded-lg px-2.5 py-1.5, avatar 20, chevron */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', borderRadius: 8, background: MUTED_BG, fontSize: 12, color: FG }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: MUTED_BG, color: FG, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, flexShrink: 0 }}>G</div>
            <span style={{ fontWeight: 500 }}>Guest Customer</span>
            <Ic n="chevron_down" size={14} color={MUTED} style={{ opacity: 0.5 }} />
          </div>
        </div>

        {/* empty state (centre of the scroll area) */}
        <div style={{ position: 'absolute', left: 17, top: 260, width: 684, textAlign: 'center', opacity: emptyOp }}>
          <Ic n="shopping_cart" size={40} color={MUTED} style={{ margin: '0 auto' }} />
          <div style={{ marginTop: 8, fontSize: 14, fontWeight: 500 }}>Cart is empty</div>
          <div style={{ marginTop: 4, fontSize: 12, color: MUTED }}>Scan or click products to add</div>
        </div>

        {/* cart lines: p-4 space-y-2 starts under the header */}
        {lines.map((l, i) => (
          <CartLine key={l.p.sku} line={l} top={62 + i * 102} op={t(f, l.start, l.start + 10)} pop={t(f, l.start, l.start + 14)} />
        ))}

        {/* summary: sticky bottom, px-4 pt-3 pb-4 border-t; blocks at 652-777.5, buttons 40.5-84.5 */}
        <div style={{ position: 'absolute', left: 0, top: 588, width: 718, height: 248, boxSizing: 'border-box', borderTop: `1px solid ${LINE}`, background: BG, padding: '12px 16px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 14, lineHeight: '20px' }}>
            <span style={{ color: MUTED }}>Subtotal ({items} items)</span>
            <span style={{ color: MUTED, fontFamily: MONO }}>{rp(grand)}</span>
          </div>
          <div style={{ marginTop: 13, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 14, lineHeight: '20px' }}>
            <span style={{ color: MUTED }}>Tax included</span>
            <span style={{ color: MUTED }}>-</span>
          </div>
          <div style={{ marginTop: 12, height: 1, background: LINE }} />
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 16, fontWeight: 700, color: '#404040' }}>GRAND TOTAL</span>
            <span style={{ fontFamily: MONO, fontSize: 16, fontWeight: 700, color: '#404040' }}>{rp(grand)}</span>
          </div>
          {/* Use Points card: border rounded-lg px-3 py-2.5; star amber, title 14 medium, caption 12 with bold numbers, switch off */}
          <div style={{ marginTop: 14, height: 52, boxSizing: 'border-box', border: `1px solid ${LINE}`, borderRadius: 8, display: 'flex', alignItems: 'center', padding: '0 12px', gap: 10 }}>
            <Ic n="star" size={18} color={AMBER_TXT} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 500, lineHeight: '18px', color: FG }}>Use Points</div>
              <div style={{ fontSize: 12, lineHeight: '16px', color: MUTED }}>
                Saldo: <b style={{ color: FG }}>0 poin</b> = <b style={{ color: FG }}>Rp 0</b>
              </div>
            </div>
            <div style={{ width: 40, height: 24, borderRadius: 999, background: '#D1D5DB', position: 'relative', flexShrink: 0 }}>
              <div style={{ position: 'absolute', left: 2, top: 2, width: 20, height: 20, borderRadius: '50%', background: '#FFFFFF' }} />
            </div>
          </div>
          {/* buttons: grid-cols-3 gap-2.5 mt-3.5; Hold col-span-1 h-11 muted; Submit col-span-2 h-11 red */}
          <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
            <div style={{ width: 221, height: 44, boxSizing: 'border-box', borderRadius: 6, border: `1px solid ${LINE}`, background: MUTED_BG, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Ic n="pause" size={16} color={FG} />
              <span style={{ fontSize: 12, fontWeight: 600, color: FG }}>Hold</span>
              <span style={{ fontFamily: MONO, fontSize: 10, color: MUTED }}>F4</span>
            </div>
            <div style={{ flex: 1, height: 44, borderRadius: 6, background: items === 0 ? '#FF7A72' : RED, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, color: '#FFFFFF' }}>
              <Ic n="wallet" size={16} color="#FFFFFF" />
              <span style={{ fontSize: 12, fontWeight: 600 }}>Submit</span>
              <span style={{ fontFamily: MONO, fontSize: 10, color: 'rgba(255,255,255,0.75)' }}>F12</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================= Composition: inventory holds, POS sells, loop ================= */

const ProArchery: React.FC = () => {
  const f = useCurrentFrame();
  // Clicking "Open POS" is a page navigation: the POS route fades in over the inventory.
  const posIn = t(f, CUT, CUT_END);
  // The POS beat ends and the scene returns to the inventory's first frame.
  const RETURN = TOTAL - 14;
  const back = t(f, RETURN, RETURN + 12);
  // White base overlay: opaque at frame 0 and at the end, so the first and last frames match.
  const base = Math.max(loopOut(f, TOTAL, 10), t(f, 0, 8, 1, 0));
  // Inventory time: normal until the return, then held at frame 1 (its opening state).
  const fi = f < RETURN ? f : 1;
  const posOp = f < RETURN ? posIn : 1 - back;

  return (
    <AbsoluteFill style={{ background: BG, overflow: 'hidden' }}>
      <AbsoluteFill>
        <AppFrame width={1440} background="#FFFFFF" fontFamily={INTER} color="#000000">
          <Inventory fi={fi} />
        </AppFrame>
      </AbsoluteFill>
      {f >= CUT && (
        <AbsoluteFill style={{ opacity: posOp }}>
          <AppFrame width={1440} background="#FFFFFF" fontFamily={INTER} color="#000000">
            <PointOfSale f={f} />
          </AppFrame>
        </AbsoluteFill>
      )}

      {/* Redline: pencil loop around GRAND TOTAL (light UI) + margin note. Canvas px = app px x 1.111. */}
      {/* Pencil: an oval around the GRAND TOTAL figure and a rule under its label, so the
          whole total reads as framed. Amount app x 1300.5-1422.5, y 747-760.5 ->
          canvas centre (1512.5, 837.5); w 150 / h 28 keeps the drawn overshoot (+14/+12)
          inside 1600 and leaves ~14 px of clearance from the digits. */}
      {f < RETURN && <Circle x={1435} y={823} w={150} h={28} start={TOTAL_UP - 2} dur={16} color={PENCIL} />}
      {/* Underline under "GRAND TOTAL" (app x 780-851 -> canvas 866.7-945.6, baseline ~canvas 845). */}
      {f < RETURN && <Underline x={866} y={846} w={79} start={TOTAL_UP + 6} dur={12} color={PENCIL} />}
      {/* Margin note in the empty cart region above the summary block; typed in from
          PLUS_AT and held to the loop return. */}
      {f < RETURN && <Note x={818} y={644} text="phase one had to hold first" start={PLUS_AT + 4} color={PENCIL} size={30} maxWidth={470} />}

      {/* One pointer for the whole clip: publish on the inventory, Open POS, then the sale. */}
      {f < RETURN && <Cursor keys={CURSOR_KEYS} clicks={CLICKS} />}
      {/* base-colour loop fade (white, same as the screens) */}
      <AbsoluteFill style={{ background: '#FFFFFF', opacity: base, pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};

export default ProArchery;

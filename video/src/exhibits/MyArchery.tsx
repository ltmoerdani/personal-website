import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { loadFont as loadPlusJakarta } from '@remotion/google-fonts/PlusJakartaSans';
import { loadFont as loadPoppins } from '@remotion/google-fonts/Poppins';
import { t, s, EASE_IN_OUT } from '../lib/motion';
import { INTER } from '../lib/fonts';
import { Icon } from '../lib/Icon';
import { PENCIL, Note } from '../lib/redline';

export const SECONDS = 11;
const TOTAL = s(SECONDS);
const BASE = '#EEF1F4';

// Both products use Plus Jakarta Sans for UI type; the live page's event name uses Poppins.
const PJS = loadPlusJakarta('normal', { weights: ['400', '500', '600', '700', '800'], subsets: ['latin'] }).fontFamily;
const POPPINS = loadPoppins('normal', { weights: ['500'], subsets: ['latin'] }).fontFamily;

/* ---------- Scoring app tokens: src/styles.css, working tree ---------- */
const APP_BG = '#09090F';
const SURF_LOW = '#111118';
const SURF = '#18181F';
const SURF_HI = '#21212C';
const LINE = '#2A2A38';
const TXT = '#E8E7F0';
const TXT_DIM = '#9090A8';
const TXT_OUTLINE = '#55556A';
const PRIMARY = '#D4001A';
const GOLD = '#FFD000';
const ZRED = '#E30000';
const ZBLUE = '#2B5BCC';
const ZBLACK = '#222222';
const ZWHITE = '#E8E8E8';
const ZINK = '#222222';

/* ---------- Live page tokens: deployed myarchery.id ---------- */
const LB_PAGE = '#F3F4F6';
const LB_BORDER = '#E5E7EB';
const LB_BLUE = '#20469B';
const LB_INK = '#343A40';
const LB_NAME = '#374151';
const LB_MUTED = '#6C757D';
const LB_HEAD = '#6B7280';
const LB_LIVE = '#DC3545';
const LB_NAVY = '#000F5C';

/* ---------- Icons: verbatim lucide geometry ---------- */
const ICON = {
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  trophy:
    '<path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"/><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"/><path d="M18 9h1.5a1 1 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6 9H4.5a1 1 0 0 1 0-5H6"/>',
  clock: '<path d="M12 6v6h4"/><circle cx="12" cy="12" r="10"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
  camera:
    '<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',
  arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  more: '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>',
  // Substitute: deployed page uses a Font Awesome sort glyph; nearest line icon.
  sort: '<path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="M11 4h10"/><path d="M11 8h7"/><path d="M11 12h4"/>',
};

/* ---------- Timing (frames at 30 fps) ---------- */
const TAPS = [
  { label: 'X', tap: s(1.0) },
  { label: '10', tap: s(1.5) },
  { label: '9', tap: s(2.0) },
  { label: '8', tap: s(2.5) },
  { label: '7', tap: s(3.0) },
  { label: '6', tap: s(3.55) }, // 6th arrow: the app auto-advances to the summary
];
const VALUE = (label: string) => (label === 'X' ? 10 : Number(label));
const SAVE = s(4.35); // press Akhiri & Simpan on the summary
const SAVED = SAVE + 6; // lands on the next end
const MOVE = s(4.85); // the end lands on the leaderboard, rows reorder
const MOVE_END = MOVE + 34;
const CIRCLE_AT = s(7.0);
const NOTE_AT = s(7.3);

const KEYPAD: { k: string; bg: string; fg: string; border?: string }[][] = [
  [
    { k: 'X', bg: GOLD, fg: ZINK },
    { k: '10', bg: GOLD, fg: ZINK },
    { k: '9', bg: GOLD, fg: ZINK },
  ],
  [
    { k: '8', bg: ZRED, fg: '#FFFFFF' },
    { k: '7', bg: ZRED, fg: '#FFFFFF' },
    { k: '6', bg: ZBLUE, fg: '#FFFFFF' },
  ],
  [
    { k: '5', bg: ZBLUE, fg: '#FFFFFF' },
    { k: '4', bg: ZBLACK, fg: '#FFFFFF' },
    { k: '3', bg: ZBLACK, fg: '#FFFFFF' },
  ],
  [
    { k: '2', bg: ZWHITE, fg: ZINK, border: `1px solid ${LINE}` },
    { k: '1', bg: ZWHITE, fg: ZINK, border: `1px solid ${LINE}` },
    { k: 'M', bg: SURF_HI, fg: TXT },
  ],
];

const chip = (label: string): { bg: string; fg: string; border?: string } => {
  if (['X', '10', '9'].includes(label)) return { bg: GOLD, fg: ZINK };
  if (['8', '7'].includes(label)) return { bg: ZRED, fg: '#FFFFFF' };
  if (['6', '5'].includes(label)) return { bg: ZBLUE, fg: '#FFFFFF' };
  if (['4', '3'].includes(label)) return { bg: ZBLACK, fg: '#FFFFFF' };
  if (['2', '1'].includes(label)) return { bg: ZWHITE, fg: ZINK, border: `1px solid ${LINE}` };
  return { bg: SURF_HI, fg: TXT };
};

/** CSS :active press: down over 3 frames, back up over 5. */
const press = (f: number, at: number) => t(f, at, at + 3) - t(f, at + 3, at + 8);

// ---------- Phone: two real screens of the scoring app, laid out at 390 x 844 ----------
const PHONE_X = 24;
const PHONE_Y = 36;
const PHONE_K = 0.95;

/** `.scoring-live-header` — measured height 58.5px. */
const ScoringHeader: React.FC<{ endNo: number; running: number }> = ({ endNo, running }) => (
  <header
    style={{
      display: 'grid',
      gridTemplateColumns: 'auto minmax(0, 1fr) auto',
      alignItems: 'center',
      gap: 10.4,
      height: 58.5,
      padding: '0 16px',
      background: SURF_LOW,
      borderBottom: `1px solid ${LINE}`,
      flex: 'none',
      boxSizing: 'border-box',
    }}
  >
    <div style={{ width: 32, height: 32, borderRadius: 10.4, background: SURF, border: `1px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box' }}>
      <Icon svg={ICON.x} size={17} color={TXT} />
    </div>
    <div style={{ minWidth: 0 }}>
      <strong style={{ display: 'block', fontSize: 13, lineHeight: '15.6px', fontWeight: 700, color: TXT, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        WA 720 Recurve
      </strong>
      <span style={{ display: 'block', marginTop: 1.6, fontSize: 11, fontWeight: 400, color: TXT_DIM }}>Rambahan {endNo} / 12</span>
    </div>
    <div style={{ textAlign: 'right' }}>
      <strong style={{ display: 'block', fontSize: 26, lineHeight: '24.7px', fontWeight: 800, color: TXT }}>{running}</strong>
      <span style={{ display: 'block', marginTop: 1.6, fontSize: 10, color: TXT_DIM }}>/720</span>
    </div>
  </header>
);

/** `.scoring-live-header` for the summary screen (TopAppBar: Ringkasan Rambahan n). */
const SummaryHeader: React.FC<{ endNo: number }> = ({ endNo }) => (
  <header
    style={{
      display: 'grid',
      gridTemplateColumns: 'auto minmax(0, 1fr) auto',
      alignItems: 'center',
      height: 53.6,
      padding: '0 16px',
      background: SURF_LOW,
      borderBottom: `1px solid ${LINE}`,
      flex: 'none',
      boxSizing: 'border-box',
    }}
  >
    <div style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon svg={ICON.arrowLeft} size={24} color={TXT_DIM} />
    </div>
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontFamily: PJS, fontSize: 17, lineHeight: '22px', fontWeight: 600, letterSpacing: '-0.02em', color: TXT }}>
        Ringkasan Rambahan {endNo}
      </div>
      <div style={{ fontFamily: PJS, fontSize: 11, lineHeight: '14px', fontWeight: 500, letterSpacing: '0.06em', color: TXT_DIM, textTransform: 'uppercase' }}>WA 720 RECURVE</div>
    </div>
    <div style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon svg={ICON.more} size={24} color={TXT_DIM} />
    </div>
  </header>
);

const Phone: React.FC = () => {
  const f = useCurrentFrame();
  const summary = f >= s(3.35) && f < SAVED; // Ringkasan Rambahan between the 6th arrow and save
  const keypad = !summary;
  const saved = f >= SAVED; // next end (Rambahan 2), running total 50

  // Keypad state: the five arrows of this end (the 6th switches to the summary).
  const five = saved ? [] : TAPS.slice(0, 5).filter((tp) => f >= tp.tap + 2);
  const endTotal = five.reduce((a, tp) => a + VALUE(tp.label), 0);
  const runTotal = saved ? 50 : endTotal; // after the end is committed the header counts the session
  const xCount = saved ? 1 : five.filter((tp) => tp.label === 'X').length;
  const tenCount = saved ? 1 : five.filter((tp) => tp.label === '10').length;

  const pressedKey = (k: string) => TAPS.reduce((a, tp) => (tp.label === k ? Math.max(a, press(f, tp.tap)) : a), 0);

  const keyRow: React.CSSProperties = { display: 'flex', gap: 8, height: 62 };
  const keyBase: React.CSSProperties = {
    flex: 1,
    height: 64,
    borderRadius: 14,
    fontFamily: PJS,
    fontSize: 28,
    fontWeight: 800,
    lineHeight: '30.8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
    textTransform: 'none',
  };

  const phone = (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 390, height: 844, transform: `scale(${PHONE_K})`, transformOrigin: '0 0' }}>
      <div style={{ width: 390, height: 844, background: APP_BG, color: TXT, fontFamily: PJS, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {keypad ? (
          <>
            <ScoringHeader endNo={saved ? 2 : 1} running={runTotal} />
            <main style={{ flex: 1, minHeight: 0, padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 12, boxSizing: 'border-box' }}>
              {/* .scoring-toolbar */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', gap: 8, paddingTop: 11.5 }}>
                <div style={{ display: 'inline-flex', width: '100%', background: SURF, border: `1px solid ${LINE}`, borderRadius: 8, padding: 3.2, boxSizing: 'border-box', height: 42.4 }}>
                  {['Keypad', 'Plot'].map((label, i) => (
                    <div
                      key={label}
                      style={{
                        flex: 1,
                        borderRadius: i === 0 ? 4 : 6.4,
                        textAlign: 'center',
                        fontFamily: PJS,
                        fontSize: 14,
                        lineHeight: '34px',
                        fontWeight: 600,
                        color: i === 0 ? TXT : TXT_DIM,
                        background: i === 0 ? SURF : 'transparent',
                        boxShadow: i === 0 ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                      }}
                    >
                      {label}
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[ICON.trophy, ICON.clock].map((svg) => (
                    <div key={svg} style={{ width: 40, height: 40, borderRadius: 8, background: SURF, border: `1px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box' }}>
                      <Icon svg={svg} size={18} color={TXT} />
                    </div>
                  ))}
                </div>
              </div>

              {/* .end-total-panel */}
              <div style={{ textAlign: 'center', marginTop: -3.2 }}>
                <div style={{ fontFamily: PJS, fontSize: 11, lineHeight: '14px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', color: TXT_DIM, marginBottom: 2 }}>
                  Total Rambahan
                </div>
                <div style={{ fontFamily: PJS, fontSize: 30, lineHeight: '31.5px', fontWeight: 700, color: PRIMARY }}>{saved ? 0 : endTotal}</div>
              </div>

              {/* .end-slot-row */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: 6.4, flexWrap: 'wrap', marginTop: -2.4, marginBottom: -1.6 }}>
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const shot = saved ? undefined : five[i];
                  if (!shot) {
                    return <div key={`e${i}`} style={{ width: 32, height: 32, borderRadius: 8, background: SURF_HI, border: `2px dashed ${LINE}`, boxSizing: 'border-box', flex: 'none' }} />;
                  }
                  const st = chip(shot.label);
                  return (
                    <div key={`s${i}`} style={{ width: 32, height: 32, borderRadius: 8, background: st.bg, color: st.fg, border: st.border, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: PJS, fontSize: 14, fontWeight: 600, boxShadow: '0 8px 24px rgba(0,0,0,0.28)', opacity: t(f, shot.tap + 2, shot.tap + 6), flex: 'none' }}>
                      {shot.label}
                    </div>
                  );
                })}
              </div>

              {/* .score-inline-stats */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, padding: '8.8px 11.2px', background: SURF_LOW, border: `1px solid ${LINE}`, borderRadius: 13.6, boxSizing: 'border-box', fontSize: 13 }}>
                <span style={{ color: TXT_DIM, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Running Total <strong style={{ color: TXT, fontWeight: 700 }}>{saved ? 50 : endTotal}</strong>
                </span>
                <span style={{ color: TXT_DIM, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Xs <strong style={{ color: TXT, fontWeight: 700 }}>{xCount}</strong> · 10s <strong style={{ color: TXT, fontWeight: 700 }}>{tenCount}</strong>
                </span>
              </div>

              {/* .stitch-keypad */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
                {KEYPAD.map((row, r) => (
                  <div key={r} style={keyRow}>
                    {row.map((key) => {
                      const pr = pressedKey(key.k);
                      return (
                        <div key={key.k} style={{ ...keyBase, background: key.bg, color: key.fg, border: key.border ?? 'none', boxShadow: pr > 0.5 ? 'inset 0 2px 4px rgba(0,0,0,0.2)' : '0 8px 24px rgba(0,0,0,0.28)', transform: `scale(${1 - 0.05 * pr})` }}>
                          {key.k}
                        </div>
                      );
                    })}
                  </div>
                ))}
                <div style={{ ...keyRow, marginTop: 8 }}>
                  <div style={{ width: 54.4, height: 56, borderRadius: 14, background: SURF, border: `1px solid ${LINE}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', opacity: saved ? 0.5 : 1 }}>
                    <Icon svg={ICON.rotate} size={18} color={TXT} />
                  </div>
                  <div style={{ flex: 1, height: 56, borderRadius: 14, background: PRIMARY, color: '#FFFFFF', fontFamily: PJS, fontSize: 17, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(212,0,26,0.35)', opacity: saved ? 0.5 : 1 }}>
                    Akhiri &amp; Simpan
                  </div>
                </div>
              </div>

              {/* .text-action-row */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: 12, fontFamily: PJS, fontSize: 14, color: PRIMARY, paddingTop: 2 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4.8 }}>
                  <Icon svg={ICON.users} size={15} color={PRIMARY} />
                  Multi-Archer
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4.8 }}>
                  <Icon svg={ICON.camera} size={15} color={PRIMARY} />
                  OCR
                </span>
              </div>

              {/* session notes textarea (cut by the shell) */}
              <div style={{ height: 148, border: `1px solid ${LINE}`, borderRadius: 13.6, background: SURF, padding: '10px 12px', boxSizing: 'border-box', fontSize: 15, color: TXT_OUTLINE, fontFamily: PJS }}>
                Catatan sesi, cuaca, mood, tuning...
              </div>

              {/* .scroll-list: saved end rows */}
              {saved ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 8, background: SURF_LOW, border: `1px solid ${LINE}`, boxSizing: 'border-box' }}>
                  <strong style={{ fontFamily: PJS, fontSize: 11, lineHeight: '14px', fontWeight: 500, letterSpacing: '0.06em', color: TXT_DIM, minWidth: 32 }}>R1</strong>
                  <span style={{ flex: 1, fontSize: 14, lineHeight: '18px', color: TXT, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>X#1 10#2 9#3 8#4 7#5 6#6</span>
                  <b style={{ fontFamily: PJS, fontSize: 22, lineHeight: '28px', fontWeight: 600, color: PRIMARY, minWidth: 40, textAlign: 'right' }}>50</b>
                </div>
              ) : null}
            </main>
          </>
        ) : (
          <>
            <SummaryHeader endNo={1} />
            <main style={{ flex: 1, minHeight: 0, padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 12, boxSizing: 'border-box' }}>
              {/* .summary-panel */}
              <section style={{ background: SURF_LOW, border: `1px solid ${LINE}`, borderRadius: 12, padding: '10px 14px', textAlign: 'center', boxSizing: 'border-box', marginTop: 11.5 }}>
                <p style={{ margin: 0, fontFamily: PJS, fontSize: 11, lineHeight: '14px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: TXT_DIM }}>Rambahan 1</p>
                <div style={{ fontFamily: PJS, fontSize: 48, lineHeight: '52.8px', fontWeight: 700, color: PRIMARY, margin: '2px 0' }}>50</div>
                <p style={{ margin: 0, fontFamily: PJS, fontSize: 14, lineHeight: '18px', color: TXT_DIM }}>Total berjalan 50 dari maksimal 720</p>
              </section>

              {/* .score-slots: 56px round chips */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
                {TAPS.map((tp, i) => {
                  const st = chip(tp.label);
                  return (
                    <div key={i} style={{ width: 48, height: 48, borderRadius: '50%', background: st.bg, color: st.fg, border: st.border, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: PJS, fontSize: 18, fontWeight: 600, flex: 'none' }}>
                      {tp.label}
                    </div>
                  );
                })}
              </div>

              {/* .stats-grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {[
                  ['1', 'X'],
                  ['0', 'Miss'],
                ].map(([v, l]) => (
                  <div key={l} style={{ background: SURF, border: `1px solid ${LINE}`, borderRadius: 12, padding: '10px 14px', textAlign: 'center', boxSizing: 'border-box', boxShadow: '0 8px 24px rgba(0,0,0,0.28)' }}>
                    <div style={{ fontFamily: PJS, fontSize: 28, lineHeight: '33.6px', fontWeight: 700, color: PRIMARY }}>{v}</div>
                    <div style={{ fontFamily: PJS, fontSize: 11, lineHeight: '14px', fontWeight: 500, letterSpacing: '0.06em', color: TXT_DIM, marginTop: 4 }}>{l}</div>
                  </div>
                ))}
              </div>

              {/* .auto-advance-bar */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5.6 }}>
                <div style={{ width: '100%', height: 4, background: SURF, borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ width: `${100 - 100 * t(f, s(3.55), s(6.35))}%`, height: '100%', background: PRIMARY, borderRadius: 2 }} />
                </div>
                <span style={{ fontFamily: PJS, fontSize: 13, color: TXT_DIM, letterSpacing: '0.02em' }}>Otomatis lanjut dalam 3 detik…</span>
              </div>

              {/* Undo + Rambahan Berikutnya */}
              <div style={{ display: 'flex', gap: 8 }}>
                <div style={{ flex: 1, height: 64, background: SURF, border: `1px solid ${LINE}`, borderRadius: 12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: PJS, fontSize: 17, fontWeight: 600, color: TXT }}>
                  <Icon svg={ICON.rotate} size={16} color={TXT} />
                  Undo
                </div>
                <div style={{ flex: 1, height: 64, background: PRIMARY, color: '#FFFFFF', borderRadius: 12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: PJS, fontSize: 17, fontWeight: 700, lineHeight: '22px', boxShadow: '0 4px 16px rgba(212,0,26,0.35)' }}>
                  <span>Rambahan<br />Berikutnya</span>
                </div>
              </div>
            </main>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div style={{ position: 'absolute', left: PHONE_X, top: PHONE_Y, width: 390 * PHONE_K, height: 844 * PHONE_K, overflow: 'hidden', background: BASE }}>
      {phone}
    </div>
  );
};

// ---------- Leaderboard: myarchery.id live page, laid out at 1280 x 800 ----------
const LB_X = 390;
const LB_Y = 40;
const LB_K = 0.94;
const ROW_H = 45;

type Row = { name: string; club: string; before: number; after: number; s1: number; x: number; ten: number; me?: boolean };
const ROWS: Row[] = [
  { name: 'Dimas Aditya', club: 'Padepokan Busur', before: 1, after: 1, s1: 301, x: 3, ten: 7 },
  { name: 'Bagas Wicaksono', club: 'Klub Panahan Garuda', before: 2, after: 3, s1: 292, x: 1, ten: 6 },
  { name: 'Galih Permana', club: 'Gelora Busur Timur', before: 3, after: 4, s1: 261, x: 2, ten: 4 },
  { name: 'Raka Pratama', club: 'Klub Panahan Garuda', before: 4, after: 2, s1: 236, x: 2, ten: 5, me: true },
  { name: 'Yoga Prasetyo', club: 'Sakti Archery Club', before: 5, after: 5, s1: 226, x: 1, ten: 4 },
  { name: 'Ilham Maulana', club: 'Wirasatya Archery', before: 6, after: 6, s1: 209, x: 0, ten: 3 },
  { name: 'Fajar Nugroho', club: 'Harapan Panah', before: 7, after: 7, s1: 188, x: 1, ten: 2 },
  { name: 'Teguh Santoso', club: 'Taruna Busur', before: 8, after: 8, s1: 171, x: 0, ten: 1 },
];

// Text starts measured from the 1280 capture, card-relative (card x=355, width 870).
const COLS = {
  pos: { left: 20, w: 60 },
  name: { left: 83, w: 246 },
  kat: { left: 338, w: 62 },
  club: { left: 408, w: 172 },
  s1: { left: 593, w: 60 },
  s2: { left: 656, w: 60 },
  total: { left: 715, w: 64 },
  x: { left: 789, w: 44 },
  ten: { left: 833, w: 44 },
};

const Leaderboard: React.FC = () => {
  const f = useCurrentFrame();
  const clockSec = 46 + Math.floor(f / 30);
  const clock = `14.${String(32 + Math.floor(clockSec / 60)).padStart(2, '0')}.${String(clockSec % 60).padStart(2, '0')}`;
  const me = ROWS.find((r) => r.me)!;

  const cell: React.CSSProperties = { position: 'absolute', top: 0, height: ROW_H, display: 'flex', alignItems: 'center', fontFamily: INTER, fontSize: 12.8, color: LB_MUTED, whiteSpace: 'nowrap', boxSizing: 'border-box' };
  const head: React.CSSProperties = { position: 'absolute', top: 0, height: 32, display: 'flex', alignItems: 'center', fontSize: 12, fontWeight: 600, letterSpacing: '0.6px', color: LB_HEAD, textTransform: 'uppercase', whiteSpace: 'nowrap', boxSizing: 'border-box' };

  return (
    <div style={{ position: 'absolute', left: LB_X, top: LB_Y, width: 1280 * LB_K, height: 800 * LB_K, overflow: 'hidden', background: LB_PAGE }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1280, height: 800, background: LB_PAGE, overflow: 'hidden', fontFamily: INTER, color: '#454545', transform: `scale(${LB_K})`, transformOrigin: '0 0' }}>
      {/* header.main-header: 76px, white, shadow */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1280, height: 76, background: '#FFFFFF', borderBottom: `1px solid ${LB_BORDER}`, boxShadow: '0 2px 10px rgba(0,0,0,0.06)', boxSizing: 'border-box' }}>
        <Img src={staticFile('myarchery/logo_myarhery.svg')} style={{ position: 'absolute', left: 56, top: 21, height: 34, width: 'auto' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 27, textAlign: 'center', fontFamily: POPPINS, fontSize: 16, fontWeight: 500, letterSpacing: '0.4px', color: LB_NAVY }}>GARUDA ARCHERY OPEN 2026</div>
        <div style={{ position: 'absolute', right: 56, top: 18, height: 40, display: 'flex', alignItems: 'center', gap: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: INTER, fontSize: 16, fontWeight: 500, color: '#212529' }}>
            <Icon svg={ICON.globe} size={19} color="#212529" />
            Indonesia
          </div>
          <div style={{ height: 38, boxSizing: 'border-box', border: `1px solid ${LB_BLUE}`, borderRadius: 5, padding: '0 20px', display: 'flex', alignItems: 'center', gap: 8, color: LB_BLUE, fontFamily: INTER, fontSize: 16, fontWeight: 500 }}>
            Pelanggan
            <Icon svg={ICON.chevronDown} size={14} color={LB_BLUE} />
          </div>
        </div>
      </div>

      {/* .btn-back */}
      <div style={{ position: 'absolute', left: 56, top: 104, width: 210, height: 39.6, background: LB_BLUE, borderRadius: 6, color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, fontFamily: INTER, fontSize: 14.4, fontWeight: 500, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', boxSizing: 'border-box' }}>
        <Icon svg={ICON.arrowLeft} size={15} color="#FFFFFF" />
        Kembali Ke Detail Acara
      </div>

      {/* .category-sidebar: 270px */}
      <div style={{ position: 'absolute', left: 56, top: 168, width: 270, background: '#FFFFFF', borderRadius: 12, boxSizing: 'border-box', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.075)' }}>
        <div style={{ height: 45, padding: '0 14px', display: 'flex', alignItems: 'center', fontFamily: INTER, fontSize: 12.8, fontWeight: 600, letterSpacing: '0.512px', color: LB_BLUE, textTransform: 'uppercase', borderBottom: `1px solid ${LB_PAGE}`, boxSizing: 'border-box' }}>Kategori</div>
        {([
          ['Barebow U-12 7m Men', 18, false],
          ['Barebow U-12 7m Women', 36, false],
          ['Barebow TNI/POLRI/ASN 20m Men', 72, false],
          ['Barebow TNI/POLRI/ASN 20m Women', 20, false],
          ['Barebow Open 20m Men', 100, true],
          ['Barebow Open 20m Women', 60, false],
          ['Barebow Open 50m Men', 105, false],
          ['Barebow Open 50m Women', 42, false],
          ['Recurve & Std Bow U9 5m Men', 9, false],
          ['Recurve & Std Bow U9 5m Women', 12, false],
          ['Recurve & Std Bow U12 10m Men', 61, false],
          ['Recurve & Std Bow U15 30m Men', 52, false],
          ['Recurve Open 70m Men', 64, false],
          ['Compound U15 30m Men', 23, false],
          ['Compound Open 50m Men', 31, false],
        ] as [string, number, boolean][]).map(([label, count, on]) => {
          const wraps = label.length > 26;
          return (
            <div key={label} style={{ minHeight: 31.3, padding: '7px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, background: on ? '#EDF0F7' : 'transparent', borderLeft: `3px solid ${on ? LB_BLUE : 'transparent'}`, fontFamily: INTER, fontSize: 12.8, fontWeight: on ? 700 : 500, color: on ? LB_BLUE : '#4B5563', boxSizing: 'border-box' }}>
              <span style={{ lineHeight: '16px', whiteSpace: wraps ? 'normal' : 'nowrap' }}>{label}</span>
              <span style={{ flex: 'none', padding: '1px 7px', borderRadius: 9999, fontSize: 10.88, fontWeight: 700, background: LB_BLUE, color: '#FFFFFF' }}>{count}</span>
            </div>
          );
        })}
      </div>

      {/* .view-switch tabs: 216x48 at x=435 */}
      <div style={{ position: 'absolute', left: 435, top: 168, width: 216, height: 48, background: LB_BORDER, borderRadius: 9999, padding: 4, boxSizing: 'border-box', display: 'flex' }}>
        <div style={{ width: 107, height: 40, background: '#FFFFFF', borderRadius: 9999, color: LB_BLUE, fontFamily: INTER, fontSize: 14.4, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.12)' }}>Kualifikasi</div>
        <div style={{ width: 97, height: 40, color: '#4B5563', fontFamily: INTER, fontSize: 14.4, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Eliminasi</div>
      </div>

      {/* LIVE badge (#DC3545, no dot) + Diperbarui */}
      <div style={{ position: 'absolute', right: 56, top: 184, display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ background: LB_LIVE, color: '#FFFFFF', fontFamily: INTER, fontSize: 12, fontWeight: 700, padding: '3px 4.8px', borderRadius: 4, letterSpacing: '0.2px' }}>LIVE</span>
        <span style={{ fontFamily: INTER, fontSize: 12.8, color: LB_MUTED }}>Diperbarui {clock}</span>
      </div>

      {/* main card: col-lg-9, x=435, width 900 */}
      <div style={{ position: 'absolute', left: 355, top: 232, width: 870, background: '#FFFFFF', borderRadius: 12, boxSizing: 'border-box', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.075)' }}>
        {/* card header: 85px */}
        <div style={{ height: 85, padding: '0 20px', borderBottom: `1px solid ${LB_PAGE}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: 8, background: '#EAF0FB', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
            <Icon svg={ICON.sort} size={22} color={LB_BLUE} />
          </div>
          <div>
            <div style={{ fontFamily: PJS, fontSize: 16.8, lineHeight: '25.2px', fontWeight: 700, color: LB_INK }}>Barebow Open 20m Men</div>
            <div style={{ fontFamily: INTER, fontSize: 12.8, lineHeight: '19.2px', color: LB_MUTED }}>GARUDA ARCHERY OPEN 2026</div>
          </div>
        </div>

        <div style={{ position: 'relative', width: '100%', height: 73 + 12 * ROW_H }}>
        {/* table header: 73px, bg #F9FAFB, two-line 7m- / 1 */}
        <div style={{ position: 'absolute', left: 0, top: 0, width: 870, height: 73, background: '#F9FAFB', borderBottom: `1px solid ${LB_BORDER}`, boxSizing: 'border-box', padding: '8px 16px' }}>
          <div style={{ ...head, height: 57, left: COLS.pos.left }}>Pos.</div>
          <div style={{ ...head, height: 57, left: COLS.name.left }}>Atlet</div>
          <div style={{ ...head, height: 57, left: COLS.kat.left }}>Kat.</div>
          <div style={{ ...head, height: 57, left: COLS.club.left }}>Negara</div>
          <div style={{ ...head, height: 57, left: COLS.s1.left, width: COLS.s1.w, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', lineHeight: '15px', textAlign: 'center' }}>
            <span>7m-</span>
            <span>1</span>
          </div>
          <div style={{ ...head, height: 57, left: COLS.s2.left, width: COLS.s2.w, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', lineHeight: '15px', textAlign: 'center' }}>
            <span>7m-</span>
            <span>2</span>
          </div>
          <div style={{ ...head, height: 57, left: COLS.total.left, width: COLS.total.w, justifyContent: 'center' }}>Total</div>
          <div style={{ ...head, height: 57, left: COLS.x.left, width: COLS.x.w, justifyContent: 'center' }}>X</div>
          <div style={{ ...head, height: 57, left: COLS.ten.left, width: COLS.ten.w, justifyContent: 'center' }}>10</div>
        </div>

        {/* rows: slide by rank */}
        {ROWS.map((r) => {
          const rank = r.before + (r.after - r.before) * t(f, MOVE, MOVE_END);
          const isMe = r.me === true;
          const total = isMe ? Math.round(t(f, MOVE, MOVE + 22, me.s1, me.s1 + 58)) : r.s1;
          const x = isMe ? (f >= MOVE + 12 ? me.x + 1 : me.x) : r.x;
          const ten = isMe ? (f >= MOVE + 12 ? me.ten + 3 : me.ten) : r.ten;
          return (
            <div key={r.name} style={{ position: 'absolute', left: 0, top: 73 + (rank - 1) * ROW_H, width: 870, height: ROW_H, borderBottom: `1px solid ${LB_PAGE}`, boxSizing: 'border-box' }}>
              <div style={{ ...cell, left: COLS.pos.left, width: COLS.pos.w, color: LB_MUTED }}>{Math.round(rank)}</div>
              <div style={{ ...cell, left: COLS.name.left, width: COLS.name.w, fontWeight: 600, color: LB_NAME, textTransform: 'uppercase' }}>{r.name}</div>
              <div style={{ ...cell, left: COLS.kat.left, width: COLS.kat.w }}>B20.M</div>
              <div style={{ ...cell, left: COLS.club.left, width: COLS.club.w, overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.club}</div>
              <div style={{ ...cell, left: COLS.s1.left, width: COLS.s1.w, justifyContent: 'center' }}>{total}</div>
              <div style={{ ...cell, left: COLS.s2.left, width: COLS.s2.w, justifyContent: 'center' }}>0</div>
              <div style={{ ...cell, left: COLS.total.left, width: COLS.total.w, justifyContent: 'center', color: LB_INK }}>{total}</div>
              <div style={{ ...cell, left: COLS.x.left, width: COLS.x.w, justifyContent: 'center' }}>{x}</div>
              <div style={{ ...cell, left: COLS.ten.left, width: COLS.ten.w, justifyContent: 'center' }}>{ten}</div>
            </div>
          );
        })}

        {/* extra rows below the fold */}
        {[
          ['Putri Lestari', 'Archery Club Bandung Raya', 9, 164, 0, 3],
          ['Hendra Kusuma', 'Busur Nusantara', 10, 150, 0, 2],
          ['Sandi Wijaya', 'Gelora Busur Timur', 11, 147, 1, 1],
          ['Adi Nugraha', 'Sakti Archery Club', 12, 139, 0, 1],
        ].map(([name, club, pos, s1, x, ten]) => (
          <div key={String(name)} style={{ position: 'absolute', left: 0, top: 73 + (Number(pos) - 1) * ROW_H, width: 870, height: ROW_H, borderBottom: `1px solid ${LB_PAGE}`, boxSizing: 'border-box' }}>
            <div style={{ ...cell, left: COLS.pos.left, width: COLS.pos.w }}>{pos}</div>
            <div style={{ ...cell, left: COLS.name.left, width: COLS.name.w, fontWeight: 600, color: LB_NAME, textTransform: 'uppercase' }}>{String(name)}</div>
            <div style={{ ...cell, left: COLS.kat.left, width: COLS.kat.w }}>B20.M</div>
            <div style={{ ...cell, left: COLS.club.left, width: COLS.club.w }}>{String(club)}</div>
            <div style={{ ...cell, left: COLS.s1.left, width: COLS.s1.w, justifyContent: 'center' }}>{s1}</div>
            <div style={{ ...cell, left: COLS.s2.left, width: COLS.s2.w, justifyContent: 'center' }}>0</div>
            <div style={{ ...cell, left: COLS.total.left, width: COLS.total.w, justifyContent: 'center', color: LB_INK }}>{s1}</div>
            <div style={{ ...cell, left: COLS.x.left, width: COLS.x.w, justifyContent: 'center' }}>{x}</div>
            <div style={{ ...cell, left: COLS.ten.left, width: COLS.ten.w, justifyContent: 'center' }}>{ten}</div>
          </div>
        ))}
        </div>
      </div>
    </div>
    </div>
  );
};

/** Hand-drawn pencil loop that hugs the box: same look as the shared Circle but ~2px clearance. */
const PencilLoop: React.FC<{ x: number; y: number; w: number; h: number; start: number; dur?: number; color?: string; width?: number }> = ({ x, y, w, h, start, dur = 18, color = PENCIL, width = 3 }) => {
  const f = useCurrentFrame();
  const p = t(f, start, start + dur, 0, 1, EASE_IN_OUT);
  const cx = x + w / 2;
  const cy = y + h / 2;
  const rx = w / 2 + 8;
  const ry = h / 2 + 2;
  const d = `M ${cx - rx} ${cy + 1}
    C ${cx - rx - 2} ${cy - ry}, ${cx + rx + 2} ${cy - ry - 2}, ${cx + rx + 1} ${cy + 1}
    C ${cx + rx + 3} ${cy + ry + 1}, ${cx - rx - 1} ${cy + ry + 2}, ${cx - rx + 4} ${cy}
    C ${cx - rx + 8} ${cy - ry * 0.5}, ${cx - rx * 0.1} ${cy - ry - 2}, ${cx + rx * 0.2} ${cy - ry - 1}`;
  const len = 2 * Math.PI * Math.max(rx, ry) * 1.25;
  return (
    <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }} width="100%" height="100%">
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
    </svg>
  );
};

const MyArchery: React.FC = () => {
  const f = useCurrentFrame();
  // Fade out reaches full base by the last frame (TOTAL - 1), so frame 0 == last frame exactly.
  const veil = Math.max(1 - t(f, 0, 12), t(f, TOTAL - 12, TOTAL - 1, 0, 1, EASE_IN_OUT));
  // The circle sits on Raka Pratama's row at rank 2 after the move: card top + card header + table head + one row.
  const CARD_X = 355;
  const CARD_W = 870;
  const CARD_Y = 232;
  const rank2Top = LB_Y + (CARD_Y + 85 + 73 + ROW_H) * LB_K;
  return (
    <div style={{ position: 'absolute', inset: 0, background: BASE, overflow: 'hidden' }}>
      <Phone />
      <Leaderboard />
      <PencilLoop x={LB_X + (CARD_X + 16) * LB_K} y={rank2Top} w={(COLS.club.left + COLS.club.w - 16) * LB_K} h={ROW_H * LB_K} start={CIRCLE_AT} color={PENCIL} width={3} />
      <Note x={LB_X + CARD_X * LB_K} y={LB_Y + 800 * LB_K + 22} text="line to leaderboard in seconds" start={NOTE_AT} color={PENCIL} maxWidth={420} />
      <div style={{ position: 'absolute', inset: 0, background: BASE, opacity: veil, pointerEvents: 'none' }} />
    </div>
  );
};

export default MyArchery;

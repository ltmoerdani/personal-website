import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { t, s, loopOut } from '../lib/motion';
import { INTER } from '../lib/fonts';
import { PENCIL, Circle, Note } from '../lib/redline';

export const SECONDS = 11;
const TOTAL = s(SECONDS);
const BASE = '#EEF1F4';

// Scoring app palette (scoring-app styles.css): dark app, zone colours for the keypad.
const APP_BG = '#09090F';
const SURFACE = '#18181F';
const SURFACE_HI = '#21212C';
const SURFACE_VAR = '#2A2A38';
const TXT = '#E8E7F0';
const TXT_DIM = '#9090A8';
const PRIMARY = '#D4001A';
const GOLD = '#FFD000';
const RED = '#E30000';
const BLUE = '#2B5BCC';
const BLACK = '#222222';
const WHITE = '#E8E8E8';

// Leaderboard accent (royal blue).
const ROYAL = '#1F4E9E';
const INK = '#14213D';
const MUTED = '#5B6B82';

// Timeline (frames at 30 fps).
const SAVE = s(4.6);
const MOVE = s(5.0);
const MOVE_END = MOVE + 34;

const KEYS = [
  ['X', '10', '9'],
  ['8', '7', '6'],
  ['5', '4', '3'],
  ['2', '1', 'M'],
];

type Tap = { f: number; key: string; v: number; slot: number; dot: [number, number] };
const TAPS: Tap[] = [
  { f: s(1.2), key: 'X', v: 10, slot: 0, dot: [50.5, 49.5] },
  { f: s(1.67), key: '10', v: 10, slot: 1, dot: [46, 46] },
  { f: s(2.2), key: '10', v: 10, slot: 2, dot: [53.5, 55] },
  { f: s(2.8), key: '9', v: 9, slot: 3, dot: [58, 44] },
  { f: s(3.4), key: '10', v: 10, slot: 4, dot: [44, 56] },
  { f: s(4.0), key: '9', v: 9, slot: 5, dot: [57, 58] },
];

const keyStyle = (k: string): { bg: string; fg: string } => {
  if (['X', '10', '9'].includes(k)) return { bg: GOLD, fg: BLACK };
  if (['8', '7'].includes(k)) return { bg: RED, fg: '#fff' };
  if (['6', '5'].includes(k)) return { bg: BLUE, fg: '#fff' };
  if (['4', '3'].includes(k)) return { bg: BLACK, fg: '#fff' };
  if (['2', '1'].includes(k)) return { bg: WHITE, fg: BLACK };
  return { bg: SURFACE_HI, fg: TXT };
};

const pad = (n: number) => String(n).padStart(2, '0');

/** Press pulse: goes down over 3 frames, back up over 5. */
const press = (f: number, at: number) => t(f, at, at + 3) - t(f, at + 3, at + 8);

const RING_ZONES = [
  { r: 48, fill: '#f7f2df' },
  { r: 42, fill: '#24272b' },
  { r: 36, fill: '#2e78c8' },
  { r: 28, fill: '#d94d4d' },
  { r: 18, fill: '#f8c32b' },
  { r: 5, fill: '#fbe889' },
];

// ---------- Phone: MyArchery scoring screen (device at 110,60; screen 388x848 at 126,76) ----------
const Phone: React.FC = () => {
  const f = useCurrentFrame();
  const total = TAPS.reduce((sum, tp) => sum + Math.round(t(f, tp.f, tp.f + 10, 0, tp.v)), 0);
  const savePress = press(f, SAVE);

  const keyCenter = (k: string) => {
    for (let r = 0; r < KEYS.length; r++)
      for (let c = 0; c < 3; c++)
        if (KEYS[r][c] === k) return { x: 16 + c * 122 + 56, y: 392 + r * 88 + 39 };
    return { x: 0, y: 0 };
  };

  return (
    <div style={{ position: 'absolute', left: 110, top: 60, width: 420, height: 880, borderRadius: 56, background: '#1C1C26' }}>
      <div style={{ position: 'absolute', left: 16, top: 16, width: 388, height: 848, borderRadius: 42, background: APP_BG, overflow: 'hidden', fontFamily: INTER, color: TXT }}>
        {/* header */}
        <div style={{ position: 'absolute', left: 20, top: 26, fontSize: 28, fontWeight: 700, lineHeight: 1.1 }}>Skor Akhir</div>
        <div style={{ position: 'absolute', left: 20, top: 64, fontSize: 18, color: TXT_DIM }}>Barebow Open 15 Meter Men</div>

        {/* end row: 6 arrow slots */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={`empty-${i}`} style={{ position: 'absolute', left: 18 + i * 60, top: 118, width: 52, height: 60, borderRadius: 10, border: `1px dashed ${SURFACE_VAR}`, background: SURFACE, boxSizing: 'border-box' }} />
        ))}
        {TAPS.map((tp) => {
          const st = keyStyle(tp.key);
          const op = t(f, tp.f + 4, tp.f + 10);
          const sc = t(f, tp.f + 4, tp.f + 12, 0.6, 1);
          return (
            <div key={`slot-${tp.slot}`} style={{ position: 'absolute', left: 18 + tp.slot * 60, top: 118, width: 52, height: 60, borderRadius: 10, background: st.bg, color: st.fg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 800, opacity: op, transform: `scale(${sc})` }}>
              {tp.key}
            </div>
          );
        })}

        {/* target with shot dots */}
        <svg width={160} height={160} viewBox="0 0 100 100" style={{ position: 'absolute', left: 18, top: 206 }}>
          <rect width="100" height="100" fill="#14181d" />
          {RING_ZONES.map((z) => <circle key={z.r} cx={50} cy={50} r={z.r} fill={z.fill} stroke="#101418" strokeWidth={0.7} />)}
          {TAPS.map((tp) => (
            <circle key={`dot-${tp.slot}`} cx={tp.dot[0]} cy={tp.dot[1]} r={t(f, tp.f + 6, tp.f + 12, 0, 3.2)} fill="#ffffff" stroke="#101418" strokeWidth={0.7} />
          ))}
        </svg>

        {/* running total */}
        <div style={{ position: 'absolute', left: 200, top: 218, fontSize: 16, color: TXT_DIM, letterSpacing: 1 }}>TOTAL</div>
        <div style={{ position: 'absolute', left: 200, top: 240, fontSize: 84, fontWeight: 700, lineHeight: 1 }}>{total}</div>
        <div style={{ position: 'absolute', left: 200, top: 336, fontSize: 18, color: TXT_DIM }}>{TAPS.filter((tp) => f >= tp.f).length} anak panah</div>

        {/* keypad */}
        {KEYS.map((row, r) =>
          row.map((k, c) => {
            const st = keyStyle(k);
            const pr = TAPS.reduce((a, tp) => (tp.key === k ? Math.max(a, press(f, tp.f)) : a), 0);
            const isWhite = ['2', '1'].includes(k);
            return (
              <div
                key={`${r}-${c}`}
                style={{
                  position: 'absolute',
                  left: 16 + c * 122,
                  top: 392 + r * 88,
                  width: 112,
                  height: 78,
                  borderRadius: 14,
                  background: st.bg,
                  color: st.fg,
                  border: isWhite ? '1px solid #3A3A48' : 'none',
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 30,
                  fontWeight: 800,
                  transform: `scale(${1 - 0.05 * pr})`,
                  filter: pr > 0 ? `brightness(${1 - 0.15 * pr})` : undefined,
                }}
              >
                {k}
              </div>
            );
          })
        )}

        {/* tap rings on the pressed key */}
        {TAPS.map((tp) => {
          const dt = f - tp.f;
          if (dt < 0 || dt > 14) return null;
          const c = keyCenter(tp.key);
          const r = t(f, tp.f, tp.f + 14, 0, 44);
          const op = 1 - t(f, tp.f, tp.f + 14);
          return (
            <div key={`ripple-${tp.slot}`} style={{ position: 'absolute', left: c.x - r, top: c.y - r, width: r * 2, height: r * 2, borderRadius: '50%', border: '2px solid #fff', opacity: op, boxSizing: 'border-box' }} />
          );
        })}

        {/* undo + save */}
        <div style={{ position: 'absolute', left: 16, top: 752, width: 64, height: 64, borderRadius: 14, background: SURFACE_HI, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: f >= TAPS[0].f ? 1 : 0.5 }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={TXT} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
        </div>
        <div style={{ position: 'absolute', left: 90, top: 752, width: 282, height: 64, borderRadius: 14, background: PRIMARY, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 700, transform: `scale(${1 - 0.04 * savePress})` }}>
          Akhiri &amp; Simpan
        </div>
      </div>
    </div>
  );
};

// ---------- Leaderboard: public live-score page (page at 600,60; 880x880) ----------
const PX = 600;
const PY = 60;
const ROW_H = 60;
const TABLE_TOP = 316;
const COLS = { pos: 44, name: 260, kat: 80, club: 206, total: 80, x: 48, ten: 48 };

const ROWS = [
  { name: 'DIMAS ARDIANSYAH', club: 'Padepokan Busur', before: 1, after: 1, total: 301, x: 3, ten: 7 },
  { name: 'BAGAS WIRAWAN', club: 'Klub Panah Cakra', before: 2, after: 3, total: 292, x: 1, ten: 6 },
  { name: 'GALIH SAPUTRA', club: 'Gelora Busur Timur', before: 3, after: 4, total: 261, x: 2, ten: 4 },
  { name: 'RAKA PRATAMA', club: 'Sanggar Garuda', before: 4, after: 2, total: 236, x: 2, ten: 5, me: true },
  { name: 'YOGA SETIAWAN', club: 'Sakti Archery Club', before: 5, after: 5, total: 226, x: 1, ten: 4 },
  { name: 'ILHAM MAULANA', club: 'Wirasatya Archery', before: 6, after: 6, total: 209, x: 0, ten: 3 },
  { name: 'FAJAR NUGROHO', club: 'Harapan Panah', before: 7, after: 7, total: 188, x: 1, ten: 2 },
  { name: 'TEGUH WIBOWO', club: 'Taruna Busur', before: 8, after: 8, total: 171, x: 0, ten: 1 },
];

const Board: React.FC = () => {
  const f = useCurrentFrame();
  const clock = f < MOVE ? `13.02.${pad(46 + Math.floor(f / 30))}` : `13.03.${pad(4 + Math.floor((f - MOVE) / 30))}`;
  const headCell: React.CSSProperties = { color: '#6B7A90', fontSize: 16, fontWeight: 600, letterSpacing: 0.5 };

  return (
    <div style={{ position: 'absolute', left: PX, top: PY, width: 880, height: 880, background: '#fff', borderRadius: 18, border: '1px solid #DDE3EA', boxSizing: 'border-box', overflow: 'hidden', fontFamily: INTER, color: INK }}>
      {/* site header */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: 880, height: 72, borderBottom: '1px solid #E3E8EF', boxSizing: 'border-box' }}>
        <div style={{ position: 'absolute', left: 32, top: 18, fontSize: 28, fontWeight: 800, letterSpacing: -0.5, color: INK }}>myarchery</div>
        <div style={{ position: 'absolute', right: 32, top: 18, border: `2px solid ${ROYAL}`, borderRadius: 8, color: ROYAL, fontSize: 18, fontWeight: 600, padding: '4px 16px' }}>Pelanggan</div>
        <div style={{ position: 'absolute', right: 190, top: 22, fontSize: 18, color: MUTED }}>Indonesia</div>
      </div>

      {/* tabs + live stamp */}
      <div style={{ position: 'absolute', left: 32, top: 104, height: 44, width: 232, background: '#EEF2F8', borderRadius: 12, padding: 4, boxSizing: 'border-box', display: 'flex', gap: 4 }}>
        <div style={{ background: '#fff', color: ROYAL, fontWeight: 700, fontSize: 18, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 124 }}>Kualifikasi</div>
        <div style={{ color: MUTED, fontWeight: 600, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 100 }}>Eliminasi</div>
      </div>
      <div style={{ position: 'absolute', right: 32, top: 113, display: 'flex', alignItems: 'center', gap: 12, fontSize: 18, color: MUTED }}>
        <span style={{ background: RED, color: '#fff', fontSize: 14, fontWeight: 700, letterSpacing: 1, padding: '3px 8px', borderRadius: 5 }}>LIVE</span>
        <span>Diperbarui {clock}</span>
      </div>

      {/* card */}
      <div style={{ position: 'absolute', left: 32, top: 176, width: 816, height: 636, border: '1px solid #E3E8EF', borderRadius: 14, boxSizing: 'border-box', background: '#fff' }} />
      <div style={{ position: 'absolute', left: 56, top: 198, fontSize: 26, fontWeight: 700, color: INK }}>Barebow Open 15 Meter Men</div>
      <div style={{ position: 'absolute', left: 56, top: 236, fontSize: 18, color: MUTED }}>Kejuaraan Panahan Pelajar Nusantara 2026</div>

      {/* table header */}
      <div style={{ position: 'absolute', left: 32, top: 272, width: 816, height: 44, borderBottom: '1px solid #DDE3EA', boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 24px' }}>
        <div style={{ ...headCell, width: COLS.pos, flex: 'none' }}>POS.</div>
        <div style={{ ...headCell, width: COLS.name, flex: 'none' }}>ATLET</div>
        <div style={{ ...headCell, width: COLS.kat, flex: 'none' }}>KAT.</div>
        <div style={{ ...headCell, width: COLS.club, flex: 'none' }}>KLUB</div>
        <div style={{ ...headCell, width: COLS.total, flex: 'none', textAlign: 'right' }}>TOTAL</div>
        <div style={{ ...headCell, width: COLS.x, flex: 'none', textAlign: 'right' }}>X</div>
        <div style={{ ...headCell, width: COLS.ten, flex: 'none', textAlign: 'right' }}>10</div>
      </div>

      {/* rows reorder smoothly by rank */}
      {ROWS.map((r) => {
        const rank = r.before + (r.after - r.before) * t(f, MOVE, MOVE_END);
        const top = TABLE_TOP + (rank - 1) * ROW_H;
        const total = r.me ? Math.round(t(f, MOVE, MOVE + 22, r.total, r.total + 58)) : r.total;
        const x = r.me ? (f >= MOVE + 10 ? 3 : 2) : r.x;
        const ten = r.me ? (f >= MOVE + 10 ? 9 : 5) : r.ten;
        return (
          <div
            key={r.name}
            style={{
              position: 'absolute',
              left: 32,
              top,
              width: 816,
              height: ROW_H,
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              padding: '0 24px',
              background: r.me ? '#EAF0FB' : 'transparent',
              borderLeft: `4px solid ${r.me ? ROYAL : 'transparent'}`,
              paddingLeft: 20,
              borderBottom: '1px solid #EEF1F6',
              fontSize: 18,
            }}
          >
            <div style={{ width: COLS.pos, flex: 'none', fontWeight: 600 }}>{Math.round(rank)}</div>
            <div style={{ width: COLS.name, flex: 'none', fontWeight: 700 }}>{r.name}</div>
            <div style={{ width: COLS.kat, flex: 'none', color: MUTED }}>B15.M</div>
            <div style={{ width: COLS.club, flex: 'none', color: MUTED, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.club}</div>
            <div style={{ width: COLS.total, flex: 'none', textAlign: 'right', fontWeight: 700, fontSize: 22 }}>{total}</div>
            <div style={{ width: COLS.x, flex: 'none', textAlign: 'right' }}>{x}</div>
            <div style={{ width: COLS.ten, flex: 'none', textAlign: 'right' }}>{ten}</div>
          </div>
        );
      })}
    </div>
  );
};

const MyArchery: React.FC = () => {
  const f = useCurrentFrame();
  // Intro: start on the base colour. Outro: fade back to it, so the loop is seamless.
  const veil = Math.max(1 - t(f, 0, 12), loopOut(f, TOTAL));
  return (
    <AbsoluteFill style={{ background: BASE, overflow: 'hidden' }}>
      <Phone />
      <Board />
      {/* Redline: one loop around the moved row, one margin note. */}
      <Circle x={PX + 32} y={PY + TABLE_TOP + ROW_H} w={816} h={ROW_H} start={s(8)} color={PENCIL} />
      <Note x={PX + 56} y={PY + 836} text="seconds, not end of day" start={s(8.7)} />
      <AbsoluteFill style={{ background: BASE, opacity: veil, pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};

export default MyArchery;

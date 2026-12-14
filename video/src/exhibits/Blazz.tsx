import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { DM_SANS } from '../lib/fonts';
import { t, loopOut, rp } from '../lib/motion';
import { Circle, Note, PENCIL } from '../lib/redline';
import { Cursor } from '../lib/Cursor';

export const SECONDS = 10;

// Tokens from src/app/globals.css (light theme) and src/features/chats/components.
const BG = '#f6f9fc'; // --background
const CARD = '#ffffff'; // --card
const INK = '#2a3547'; // --foreground
const HEAD = '#0f172a'; // --heading-color
const BODY = '#475569'; // --body-color
const CAPTION = '#5a6a85'; // --caption-color
const BORDER = '#ebf1f6'; // --border
const PRIMARY = '#1e4db7'; // --primary
const PRIMARY_50 = '#eef3fb'; // --primary-50
const SENT = '#eaeffa'; // --sidebar-accent (outgoing bubble)
const AMBER = '#F59E0B'; // --warning / --accent
const AMBER_TEXT = '#b45309'; // --warning-text
const AMBER_MUTED = 'rgba(245, 158, 11, 0.12)'; // --warning-muted
const CHAT_BG = '#e5ddd5'; // --wa-chat-bg
const TICK = '#00a5f4'; // --wa-link

// Frame map (30 fps, 300 frames total)
const CUSTOMER_IN = 30; // 1.0s  customer message arrives, unread 1 -> 2
const DRAFT_IN = 100; // 3.3s  AI draft card (waiting for approval)
const TYPE_A = 112;
const TYPE_B = 184; // draft finishes typing
const BUTTONS_IN = 186;
const CLICK = 212; // 7.07s cursor presses approve
const SENT_IN = 214;
const TICKS_IN = 226;
const CIRCLE_IN = 225; // 7.5s
const NOTE_IN = 234;

// Canvas geometry: a single white product frame inset 60px on the 1600x1000 canvas.
const FRAME = { x: 60, y: 60, w: 1480, h: 880 };
const LIST = { x: 60, w: 400 };
const THREAD = { x: 460, w: 680 };
const PANEL = { x: 1140, w: 400 };
const BUBBLE_W = 420;
const OUT_X = 700; // absolute left edge of the right-aligned draft / sent bubble
const IN_X = 484;
const CARD_Y = 470;
const CARD_H = 224;
const THREAD_BODY_TOP = FRAME.y + 84; // absolute y of the thread body
const APPROVE = { x: 716, y: 636, w: 196, h: 40 };

const CUSTOMER_TEXT = 'Kak, harga Kopi Gayo 250 gram berapa? Stoknya masih ada?';
const DRAFT_TEXT = `Halo Kak, Kopi Gayo 250 gram ${rp(85000)} per bungkus. Stok masih tersedia 40 bungkus dan bisa kami kirim hari ini ya.`;

const font = { fontFamily: DM_SANS };

/** Text typed in: the full string is laid out (hidden tail) so the card height never shifts. */
const Typed: React.FC<{ text: string; from: number; to: number; style?: React.CSSProperties }> = ({ text, from, to, style }) => {
  const f = useCurrentFrame();
  const n = Math.floor(t(f, from, to, 0, text.length, (v) => v));
  return (
    <div style={{ ...style, whiteSpace: 'pre-wrap' }}>
      <span>{text.slice(0, n)}</span>
      <span style={{ opacity: 0 }}>{text.slice(n)}</span>
    </div>
  );
};

const Avatar: React.FC<{ initials: string; x: number; y: number; size: number }> = ({ initials, x, y, size }) => (
  <div
    style={{
      position: 'absolute', left: x, top: y, width: size, height: size, borderRadius: size / 2,
      background: SENT, color: PRIMARY, display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: Math.round(size * 0.36), fontWeight: 600, ...font,
    }}
  >
    {initials}
  </div>
);

const Ticks: React.FC<{ color: string }> = ({ color }) => (
  <svg width="18" height="12" viewBox="0 0 18 12" style={{ display: 'block' }}>
    <path d="M1 6.5 L4.5 10 L11 2.5" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6 6.5 L9.5 10 L17 2" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Blazz: React.FC = () => {
  const f = useCurrentFrame();

  // Customer message + unread increment
  const inOp = t(f, CUSTOMER_IN, CUSTOMER_IN + 10);
  const inY = t(f, CUSTOMER_IN, CUSTOMER_IN + 12, 10, 0);
  const unread = f >= CUSTOMER_IN ? 2 : 1;

  // AI draft card -> sent bubble
  const cardOp = t(f, DRAFT_IN, DRAFT_IN + 12) * (1 - t(f, SENT_IN, SENT_IN + 4));
  const sentOp = t(f, SENT_IN, SENT_IN + 8);
  const sentShown = f >= SENT_IN;
  const buttonsOp = t(f, BUTTONS_IN, BUTTONS_IN + 10);
  const ticksOp = t(f, TICKS_IN, TICKS_IN + 10);
  const pressed = f >= CLICK && f < CLICK + 5;

  const listPreview = sentShown ? DRAFT_TEXT : f >= CUSTOMER_IN ? CUSTOMER_TEXT : 'Halo kak, buka jam berapa ya?';

  return (
    <AbsoluteFill style={{ background: BG, color: INK, ...font }}>
      {/* The product frame */}
      <div
        style={{
          position: 'absolute', left: FRAME.x, top: FRAME.y, width: FRAME.w, height: FRAME.h,
          background: CARD, border: `1px solid ${BORDER}`, borderRadius: 14, overflow: 'hidden',
        }}
      />

      {/* ---------- Conversation list ---------- */}
      <div style={{ position: 'absolute', left: LIST.x, top: FRAME.y, width: LIST.w, height: FRAME.h, borderRight: `1px solid ${BORDER}` }}>
        {/* search */}
        <div
          style={{
            position: 'absolute', left: 24, top: 22, width: LIST.w - 48, height: 44, borderRadius: 8,
            border: `1px solid ${BORDER}`, background: BG, padding: '0 14px', display: 'flex', alignItems: 'center',
            fontSize: 18, color: CAPTION,
          }}
        >
          Cari nama atau nomor...
        </div>
        {/* filter tabs: real labels from messages/id.json ("All", "Unread") */}
        <div style={{ position: 'absolute', left: 24, top: 82, display: 'flex', gap: 8 }}>
          <div style={{ height: 36, padding: '0 16px', borderRadius: 18, background: PRIMARY, color: '#fff', fontSize: 18, fontWeight: 500, display: 'flex', alignItems: 'center' }}>
            Semua
          </div>
          <div style={{ height: 36, padding: '0 16px', borderRadius: 18, background: BG, color: BODY, fontSize: 18, fontWeight: 500, display: 'flex', alignItems: 'center' }}>
            Belum dibaca
          </div>
        </div>

        {/* rows */}
        {[
          { name: 'Dinda Ayu', ini: 'DA', preview: '', time: '10:42', active: true },
          { name: 'Toko Kopi Sedap', ini: 'TK', preview: 'Oke, pesanan sudah kami terima', time: '09:15' },
          { name: 'Raka Pratama', ini: 'RP', preview: 'Terima kasih kak, sudah diterima', time: 'Kemarin' },
          { name: 'Sari Wulandari', ini: 'SW', preview: 'Mau tanya ongkir ke Medan', time: 'Kemarin' },
          { name: 'Warung Bu Tini', ini: 'BT', preview: 'Stok sambal bawang ada?', time: 'Senin' },
          { name: 'Hendra Saputra', ini: 'HS', preview: 'Oke kak, saya tunggu', time: 'Senin' },
        ].map((r, i) => {
          const y = 130 + i * 92;
          const isDinda = r.active;
          return (
            <div key={r.name} style={{ position: 'absolute', left: 0, top: y, width: LIST.w, height: 92, background: isDinda ? PRIMARY_50 : 'transparent', borderBottom: `1px solid ${BORDER}` }}>
              <Avatar initials={r.ini} x={24} y={22} size={48} />
              <div style={{ position: 'absolute', left: 88, top: 16, width: 220, fontSize: 19, fontWeight: 600, color: HEAD, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {r.name}
              </div>
              <div style={{ position: 'absolute', left: 88, top: 46, width: 230, fontSize: 17, color: CAPTION, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {isDinda ? listPreview : r.preview}
              </div>
              <div style={{ position: 'absolute', right: 24, top: 18, fontSize: 16, color: isDinda ? PRIMARY : CAPTION }}>{r.time}</div>
              {isDinda ? (
                <div style={{ position: 'absolute', right: 24, top: 46, width: 26, height: 26, borderRadius: 13, background: PRIMARY, color: '#fff', fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {unread}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* ---------- Open thread ---------- */}
      <div style={{ position: 'absolute', left: THREAD.x, top: FRAME.y, width: THREAD.w, height: FRAME.h }}>
        {/* header */}
        <div style={{ position: 'absolute', left: 0, top: 0, width: THREAD.w, height: 84, borderBottom: `1px solid ${BORDER}`, background: CARD }}>
          <Avatar initials="DA" x={24} y={20} size={44} />
          <div style={{ position: 'absolute', left: 84, top: 16, fontSize: 20, fontWeight: 600, color: HEAD }}>Dinda Ayu</div>
          <div style={{ position: 'absolute', left: 84, top: 44, fontSize: 17, color: CAPTION }}>+62 812-xxxx-1043</div>
        </div>

        {/* body */}
        <div style={{ position: 'absolute', left: 0, top: 84, width: THREAD.w, height: FRAME.h - 84 - 84, background: CHAT_BG }}>
          {/* older messages */}
          <div style={{ position: 'absolute', left: 24, top: 40, maxWidth: BUBBLE_W, background: CARD, borderRadius: 10, padding: '10px 14px', fontSize: 18, color: INK, lineHeight: 1.4 }}>
            Halo kak, buka jam berapa ya?
          </div>
          <div style={{ position: 'absolute', left: THREAD.w - 24 - BUBBLE_W, top: 116, width: BUBBLE_W, boxSizing: 'border-box', background: SENT, borderRadius: 10, padding: '10px 14px', fontSize: 18, color: INK, lineHeight: 1.4 }}>
            Halo Kak, kami buka jam 08.00 - 21.00 setiap hari.
          </div>

          {/* customer message arriving */}
          <div style={{ position: 'absolute', left: 24, top: 206, maxWidth: BUBBLE_W, opacity: inOp, transform: `translateY(${inY}px)`, background: CARD, borderRadius: 10, padding: '10px 14px', fontSize: 18, color: INK, lineHeight: 1.4 }}>
            {CUSTOMER_TEXT}
            <div style={{ fontSize: 14, color: CAPTION, textAlign: 'right', marginTop: 4 }}>10:42</div>
          </div>

          {/* AI draft: waiting for approval */}
          {f >= DRAFT_IN && f < SENT_IN + 8 ? (
            <div
              style={{
                position: 'absolute', left: OUT_X - THREAD.x, top: CARD_Y - THREAD_BODY_TOP, width: BUBBLE_W, height: CARD_H, boxSizing: 'border-box',
                opacity: cardOp, background: CARD, borderRadius: 12, border: `1.5px solid ${AMBER}`, borderLeft: `5px solid ${AMBER}`,
                padding: '14px 16px',
              }}
            >
              <div style={{ display: 'inline-flex', height: 26, padding: '0 10px', borderRadius: 13, background: AMBER_MUTED, color: AMBER_TEXT, fontSize: 16, fontWeight: 600, alignItems: 'center' }}>
                Menunggu
              </div>
              <Typed
                text={DRAFT_TEXT}
                from={TYPE_A}
                to={TYPE_B}
                style={{ marginTop: 12, fontSize: 18, lineHeight: 1.45, color: BODY, minHeight: 78 }}
              />
              <div style={{ position: 'absolute', left: 16, top: 166, display: 'flex', gap: 8, opacity: buttonsOp }}>
                <div style={{ width: APPROVE.w, height: APPROVE.h, borderRadius: 8, background: pressed ? '#183e94' : PRIMARY, color: '#fff', fontSize: 17, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  ✓ Setujui &amp; Kirim
                </div>
                <div style={{ width: 104, height: APPROVE.h, borderRadius: 8, border: '1px solid rgba(220, 38, 38, 0.35)', color: '#dc2626', fontSize: 17, fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  ✕ Tolak
                </div>
              </div>
            </div>
          ) : null}

          {/* sent bubble (same slot) */}
          {sentShown ? (
            <div
              style={{
                position: 'absolute', left: OUT_X - THREAD.x, top: CARD_Y - THREAD_BODY_TOP, width: BUBBLE_W, boxSizing: 'border-box',
                opacity: sentOp, background: SENT, borderRadius: 12, padding: '12px 16px 10px', fontSize: 18, lineHeight: 1.45, color: INK,
              }}
            >
              {DRAFT_TEXT}
              <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 6, marginTop: 6 }}>
                <span style={{ fontSize: 14, color: CAPTION }}>10:43</span>
                <span style={{ opacity: ticksOp, display: 'flex' }}>
                  <Ticks color={TICK} />
                </span>
              </div>
            </div>
          ) : null}
        </div>

        {/* composer: real placeholder from messages/id.json */}
        <div style={{ position: 'absolute', left: 0, top: FRAME.h - 84, width: THREAD.w, height: 84, background: CARD, borderTop: `1px solid ${BORDER}` }}>
          <div style={{ position: 'absolute', left: 24, top: 18, width: THREAD.w - 48, height: 48, borderRadius: 24, border: `1px solid ${BORDER}`, background: BG, padding: '0 18px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', fontSize: 18, color: CAPTION }}>
            Ketik pesan Anda...
          </div>
        </div>
      </div>

      {/* ---------- Contact details ---------- */}
      <div style={{ position: 'absolute', left: PANEL.x, top: FRAME.y, width: PANEL.w, height: FRAME.h, borderLeft: `1px solid ${BORDER}` }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: PANEL.w, height: 84, borderBottom: `1px solid ${BORDER}`, display: 'flex', alignItems: 'center', padding: '0 24px', boxSizing: 'border-box', fontSize: 20, fontWeight: 600, color: HEAD }}>
          Detail Kontak
        </div>
        <Avatar initials="DA" x={24} y={116} size={72} />
        <div style={{ position: 'absolute', left: 112, top: 130, fontSize: 22, fontWeight: 600, color: HEAD }}>Dinda Ayu</div>
        <div style={{ position: 'absolute', left: 112, top: 164, fontSize: 17, color: CAPTION }}>+62 812-xxxx-1043</div>

        {[
          ['Nama Lengkap', 'Dinda Ayu'],
          ['Kontak', '+62 812-xxxx-1043'],
          ['Kota', 'Bandung'],
          ['Agen Penanggung Jawab', 'Belum ditugaskan'],
        ].map(([k, v], i) => (
          <div key={k} style={{ position: 'absolute', left: 24, right: 24, top: 236 + i * 66, fontSize: 18, borderBottom: `1px solid ${BORDER}`, paddingBottom: 10 }}>
            <div style={{ color: CAPTION }}>{k}</div>
            <div style={{ color: HEAD, fontWeight: 500, marginTop: 2 }}>{v}</div>
          </div>
        ))}

        <div style={{ position: 'absolute', left: 24, right: 24, top: 532 }}>
          <div style={{ fontSize: 18, fontWeight: 600, color: HEAD }}>Catatan</div>
          <div style={{ marginTop: 8, fontSize: 18, lineHeight: 1.45, color: BODY }}>
            Sering pesan Kopi Gayo 250 gram untuk stok kantor.
          </div>
        </div>
      </div>

      {/* ---------- Redline: 1 circle + 1 margin note ---------- */}
      <Circle x={740} y={CARD_Y - 2} w={380} h={130} start={CIRCLE_IN} />
      <Note x={500} y={672} text="a person stays accountable" start={NOTE_IN} size={30} maxWidth={380} color={PENCIL} />

      {/* ---------- Cursor: approve click ---------- */}
      {f >= 140 && f < 262 ? (
        <Cursor
          keys={[
            [140, 1400, 760],
            [196, APPROVE.x + 96, APPROVE.y + 20],
            [CLICK, APPROVE.x + 96, APPROVE.y + 20],
            [238, 1400, 760],
          ]}
          clicks={[CLICK]}
        />
      ) : null}

      {/* Loop: fade out to base colour at the end, fade in from it at the start. */}
      <AbsoluteFill style={{ background: BG, opacity: Math.max(loopOut(f, 299, 12), 1 - t(f, 0, 10)), pointerEvents: 'none', zIndex: 100 }} />
    </AbsoluteFill>
  );
};

export default Blazz;

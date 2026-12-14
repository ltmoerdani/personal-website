import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { INTER, MONO } from '../lib/fonts';
import { t, s, loopOut, W, H } from '../lib/motion';
import { Circle, Note, PENCIL_ON_DARK } from '../lib/redline';
import { Cursor } from '../lib/Cursor';

export const SECONDS = 9;
const TOTAL = s(SECONDS);

// Default Dark Modern palette (VS Code).
const EDITOR = '#1f1f1f';
const SIDE = '#181818';
const BORDER = '#2b2b2b';
const TEXT = '#cccccc';
const DIM = '#8b8b8b';
const GUTTER = '#6e7681';
const SEL = '#04395e';
const HOVER = '#2a2d2e';

// Code colours (Dark Modern token palette).
const C_KW = '#569cd6';
const C_CTL = '#c586c0';
const C_FN = '#dcdcaa';
const C_TY = '#4ec9b0';
const C_STR = '#ce9178';
const C_NUM = '#b5cea8';
const C_TAG = '#569cd6';

const CODE = [
  "import { useState } from 'react';",
  '',
  'type Item = { id: string; price: number; qty: number };',
  '',
  'export function CartSummary({ items }: { items: Item[] }) {',
  "  const [coupon, setCoupon] = useState('');",
  '  const sub = items.reduce((s, i) => s + i.price * i.qty, 0);',
  "  const discount = coupon === 'HEMAT10' ? sub * 0.1 : 0;",
  '  const total = sub - discount;',
  '',
  '  return (',
  '    <section className="summary">',
  '      <p>Subtotal: {sub}</p>',
  '      <p>Total: {total}</p>',
  '      <input onChange={(e) => setCoupon(e.target.value)} />',
  '    </section>',
  '  );',
  '}',
];

const TOKEN = /('[^']*')|\b(import|from|type|export|function|const)\b|\b(return)\b|\b(string|number)\b|(\b\d+(?:\.\d+)?\b)|(<\/?[a-z]+)|\b([A-Za-z_]\w*)(?=\()|\b([A-Z]\w*)\b/g;

/** Tiny highlighter for the fixed snippet above. Returns [text, colour] segments. */
const highlight = (line: string): [string, string][] => {
  const out: [string, string][] = [];
  const re = new RegExp(TOKEN.source, 'g');
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line)) !== null) {
    if (m.index > last) out.push([line.slice(last, m.index), TEXT]);
    const colour =
      m[1] ? C_STR :
      m[2] ? C_KW :
      m[3] ? C_CTL :
      m[4] ? C_TY :
      m[5] ? C_NUM :
      m[6] ? C_TAG :
      m[7] ? C_FN :
      C_TY;
    out.push([m[0], colour]);
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push([line.slice(last), TEXT]);
  return out;
};

const GO_MODELS = ['deepseek-v4-pro', 'kimi-k3', 'glm-5.3', 'qwen3.8-max', 'mimo-v2.5-pro', 'minimax-m3', 'grok-4.6'];
const ZEN_MODELS = ['claude-opus-5', 'claude-sonnet-5', 'gpt-5.5', 'gemini-3.5-flash'];
const PICK = 'glm-5.3';

const linear = (v: number) => v;

const STATUS_METER = (pct: number) => `Go: ${pct}%·62%·75%`;

const OpenCode: React.FC = () => {
  const f = useCurrentFrame();

  // Chat input: typed 0-2s, cleared when the message is sent at 4.9s.
  const typed = 'Refactor this into a hook';
  const typedN = Math.floor(t(f, 8, 62, 0, typed.length, linear));
  const sent = f >= 146;
  const inputText = sent ? '' : typed.slice(0, typedN);
  const showPlaceholder = inputText.length === 0;
  const showCaret = !sent && f >= 8;

  // Model picker: opens 2s, scrolls a little, pick lands at ~4.5s, closes.
  const open = t(f, 60, 72) - t(f, 138, 146);
  const dropShift = t(f, 60, 72, 8, 0);
  const scroll = t(f, 92, 120, 0, 40);
  const pickedHover = f >= 118;
  const picked = f >= 136;

  // Assistant reply streams 5-7s.
  const reply = [
    'Moved the coupon and subtotal logic into useCartSummary().',
    'CartSummary now only renders what the hook returns.',
    'Discount rule sits in one place, testable on its own.',
  ].join('\n');
  const replyN = Math.floor(t(f, 150, 212, 0, reply.length, linear));
  const replyStreaming = f >= 150 && f < 212;
  const userIn = t(f, 146, 156);

  // Status bar meter ticks 27% -> 29% with the reply.
  const pct = Math.round(t(f, 150, 212, 27, 29, linear));

  return (
    <AbsoluteFill style={{ background: EDITOR, width: W, height: H, overflow: 'hidden', fontFamily: INTER, color: TEXT }}>
      {/* Activity bar */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: 48, height: 960, background: SIDE, borderRight: `1px solid ${BORDER}` }} />

      {/* Editor group */}
      <div style={{ position: 'absolute', left: 48, top: 0, width: 852, height: 960 }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 852, height: 40, background: SIDE, borderBottom: `1px solid ${BORDER}` }} />
        <div style={{ position: 'absolute', left: 0, top: 0, width: 220, height: 41, background: EDITOR, borderRight: `1px solid ${BORDER}`, display: 'flex', alignItems: 'center', paddingLeft: 18, fontSize: 18, color: '#ffffff', boxSizing: 'border-box' }}>
          CartSummary.tsx
        </div>
        <div style={{ position: 'absolute', left: 0, top: 52, width: 852 }}>
          {CODE.map((line, i) => (
            <div key={i} style={{ position: 'relative', height: 34, lineHeight: '34px', display: 'flex', whiteSpace: 'pre', fontFamily: MONO, fontSize: 19 }}>
              <span style={{ width: 52, textAlign: 'right', color: GUTTER, flexShrink: 0 }}>{i + 1}</span>
              <span style={{ marginLeft: 26 }}>
                {line === '' ? ' ' : highlight(line).map(([txt, c], j) => (
                  <span key={j} style={{ color: c }}>{txt}</span>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div style={{ position: 'absolute', left: 900, top: 0, width: 1, height: 960, background: BORDER }} />

      {/* Copilot Chat panel */}
      <div style={{ position: 'absolute', left: 901, top: 0, width: 699, height: 960, background: SIDE }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 699, height: 40, borderBottom: `1px solid ${BORDER}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', paddingLeft: 20, fontSize: 18, color: TEXT }}>
          Copilot Chat
        </div>

        {/* User message (after send) */}
        <div style={{ position: 'absolute', left: 20, top: 66, width: 659, boxSizing: 'border-box', padding: '14px 18px', background: EDITOR, border: `1px solid ${BORDER}`, borderRadius: 8, fontSize: 19, opacity: userIn, transform: `translateY(${(1 - userIn) * 8}px)` }}>
          Refactor this into a hook
        </div>

        {/* Assistant reply */}
        <div style={{ position: 'absolute', left: 20, top: 162, width: 640, fontSize: 19, lineHeight: '30px', whiteSpace: 'pre-wrap', color: TEXT }}>
          {reply.slice(0, replyN)}
          {replyStreaming && <span style={{ display: 'inline-block', width: 8, height: 19, background: TEXT, marginLeft: 2, verticalAlign: 'middle' }} />}
        </div>

        {/* Input box */}
        <div style={{ position: 'absolute', left: 29, top: 752, width: 641, height: 138, boxSizing: 'border-box', background: EDITOR, border: `1px solid ${BORDER}`, borderRadius: 8 }}>
          <div style={{ position: 'absolute', left: 22, top: 22, fontSize: 19, color: showPlaceholder ? DIM : TEXT, whiteSpace: 'pre' }}>
            {showPlaceholder ? 'Describe what to build' : inputText}
          </div>
          {showCaret && f < 146 && inputText.length > 0 && (
            <div style={{ position: 'absolute', left: 22 + inputText.length * 9.6 + 2, top: 22, width: 2, height: 24, background: TEXT }} />
          )}
          <div style={{ position: 'absolute', left: 20, top: 82, fontSize: 22, color: DIM, lineHeight: '30px' }}>+</div>
          {/* Model button */}
          <div style={{ position: 'absolute', left: 360, top: 82, width: 150, height: 36, boxSizing: 'border-box', borderRadius: 6, padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: 18, color: picked ? TEXT : DIM, background: pickedHover && open > 0.5 ? HOVER : 'transparent' }}>
            {picked ? PICK : 'Auto'}
          </div>
        </div>

        {/* Model picker dropdown */}
        {open > 0 && (
          <div style={{ position: 'absolute', left: 119, top: 476, width: 420, height: 350, boxSizing: 'border-box', background: '#202020', border: `1px solid #454545`, borderRadius: 6, opacity: open, transform: `translateY(${dropShift}px)` }}>
            <div style={{ position: 'absolute', left: 8, top: 10, width: 402, height: 330, overflow: 'hidden' }}>
              <div style={{ position: 'absolute', left: 0, top: -scroll, width: 402 }}>
                <GroupHeader label="OpenCode Go" />
                {GO_MODELS.map((m) => (
                  <ModelRow key={m} name={m} active={m === PICK && pickedHover} />
                ))}
                <GroupHeader label="OpenCode Zen" />
                {ZEN_MODELS.map((m) => (
                  <ModelRow key={m} name={m} active={false} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Status bar */}
      <div style={{ position: 'absolute', left: 0, top: 960, width: W, height: 40, background: SIDE, borderTop: `1px solid ${BORDER}`, boxSizing: 'border-box', fontSize: 18, color: TEXT }}>
        <div style={{ position: 'absolute', left: 16, top: 0, lineHeight: '40px', whiteSpace: 'pre' }}>main      Ln 5, Col 1      UTF-8</div>
        <div style={{ position: 'absolute', left: 1100, top: 0, lineHeight: '40px' }}>TypeScript React</div>
        <div style={{ position: 'absolute', left: 1290, top: 0, lineHeight: '40px', fontFamily: MONO, fontSize: 18 }}>{STATUS_METER(pct)}</div>
        <div style={{ position: 'absolute', left: 1478, top: 0, lineHeight: '40px' }}>Prettier</div>
      </div>

      {/* Redline layer */}
      <Circle x={1290} y={965} w={164} h={22} start={s(6.5)} dur={18} color={PENCIL_ON_DARK} />
      <Note x={1140} y={900} text="cost you can see" start={s(6.67)} color={PENCIL_ON_DARK} size={30} maxWidth={300} />

      {/* Cursor: 0-2s rest, clicks the model button, scrolls the list, picks glm-5.3 */}
      <Cursor
        dark
        keys={[
          [0, 1200, 380],
          [60, 1345, 852],
          [66, 1345, 852],
          [84, 1210, 600],
          [120, 1210, 600],
          [134, 1215, 580],
          [146, 1215, 580],
          [170, 1215, 700],
          [200, 1200, 380],
          [TOTAL, 1200, 380],
        ]}
        clicks={[66, 136]}
      />

      {/* Loop fade back to frame-0 state */}
      <AbsoluteFill style={{ background: EDITOR, opacity: loopOut(f, TOTAL), pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};

const GroupHeader: React.FC<{ label: string }> = ({ label }) => (
  <div style={{ height: 34, lineHeight: '34px', paddingLeft: 14, fontSize: 18, fontWeight: 600, color: DIM }}>{label}</div>
);

const ModelRow: React.FC<{ name: string; active: boolean }> = ({ name, active }) => (
  <div style={{ height: 40, lineHeight: '40px', paddingLeft: 14, fontSize: 18, color: TEXT, background: active ? SEL : 'transparent' }}>{name}</div>
);

export default OpenCode;

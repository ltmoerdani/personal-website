import React, { useEffect, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion';
import { AppFrame, toCanvas } from '../lib/AppFrame';
import { t, s, path, EASE_IN_OUT, W } from '../lib/motion';
import { Note, PENCIL_ON_DARK } from '../lib/redline';

export const SECONDS = 10;
const TOTAL = s(SECONDS);
const LOOP_A = TOTAL - 13; // crossfade back to frame 0 starts here
const LOOP_B = TOTAL - 1; // ... and is exactly frame 0 on the last frame

// Dark Modern (VS Code 1.150 theme-defaults/dark_modern.json, dark_plus.json tokens).
const BG = '#1f1f1f'; // editor.background
const SIDE = '#181818'; // sideBar / activityBar / statusBar / titleBar
const BORDER = '#2b2b2b';
const FG = '#cccccc';
const DIM = '#9d9d9d'; // descriptionForeground
const PH = '#989898'; // input.placeholderForeground
const LINK = '#4daafc'; // textLink.foreground
const FOCUS = '#0078d4'; // focusBorder
const HOVER = '#2a2d2e'; // list.hoverBackground
const INPUT = '#313131'; // input.background
const INPUT_BORDER = '#3c3c3c';
const WIDGET = '#202020'; // editorWidget.background
const WIDGET_BORDER = '#454545';
const LINE_NO = '#6e7681';
const TOKEN = { key: '#9cdcfe', str: '#ce9178', num: '#b5cea8', bool: '#569cd6', com: '#6a9955', text: '#cccccc' };

const UI = '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif';
const MONO = '"SF Mono", Menlo, Monaco, monospace';

// Codicon code points (codicon.ttf cmap, see $S/refs/opencode/vscode/codicon_map.json).
const CP = {
  files: 0xeaf0, search: 0xea6d, scm: 0xea68, debug: 0xeb91, extensions: 0xeae6,
  account: 0xeb99, gear: 0xeaf8, settingsGear: 0xeb51, copilot: 0xec1e, close: 0xea76, add: 0xea60,
  chevronDown: 0xeab4, arrowUp: 0xeaa1, shield: 0xeb53, check: 0xeab2, checkAll: 0xebb1,
  bell: 0xeaa2, vm: 0xea7a, sliders: 0xeb52, agent: 0xec67, braces: 0xeb0f,
  split: 0xeb56, ellipsis: 0xea7c, keyboardTab: 0xec3c,
};
const SETI_YAML = 0xe0a7; // seti.woff glyph for yaml (vs-seti-icon-theme.json _yml)
const SETI_YAML_COLOR = '#a074c4';

// Model ids from the extension's fallback catalogue (src/provider/definitions.ts, Go list, in order).
const GO_IDS = [
  'beam-free', 'claude-haiku-5-5', 'deepseek-v4-pro', 'deepseek-v4.1-flash', 'gemini-4-argon', 'glm-5.1', 'glm-5.2', 'glm-5.3',
  'glm-5.3-flash', 'gpt-5.6-luna', 'gpt-6-luna', 'grok-4.6', 'grok-4.7', 'hy3', 'hy4-preview', 'iceman-contributor-free',
  'kimi-k2.6', 'kimi-k2.7-code', 'kimi-k3', 'kimi-k3.1-pro', 'longcat-2.0', 'mimo-v2.5', 'mimo-v2.5-pro', 'mimo-v2.6-flash',
  'mimo-v2.6-pro', 'minimax-m2.5', 'minimax-m2.7', 'minimax-m3', 'minimax-m3.1-flash', 'muse-spark-1.2-contributor',
  'muse-spark-1.3-contributor', 'omen-alpha', 'qwen3.6-plus', 'qwen3.7-max', 'qwen3.7-plus', 'qwen3.8-flash', 'qwen3.8-max', 'step-5-preview',
];

/** Port of formatModelName() in src/models/modelNames.ts. */
const formatModelName = (modelId: string): string => {
  const parts = modelId.split('-');
  const out: string[] = [];
  for (let i = 0; i < parts.length; i += 1) {
    const part = parts[i];
    if (/^\d+$/.test(part) && /^\d+$/.test(parts[i + 1] ?? '')) {
      const v = [part];
      while (/^\d+$/.test(parts[i + 1] ?? '')) {
        v.push(parts[i + 1]);
        i += 1;
      }
      out.push(v.join('.'));
      continue;
    }
    out.push(part);
  }
  return out.map((p) => (p.toUpperCase() === p ? p : p.charAt(0).toUpperCase() + p.slice(1))).join(' ');
};

const PICKED = 'mimo-v2.5';
const PICKED_NAME = `OpenCode Go / ${formatModelName(PICKED)}`;
const MIMO_IDX = GO_IDS.indexOf(PICKED);

// Row geometry inside the picker list (app px). Separator 7, row 22, group header 18.
const ROW = 22;
const GO_HEADER_Y = 267;
const goRowY = (k: number) => GO_HEADER_Y + ROW * k;
const SCROLL_TO = goRowY(MIMO_IDX) - 180;

const PROMPT = 'Add a per-client limit to the coupon endpoint.';
const REPLY = 'Added a limit of 5 requests per minute per cart, keyed by session id.';

const CODE_LINES = [
  '# Coupon rules for checkout. Source of truth for the API.',
  'spec: checkout-coupons',
  'version: 0.3.0',
  'owner: payments-core',
  '',
  'entities:',
  '  Coupon:',
  '    code: string',
  '    percent_off: number',
  '    expires_at: datetime',
  '    max_redemptions: 100',
  '',
  'rules:',
  '  - id: single-use-per-cart',
  '    when: cart.coupons.length > 0',
  '    then: reject',
  '  - id: minimum-subtotal',
  '    when: cart.subtotal < 50000',
  '    then: reject',
  '    message: "Minimal belanja Rp 50.000"',
  '  - id: rate-limit',
  '    scope: client',
  '    limit: 5',
  '    window: 1m',
];

/** Colours YAML tokens with the Dark Modern scopes (keys, strings, numbers, booleans, comments). */
const highlightYaml = (line: string): React.ReactNode => {
  if (line.trim().startsWith('#')) return <span style={{ color: TOKEN.com }}>{line}</span>;
  const m = /^(\s*)(- )?([A-Za-z_][\w-]*)(:)(.*)$/.exec(line);
  if (!m) return <span style={{ color: TOKEN.text }}>{line}</span>;
  const [, indent, dash, key, colon, rest] = m;
  const v = rest.trim();
  let vc = TOKEN.text;
  if (v.startsWith('"')) vc = TOKEN.str;
  else if (/^\d+$/.test(v)) vc = TOKEN.num;
  else if (v === 'true' || v === 'false') vc = TOKEN.bool;
  return (
    <>
      <span style={{ color: TOKEN.text }}>{indent}{dash ?? ''}</span>
      <span style={{ color: TOKEN.key }}>{key}</span>
      <span style={{ color: TOKEN.text }}>{colon}</span>
      <span style={{ color: vc }}>{rest}</span>
    </>
  );
};

/** Codicon glyph by code point. The font is registered in the root component. */
const Cod: React.FC<{ cp: number; size?: number; color?: string; style?: React.CSSProperties }> = ({ cp, size = 16, color = FG, style }) => (
  <span style={{ fontFamily: 'codicon', fontSize: size, lineHeight: `${size}px`, width: size, height: size, color, display: 'inline-block', textAlign: 'center', flex: 'none', ...style }}>
    {String.fromCodePoint(cp)}
  </span>
);

const YamlIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <span style={{ fontFamily: 'seti', fontSize: size, lineHeight: `${size}px`, width: size, color: SETI_YAML_COLOR, flex: 'none' }}>
    {String.fromCharCode(SETI_YAML)}
  </span>
);

const Divider: React.FC<{ x: number }> = ({ x }) => (
  <div style={{ position: 'absolute', left: x, top: 3, width: 1, height: 18, background: INPUT_BORDER }} />
);

/** One picker row: check column, label, optional grey detail or link text on the right. */
const Row: React.FC<{ label: string; hovered?: boolean; checked?: boolean; detail?: string; upgrade?: boolean; dim?: boolean; tag?: string }> = ({ label, hovered, checked, detail, upgrade, dim, tag }) => (
  <div style={{ height: ROW, lineHeight: `${ROW}px`, display: 'flex', alignItems: 'center', padding: '0 10px 0 6px', background: hovered ? HOVER : 'transparent', color: dim ? '#6e6e6e' : FG, fontSize: 13, whiteSpace: 'nowrap' }}>
    <span style={{ width: 16, flex: 'none', display: 'flex' }}>{checked && <Cod cp={CP.check} size={14} />}</span>
    <span style={{ flex: 'none' }}>{label}</span>
    {tag && <span style={{ marginLeft: 8, color: DIM, fontSize: 12 }}>{tag}</span>}
    <span style={{ flex: 1 }} />
    {detail && <span style={{ color: DIM, fontSize: 12 }}>{detail}</span>}
    {upgrade && <span style={{ color: LINK, fontSize: 12 }}>Upgrade</span>}
    {hovered && <span style={{ marginLeft: 10, display: 'flex' }}><Cod cp={CP.keyboardTab} size={14} color={DIM} /></span>}
  </div>
);

const Sep: React.FC = () => <div style={{ height: 7, position: 'relative' }}><div style={{ position: 'absolute', left: 0, right: 0, top: 3, height: 1, background: BORDER }} /></div>;
const GroupHeader: React.FC<{ label: string }> = ({ label }) => (
  <div style={{ height: 18, lineHeight: '18px', padding: '0 10px 0 8px', fontSize: 11, color: DIM }}>{label}</div>
);

/** Hover card for a model: the extension's tooltip, values from the README capture of the same card. */
const HoverCard: React.FC = () => (
  <div style={{ width: 262, boxSizing: 'border-box', padding: '10px 12px', background: WIDGET, border: `1px solid ${WIDGET_BORDER}`, borderRadius: 4, fontSize: 13, lineHeight: '18px', color: FG }}>
    <div style={{ fontWeight: 600 }}>OpenCode Go / {formatModelName(PICKED)}</div>
    <div style={{ marginTop: 4 }}>OpenCode Go model: {PICKED}</div>
    <div style={{ color: DIM }}>Image · Video · Audio</div>
    <div style={{ height: 1, background: BORDER, margin: '8px 0' }} />
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ fontWeight: 600 }}>Cost (per 1M tokens)</span>
      <span style={{ border: `1px solid ${WIDGET_BORDER}`, borderRadius: 10, padding: '0 7px', fontSize: 11, lineHeight: '16px' }}>Low cost</span>
    </div>
    <div style={{ marginTop: 4 }}>Input: 14 credits</div>
    <div>Cached input: 0 credits</div>
    <div>Output: 28 credits</div>
    <div style={{ fontWeight: 600, marginTop: 8 }}>Max context</div>
    <div>1M</div>
    <div style={{ height: 1, background: BORDER, margin: '8px 0' }} />
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ fontWeight: 600 }}>Configurable:</span>
      <span style={{ border: `1px solid ${WIDGET_BORDER}`, borderRadius: 10, padding: '0 7px', fontSize: 11, lineHeight: '16px' }}>Thinking Effort</span>
    </div>
  </div>
);

// Status bar right-group widths (app px), laid out from the right edge in VS Code's order.
const RIGHT_W = { usage: 198, meter: 134, json: 108, prettier: 96, bell: 32 };
const rightX = (order: (keyof typeof RIGHT_W)[]) => {
  let x = 1280 - 6;
  const out = {} as Record<keyof typeof RIGHT_W, { x: number; w: number }>;
  for (const k of [...order].reverse()) {
    x -= RIGHT_W[k];
    out[k] = { x, w: RIGHT_W[k] };
  }
  return out;
};
const STATUS = rightX(['usage', 'meter', 'json', 'prettier', 'bell']);

/** The whole VS Code window at 1280x800 app px. Pure function of the frame. */
const Screen: React.FC<{ f: number }> = ({ f }) => {
  // Picker: opens 60-70, closes 174-182. Mimo V2.5 hovered 104-172, picked at 172.
  const pickerOpen = t(f, 60, 70) - t(f, 174, 182);
  const pickerLift = t(f, 60, 70, 6, 0);
  const listScroll = t(f, 76, 108, 0, SCROLL_TO);
  const pillOpen = pickerOpen > 0.5 && f < 174;
  const picked = f >= 176;
  const hoverMimo = f >= 104 && f < 172;
  const cardOpacity = t(f, 116, 126) - t(f, 172, 178);

  // Prompt typed 184-200, sent 202. Bubble 204-210, reply streams 206-238.
  const typedN = Math.floor(t(f, 184, 200, 0, PROMPT.length, (v) => v));
  const sent = f >= 202;
  const composerText = sent ? '' : PROMPT.slice(0, typedN);
  const bubbleIn = t(f, 204, 210);
  const replyN = Math.floor(t(f, 206, 238, 0, REPLY.length, (v) => v));
  const streaming = f >= 206 && f < 238;

  // Usage: completion tokens 29 -> 118, Go plan meters tick up. Prompt stays at 21k.
  const completion = Math.round(t(f, 204, 238, 29, 118, (v) => v));
  const usageText = `OpenCode Go 21k→${completion} (21k) tok`;
  const meterS = t(f, 204, 238, 0.4, 0.7, (v) => v).toFixed(1);
  const meterW = t(f, 204, 238, 0.2, 0.3, (v) => v).toFixed(1);
  const meterM = '0.1';
  const meterText = `Go: ${meterS}%·${meterW}%·${meterM}%`;

  const goRows = GO_IDS.map((id) => ({ id, name: formatModelName(id) }));
  const goHoverRow = hoverMimo ? MIMO_IDX : -1;

  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1280, height: 800, background: SIDE, fontFamily: UI, color: FG }}>
      {/* Activity bar: real codicons, Explorer active (2px focus border on the left) */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: 48, height: 778, background: SIDE, borderRight: `1px solid ${BORDER}`, boxSizing: 'border-box' }}>
        {[CP.files, CP.search, CP.scm, CP.debug, CP.extensions].map((cp, i) => (
          <div key={cp} style={{ position: 'absolute', left: 0, top: i * 48, width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {i === 0 && <div style={{ position: 'absolute', left: 0, top: 0, width: 2, height: 48, background: FOCUS }} />}
            <Cod cp={cp} size={24} color={i === 0 ? '#d7d7d7' : '#868686'} />
          </div>
        ))}
        <div style={{ position: 'absolute', left: 0, top: 682, width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Cod cp={CP.account} size={24} color="#868686" />
        </div>
        <div style={{ position: 'absolute', left: 0, top: 730, width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Cod cp={CP.gear} size={24} color="#868686" />
        </div>
      </div>

      {/* Editor group */}
      <div style={{ position: 'absolute', left: 49, top: 0, width: 690, height: 778, background: BG, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 690, height: 35, background: SIDE, borderBottom: `1px solid ${BORDER}`, boxSizing: 'border-box' }} />
        <div style={{ position: 'absolute', left: 0, top: 0, width: 170, height: 36, background: BG, borderTop: `1px solid ${FOCUS}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 6, padding: '0 8px 0 10px', fontSize: 13, color: '#ffffff', whiteSpace: 'nowrap' }}>
          <YamlIcon size={16} />
          <span>index.spec.yaml</span>
          <span style={{ flex: 1 }} />
          <Cod cp={CP.close} size={16} color={FG} />
        </div>
        {CODE_LINES.map((line, i) => (
          <div key={i} style={{ position: 'absolute', left: 0, top: 40 + i * 19, width: 690, height: 19, lineHeight: '19px', fontFamily: MONO, fontSize: 14, whiteSpace: 'pre', display: 'flex' }}>
            <span style={{ width: 40, textAlign: 'right', color: i === 0 ? FG : LINE_NO, flex: 'none' }}>{i + 1}</span>
            <span style={{ marginLeft: 20 }}>{line === '' ? ' ' : highlightYaml(line)}</span>
          </div>
        ))}
        {/* Editor actions in the tab strip (real VS Code actions) */}
        <div style={{ position: 'absolute', right: 8, top: 9, display: 'flex', gap: 10 }}>
          <Cod cp={CP.split} size={16} color="#cccccc" />
          <Cod cp={CP.ellipsis} size={16} color="#cccccc" />
        </div>
      </div>

      {/* Chat (secondary side bar) */}
      <div style={{ position: 'absolute', left: 739, top: 0, width: 541, height: 778, background: SIDE, borderLeft: `1px solid ${BORDER}`, boxSizing: 'border-box' }} />

      {/* Request and reply, after send */}
      <div style={{ position: 'absolute', left: 752, top: 132, width: 516, boxSizing: 'border-box', padding: '8px 10px', background: HOVER, borderRadius: 4, fontSize: 13, lineHeight: '20px', opacity: bubbleIn, transform: `translateY(${(1 - bubbleIn) * 6}px)` }}>
        {PROMPT}
      </div>
      {replyN > 0 && (
        <div style={{ position: 'absolute', left: 752, top: 190, width: 16, height: 16, display: 'flex' }}>
          <Cod cp={CP.copilot} size={16} color={DIM} />
        </div>
      )}
      <div style={{ position: 'absolute', left: 776, top: 190, width: 476, fontSize: 13, lineHeight: '20px', color: FG }}>
        {REPLY.slice(0, replyN)}
        {streaming && <span style={{ display: 'inline-block', width: 7, height: 15, background: FG, marginLeft: 2, verticalAlign: 'middle' }} />}
      </div>

      {/* Tip banner, its own rounded box above the composer */}
      <div style={{ position: 'absolute', left: 750, top: 566, width: 520, height: 34, boxSizing: 'border-box', border: `1px solid ${BORDER}`, borderRadius: 6, background: BG, padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: 12, color: DIM, whiteSpace: 'nowrap' }}>
        <span style={{ fontWeight: 600, marginRight: 4 }}>Tip:</span>
        <span>Try the</span>
        <span style={{ color: LINK, margin: '0 4px' }}>Plan agent</span>
        <span>to research and plan before implementing changes.</span>
      </div>
      {/* Composer input, focused (blue border) */}
      <div style={{ position: 'absolute', left: 750, top: 606, width: 520, height: 140, boxSizing: 'border-box', border: `1px solid ${FOCUS}`, borderRadius: 6, background: INPUT, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 8, top: 8, display: 'flex', alignItems: 'center', gap: 5, height: 22, boxSizing: 'border-box', border: `1px dashed ${WIDGET_BORDER}`, borderRadius: 3, padding: '0 6px', fontSize: 13, fontStyle: 'italic', color: FG }}>
          <Cod cp={CP.add} size={14} color={DIM} />
          <YamlIcon size={14} />
          <span>index.spec.yaml</span>
        </div>
        <div style={{ position: 'absolute', left: 12, top: 40, fontSize: 13, lineHeight: '18px', color: composerText ? FG : PH, whiteSpace: 'pre' }}>
          {composerText || 'Describe what to build'}
        </div>
        {/* Toolbar: add | agent | model pill | sliders ... send */}
        <div style={{ position: 'absolute', left: 8, top: 106, height: 24, display: 'flex', alignItems: 'center', gap: 0 }}>
          <div style={{ width: 22, display: 'flex', justifyContent: 'center' }}><Cod cp={CP.add} size={16} color={FG} /></div>
          <div style={{ width: 16, height: 24, position: 'relative' }}><Divider x={0} /></div>
          <div style={{ width: 24, display: 'flex', justifyContent: 'center' }}><Cod cp={CP.agent} size={16} color={FG} /></div>
          <div style={{ width: 16, height: 24, position: 'relative' }}><Divider x={0} /></div>
          <div style={{ height: 22, lineHeight: '22px', padding: '0 6px', borderRadius: 4, fontSize: 13, background: pillOpen ? HOVER : 'transparent', whiteSpace: 'nowrap' }}>
            {picked ? PICKED_NAME : 'Auto'}
          </div>
          <div style={{ width: 16, height: 24, position: 'relative', marginLeft: 6 }}><Divider x={0} /></div>
          <div style={{ width: 26, display: 'flex', justifyContent: 'center' }}><Cod cp={CP.sliders} size={16} color={FG} /></div>
        </div>
        <div style={{ position: 'absolute', right: 10, top: 106, width: 16, height: 24, display: 'flex', alignItems: 'center' }}>
          <Cod cp={CP.arrowUp} size={16} color={DIM} />
        </div>
      </div>
      {/* Footer under the composer */}
      <div style={{ position: 'absolute', left: 752, top: 756, height: 20, display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: FG, whiteSpace: 'nowrap' }}>
        <Cod cp={CP.vm} size={14} color={FG} />
        <span>Local</span>
        <span style={{ color: INPUT_BORDER, margin: '0 4px' }}>|</span>
        <Cod cp={CP.shield} size={14} color={FG} />
        <span>Default Approvals</span>
      </div>

      {/* Model picker, opened from the Auto pill */}
      {pickerOpen > 0 && (
        <div style={{ position: 'absolute', left: 752, top: 130, width: 520, height: 438, boxSizing: 'border-box', background: WIDGET, border: `1px solid ${WIDGET_BORDER}`, borderRadius: 6, opacity: pickerOpen, transform: `translateY(${pickerLift}px)`, overflow: 'hidden', boxShadow: '0 4px 14px rgba(0,0,0,0.45)' }}>
          <div style={{ height: 35, boxSizing: 'border-box', padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: 13, color: PH, borderBottom: `1px solid ${BORDER}` }}>Search models</div>
          <div style={{ position: 'absolute', left: 0, top: 36, width: 518, height: 400, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 0, top: -listScroll, width: 518, paddingTop: 4 }}>
              <Row label="Auto" checked={!picked} />
              <Sep />
              <Row label="Claude Haiku 4.5" tag="Copilot" />
              <Row label="OpenCode Go / Deepseek V4.1 Flash" detail="OpenCode Go" />
              <Row label="OpenCode Go / Deepseek V4 Pro" detail="OpenCode Go" />
              <Row label="Claude Sonnet 4.6" upgrade dim />
              <Row label="GPT-5.5" upgrade dim />
              <Sep />
              <div style={{ height: ROW, lineHeight: `${ROW}px`, display: 'flex', alignItems: 'center', padding: '0 10px 0 6px', fontSize: 13 }}>
                <Cod cp={CP.chevronDown} size={14} color={FG} />
                <span style={{ marginLeft: 6 }}>Other Models</span>
                <span style={{ flex: 1 }} />
                <Cod cp={CP.settingsGear} size={14} color={DIM} />
              </div>
              <GroupHeader label="Copilot" />
              <Row label="GPT-5 mini" />
              <Row label="MAI-Code-1-Flash" />
              <Row label="Raptor mini (Preview)" />
              <GroupHeader label="OpenCode Go" />
              {goRows.map((r, k) => (
                <Row key={r.id} label={`OpenCode Go / ${r.name}`} hovered={k === goHoverRow} checked={picked && r.id === PICKED} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Hover card for the hovered Go model (left of the picker) */}
      {cardOpacity > 0 && pickerOpen > 0 && (
        <div style={{ position: 'absolute', left: 492, top: 296, opacity: cardOpacity }}>
          <HoverCard />
        </div>
      )}

      {/* Status bar: Dark Modern #181818, 12px, real items and order */}
      <div style={{ position: 'absolute', left: 0, top: 778, width: 1280, height: 22, background: SIDE, borderTop: `1px solid ${BORDER}`, boxSizing: 'border-box', fontSize: 12, color: FG, whiteSpace: 'nowrap' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, height: 21, display: 'flex', alignItems: 'center', gap: 6, padding: '0 8px' }}>
          <Cod cp={CP.braces} size={14} color={FG} />
          <span>YAML</span>
        </div>
        <div style={{ position: 'absolute', left: 88, top: 0, height: 21, display: 'flex', alignItems: 'center', padding: '0 6px' }}>
          <Cod cp={CP.copilot} size={14} color={FG} />
        </div>
        <div style={{ position: 'absolute', left: STATUS.usage.x, top: 0, width: STATUS.usage.w, height: 21, lineHeight: '21px', textAlign: 'center' }}>{usageText}</div>
        <div style={{ position: 'absolute', left: STATUS.meter.x, top: 0, width: STATUS.meter.w, height: 21, lineHeight: '21px', textAlign: 'center' }}>{meterText}</div>
        <div style={{ position: 'absolute', left: STATUS.json.x, top: 0, width: STATUS.json.w, height: 21, lineHeight: '21px', textAlign: 'center' }}>No JSON Schema</div>
        <div style={{ position: 'absolute', left: STATUS.prettier.x, top: 0, width: STATUS.prettier.w, height: 21, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
          <Cod cp={CP.checkAll} size={14} color={FG} />
          <span>Prettier</span>
        </div>
        <div style={{ position: 'absolute', left: STATUS.bell.x, top: 0, width: STATUS.bell.w, height: 21, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Cod cp={CP.bell} size={14} color={FG} />
        </div>
      </div>
    </div>
  );
};

const Pointer: React.FC<{ x: number; y: number; pressed: boolean }> = ({ x, y, pressed }) => (
  <div style={{ position: 'absolute', left: x, top: y, transform: `scale(${pressed ? 0.86 : 1})`, transformOrigin: '4px 4px', zIndex: 50 }}>
    <svg width="30" height="36" viewBox="0 0 30 36">
      <path d="M3 2 L3 28 L10 21 L15 33 L20 31 L15 19 L25 19 Z" fill="#fff" stroke="#111" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  </div>
);

// Pointer keys in canvas px (app px * 1.25). Rest -> pill (click 60) -> Mimo V2.5 row (hover, click 172) -> rest.
const POINTER_KEYS: [number, number, number][] = [
  [0, 1170, 700], [36, 1170, 700], [52, 1075, 905], [60, 1075, 905], [80, 1125, 600],
  [104, 1125, 446], [168, 1125, 446], [172, 1125, 446], [184, 1170, 700], [TOTAL, 1170, 700],
];
const CLICKS = [60, 172];

const OpenCode: React.FC = () => {
  const f = useCurrentFrame();
  const [handle] = useState(() => delayRender('opencode icon fonts'));
  useEffect(() => {
    const load = (family: string, file: string) => {
      const face = new FontFace(family, `url(${staticFile(file)})`);
      return face.load().then((loaded) => {
        (document.fonts as unknown as { add(face: FontFace): void }).add(loaded);
      });
    };
    Promise.all([load('codicon', 'opencode/codicon.ttf'), load('seti', 'opencode/seti.woff')])
      .then(() => continueRender(handle))
      .catch((err) => {
        throw err;
      });
  }, [handle]);

  // Loop: from LOOP_A the whole window dissolves to the frame-0 state, so the last frame equals frame 0.
  const xf = t(f, LOOP_A, LOOP_B, 0, 1, EASE_IN_OUT);
  const pointer = path(f, POINTER_KEYS);
  const pressed = CLICKS.some((c) => f >= c && f < c + 5);

// Redline: underline the usage item in the status bar; note in the empty editor margin.
/**
 * Pencil underline under the status-bar usage item. The item is one line of 12px text in a
 * 28px bar (glyphs end at canvas y ~992), so a ring would cross the glyphs; this draws a
 * hand-drawn double stroke at canvas y 996.4 / 998, x 876-1118, with a slight overshoot at
 * each end, fully inside the bar and clear of the text.
 */
const UsageUnderline: React.FC<{ start: number; color: string }> = ({ start, color }) => {
  const f = useCurrentFrame();
  const p = t(f, start, start + 18, 0, 1, EASE_IN_OUT);
  const d1 = 'M 878 996.4 C 940 995.4, 1050 995.7, 1116 996.1';
  const d2 = 'M 880 998 C 960 997.4, 1060 997.6, 1114 997.9';
  const len1 = 240, len2 = 236;
  return (
    <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }} width="100%" height="100%">
      <path d={d1} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeDasharray={len1} strokeDashoffset={len1 * (1 - p)} />
      <path d={d2} fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeDasharray={len2} strokeDashoffset={len2 * (1 - Math.max(0, (p - 0.12) / 0.88))} />
    </svg>
  );
};

  return (
    <AbsoluteFill style={{ background: SIDE, width: W, overflow: 'hidden' }}>
      <AppFrame background={SIDE} fontFamily={UI} color={FG}>
        <Screen f={f} />
      </AppFrame>
      {xf > 0 && (
        <AbsoluteFill style={{ opacity: xf }}>
          <AppFrame background={SIDE} fontFamily={UI} color={FG}>
            <Screen f={0} />
          </AppFrame>
        </AbsoluteFill>
      )}
      <div style={{ position: 'absolute', inset: 0, opacity: 1 - xf, pointerEvents: 'none' }}>
        <UsageUnderline start={s(8.0)} color={PENCIL_ON_DARK} />
        <Note x={700} y={600} text={"usage visible,\nper model"} start={s(7.13)} color={PENCIL_ON_DARK} size={26} maxWidth={200} />
      </div>
      <Pointer x={pointer.x} y={pointer.y} pressed={pressed} />
    </AbsoluteFill>
  );
};

export default OpenCode;

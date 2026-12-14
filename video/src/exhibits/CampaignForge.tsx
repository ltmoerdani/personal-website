import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { INTER, MONO } from '../lib/fonts';
import { t, pop, s, loopOut } from '../lib/motion';
import { Circle, Note, PENCIL_ON_DARK } from '../lib/redline';
import { Cursor } from '../lib/Cursor';

export const SECONDS = 10;

// Source tokens: CampaignForge src/app/globals.css
const BG = '#0a0a0a';
const SURFACE = '#141414';
const SURF2 = '#1c1c1c';
const BORDER = '#262626';
const BORDER2 = '#2e2e2e';
const TEXT = '#fafafa';
const MUTED = '#a3a3a3';
const DIM = '#525252';
const ACCENT = '#10b981';
const ACCENT_BG = 'rgba(16, 185, 129, 0.15)';

// Fictional brief values (the product is a standing desk)
const PRODUCT = 'Ergonomic standing desk';
const AUDIENCE = 'Remote designers and developers, 25-40, city';
const LEAD = 'Free desk setup checklist';

// Labels and copy from the generator source (tabs: output-tabs.tsx, counts, card layout: ad-copy-tab.tsx)
const ADS = [
  { v: 'A', angle: 'Curiosity', h: 'Your chair is not the whole problem.', b: 'Switch between sitting and standing with one lever. No tools needed.' },
  { v: 'B', angle: 'Social Proof', h: '1,200 remote teams switched this year.', b: 'A quiet frame that adjusts to your height in about ten seconds.' },
  { v: 'C', angle: 'Aspiration', h: 'Build the workspace you actually want.', b: 'Clean lines and a built-in cable tray. Ships in five working days.' },
  { v: 'D', angle: 'Authority', h: 'Designed with ergonomists, built to last.', b: 'Ten-year frame warranty and memory presets for up to four users.' },
  { v: 'E', angle: 'Fear', h: 'Sitting all day is costing you focus.', b: 'A built-in reminder nudges you to change posture every hour.' },
];

const EMAILS = [
  { s: 'Your desk, day one', p: 'Set the height once. Here is the two-minute setup.' },
  { s: 'The 3 p.m. slump', p: 'Why the afternoon dip happens, and one change that helps.' },
  { s: 'Still deciding?', p: 'Here is the 30-day return window, in plain words.' },
];

const TABS = [
  { id: 'ad', label: 'Ad Copy', count: '5 variants', x: 0, w: 240 },
  { id: 'lp', label: 'Landing Page', count: '5 matched', x: 240, w: 280 },
  { id: 'em', label: 'Email Sequence', count: '3 emails', x: 520, w: 290 },
  { id: 'dh', label: 'Deploy Hub', count: '', x: 810, w: 150 },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const typed = (text: string, f: number, a: number, b: number) =>
  text.slice(0, Math.round(t(f, a, b, 0, text.length, (v) => v)));
const rise = (f: number, delay: number) => {
  const p = clamp01(pop(f, delay));
  return { opacity: p, transform: `translateY(${(1 - p) * 12}px)` } as React.CSSProperties;
};

const labelStyle: React.CSSProperties = { position: 'absolute', left: 32, fontSize: 18, fontWeight: 500, color: MUTED };
const inputBox = (left: number, top: number, w: number, h: number): React.CSSProperties => ({
  position: 'absolute', left, top, width: w, height: h, boxSizing: 'border-box',
  background: BG, border: `1px solid ${BORDER}`, borderRadius: 8, padding: '0 16px',
  display: 'flex', alignItems: 'center', fontSize: 20, color: TEXT, whiteSpace: 'nowrap', overflow: 'hidden',
});

const Typing: React.FC<{ text: string; f: number; a: number; b: number }> = ({ text, f, a, b }) => {
  const value = typed(text, f, a, b);
  const caret = f >= a && f < b + 4;
  return (
    <>
      <span>{value}</span>
      {caret && <span style={{ display: 'inline-block', width: 2, height: 24, background: ACCENT, marginLeft: 2 }} />}
    </>
  );
};

const CampaignForge: React.FC = () => {
  const f = useCurrentFrame();
  // Intro: fade up from the base colour so frame 0 matches the last frame.
  const overlay = Math.max(1 - t(f, 0, 10), loopOut(f, s(SECONDS)));

  const formO = 1 - t(f, 86, 92);            // brief form leaves on generate
  const genO = t(f, 88, 94) * (1 - t(f, 116, 122));
  const outO = t(f, 118, 126);               // output arrives
  const navBrief = 1 - t(f, 116, 122);
  const navRun = t(f, 116, 122);

  const adVis = 1 - t(f, 194, 200);
  const lpVis = t(f, 196, 202) * (1 - t(f, 224, 230));
  const emVis = t(f, 226, 232);
  const active = f < 196 ? 'ad' : f < 226 ? 'lp' : 'em';
  const activeTab = TABS.find((x) => x.id === active)!;

  return (
    <AbsoluteFill style={{ background: BG, color: TEXT, fontFamily: INTER, overflow: 'hidden' }}>
      {/* Nav (src/features/generate/components/campaign-nav.tsx) */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 64, background: SURFACE, borderBottom: `1px solid ${BORDER}` }}>
        <div style={{ position: 'absolute', left: 24, top: 0, height: 64, display: 'flex', alignItems: 'center', gap: 12, opacity: navBrief }}>
          <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.3 }}>CampaignForge</span>
          <span style={{ fontSize: 13, color: DIM, border: `1px solid ${BORDER}`, borderRadius: 999, padding: '2px 8px', letterSpacing: 1 }}>MVP</span>
        </div>
        <div style={{ position: 'absolute', left: 24, top: 0, height: 64, display: 'flex', alignItems: 'center', gap: 14, opacity: navRun }}>
          <span style={{ fontSize: 18, color: MUTED }}>← New Campaign</span>
          <span style={{ fontSize: 16, background: BG, border: `1px solid ${BORDER}`, borderRadius: 6, padding: '4px 10px' }}>
            {PRODUCT} <span style={{ color: DIM }}>· META</span>
          </span>
        </div>
        <span style={{ position: 'absolute', right: 24, top: 0, lineHeight: '64px', fontSize: 18, color: MUTED, opacity: navBrief }}>Settings</span>
        <span style={{ position: 'absolute', right: 24, top: 0, lineHeight: '64px', fontSize: 18, color: ACCENT, opacity: navRun }}>
          {f < 150 ? 'Generating…' : 'Generated'}
        </span>
      </div>

      {/* Brief header */}
      <div style={{ position: 'absolute', left: 300, top: 110, width: 1000, opacity: formO }}>
        <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -0.8 }}>New Campaign Brief</div>
        <div style={{ fontSize: 20, color: MUTED, marginTop: 10, lineHeight: 1.4 }}>
          Fill in the brief — AI generates all assets in one pass, message-consistent across every touchpoint.
        </div>
      </div>

      {/* Brief form (src/features/generate/components/campaign-form.tsx) */}
      <div style={{ position: 'absolute', left: 300, top: 262, width: 1000, height: 596, boxSizing: 'border-box', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, opacity: formO }}>
        <div style={{ ...labelStyle, top: 32 }}>Offer Name<span style={{ color: ACCENT }}> *</span></div>
        <div style={inputBox(32, 62, 936, 56)}><Typing text={PRODUCT} f={f} a={12} b={44} /></div>

        <div style={{ ...labelStyle, top: 138 }}>Target Audience<span style={{ color: ACCENT }}> *</span></div>
        <div style={{ ...inputBox(32, 168, 936, 96), alignItems: 'flex-start', padding: '14px 16px', whiteSpace: 'normal' }}>
          <Typing text={AUDIENCE} f={f} a={46} b={70} />
        </div>

        <div style={{ ...labelStyle, top: 284 }}>Primary Angle<span style={{ color: ACCENT }}> *</span></div>
        <div style={inputBox(32, 314, 456, 56)}>Auto-detect</div>
        <div style={{ ...labelStyle, left: 512, top: 284 }}>Ad Network<span style={{ color: ACCENT }}> *</span></div>
        <div style={inputBox(512, 314, 456, 56)}>Meta (Facebook/Instagram)</div>

        <div style={{ ...labelStyle, top: 396 }}>Lead Magnet<span style={{ color: ACCENT }}> *</span></div>
        <div style={inputBox(32, 426, 936, 56)}><Typing text={LEAD} f={f} a={72} b={84} /></div>

        <div style={{ position: 'absolute', left: 32, top: 508, width: 936, height: 56, background: ACCENT, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 600, color: '#fff' }}>
          Generate Campaign Package
        </div>
      </div>

      {/* Generating state: thin progress line, no spinner */}
      <div style={{ position: 'absolute', left: 300, top: 262, width: 1000, height: 240, boxSizing: 'border-box', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, opacity: genO, textAlign: 'center' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 62, fontSize: 26, fontWeight: 600 }}>Generating your campaign…</div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 108, fontSize: 18, color: MUTED }}>Building 5 ad copies, 5 landing pages, 3 emails.</div>
        <div style={{ position: 'absolute', left: 200, top: 166, width: 600, height: 3, background: BORDER, borderRadius: 2, overflow: 'hidden' }}>
          <div style={{ width: `${t(f, 90, 120) * 100}%`, height: '100%', background: ACCENT }} />
        </div>
      </div>

      {/* Output (src/features/generate/components/output-tabs.tsx) */}
      <div style={{ position: 'absolute', left: 300, top: 110, width: 1000, height: 760, boxSizing: 'border-box', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, opacity: outO }}>
        {/* Tab strip */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 60, borderBottom: `1px solid ${BORDER}` }}>
          {TABS.map((tab) => {
            const on = tab.id === active;
            return (
              <div key={tab.id} style={{ position: 'absolute', left: tab.x, top: 0, width: tab.w, height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 18, fontWeight: 500, color: on ? TEXT : DIM, whiteSpace: 'nowrap' }}>
                {tab.label}
                {tab.count && (
                  <span style={{ fontSize: 16, fontWeight: 600, color: ACCENT, background: ACCENT_BG, borderRadius: 999, padding: '2px 9px' }}>{tab.count}</span>
                )}
              </div>
            );
          })}
          <div style={{ position: 'absolute', left: activeTab.x + 12, width: activeTab.w - 24, bottom: -1, height: 2, background: ACCENT }} />
        </div>

        <Circle x={-6} y={-6} w={812} h={70} start={225} dur={18} color={PENCIL_ON_DARK} />

        {/* 5 ad copy cards cascade (pop, 4-frame stagger) */}
        <div style={{ position: 'absolute', left: 24, top: 80, width: 952, opacity: adVis }}>
          {ADS.map((ad, i) => (
            <div key={ad.v} style={{ ...rise(f, 130 + 4 * i), position: 'absolute', top: i * 126, left: 0, width: 952, height: 116, boxSizing: 'border-box', background: BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: '14px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 18, color: MUTED, fontWeight: 600 }}>Variant {ad.v}</span>
                <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: 0.8, textTransform: 'uppercase', color: ACCENT, background: ACCENT_BG, borderRadius: 999, padding: '3px 10px' }}>{ad.angle}</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 600, marginTop: 8, letterSpacing: -0.2 }}>{ad.h}</div>
              <div style={{ fontSize: 18, color: MUTED, marginTop: 4 }}>{ad.b}</div>
            </div>
          ))}
        </div>

        {/* Landing pages: 5 thumbnails */}
        <div style={{ position: 'absolute', left: 24, top: 80, width: 952, opacity: lpVis }}>
          <div style={{ fontSize: 24, fontWeight: 600 }}>Landing Page Variants</div>
          <div style={{ fontSize: 18, color: MUTED, marginTop: 6 }}>5/5 angle-matched · self-contained HTML · zero JavaScript</div>
          {ADS.map((ad, i) => (
            <div key={ad.v} style={{ ...rise(f, 200 + 4 * i), position: 'absolute', top: 90, left: i * 194, width: 175 }}>
              <div style={{ height: 380, boxSizing: 'border-box', background: BG, border: `1px solid ${BORDER}`, borderRadius: 8, padding: 14 }}>
                <div style={{ height: 28, background: SURF2, borderRadius: 4 }} />
                <div style={{ height: 16, width: '85%', background: TEXT, opacity: 0.85, marginTop: 18, borderRadius: 3 }} />
                <div style={{ height: 8, width: '95%', background: BORDER2, marginTop: 12, borderRadius: 3 }} />
                <div style={{ height: 8, width: '70%', background: BORDER2, marginTop: 8, borderRadius: 3 }} />
                <div style={{ height: 120, background: SURF2, marginTop: 18, borderRadius: 4 }} />
                <div style={{ height: 8, width: '90%', background: BORDER2, marginTop: 18, borderRadius: 3 }} />
                <div style={{ height: 26, width: '55%', background: ACCENT, marginTop: 16, borderRadius: 4 }} />
              </div>
              <div style={{ fontSize: 18, fontWeight: 600, marginTop: 12 }}>Variant {ad.v}</div>
              <div style={{ fontSize: 18, color: MUTED }}>{ad.angle}</div>
            </div>
          ))}
        </div>

        {/* Emails 1/3 .. 3/3 */}
        <div style={{ position: 'absolute', left: 24, top: 80, width: 952, opacity: emVis }}>
          {EMAILS.map((em, i) => (
            <div key={em.s} style={{ ...rise(f, 230 + 4 * i), position: 'absolute', top: i * 124, left: 0, width: 952, height: 112, boxSizing: 'border-box', background: BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: '18px 20px', display: 'flex', gap: 20 }}>
              <span style={{ fontFamily: MONO, fontSize: 18, color: ACCENT, width: 56, paddingTop: 2 }}>{i + 1}/3</span>
              <div>
                <div style={{ fontSize: 22, fontWeight: 600 }}>{em.s}</div>
                <div style={{ fontSize: 18, color: MUTED, marginTop: 6 }}>{em.p}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Note x={1322} y={150} text="two weeks to build" start={244} color={PENCIL_ON_DARK} size={30} maxWidth={230} />

      <Cursor keys={[[0, 1420, 520], [60, 1420, 520], [86, 790, 792]]} clicks={[88]} dark />

      {/* Loop overlay in the base colour */}
      <AbsoluteFill style={{ background: BG, opacity: overlay, pointerEvents: 'none', zIndex: 60 }} />
    </AbsoluteFill>
  );
};

export default CampaignForge;

import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { t, loopOut, path } from '../lib/motion';
import { Circle, Note, PENCIL_ON_DARK } from '../lib/redline';
import { Cursor } from '../lib/Cursor';
import { AppFrame, toCanvas } from '../lib/AppFrame';
import { Icon } from '../lib/Icon';

export const SECONDS = 12;

// Source tokens: CampaignForge src/app/globals.css (@theme)
const BG = '#0a0a0a';
const SURFACE = '#141414';
const SURF2 = '#1c1c1c';
const BORDER = '#262626';
const TEXT = '#fafafa';
const MUTED = '#a3a3a3';
const DIM = '#525252';
const ACCENT = '#10b981';
const ACCENT_10 = 'rgba(16, 185, 129, 0.1)';
const ACCENT_15 = 'rgba(16, 185, 129, 0.15)';
const ACCENT_40 = 'rgba(16, 185, 129, 0.4)';
const ACCENT_5 = 'rgba(16, 185, 129, 0.05)';
const GREEN = '#22c55e';
const WARN = '#f59e0b';

// Font stacks from globals.css (--font-sans / --font-mono); the app loads no webfont.
const SANS = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
const MONO = 'ui-monospace, "SF Mono", Menlo, Monaco, "Cascadia Code", "Roboto Mono", monospace';

// Lucide icon inner markup (lucide-react), verbatim.
const ICON = {
  arrowLeft: '<path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path>',
  rotateCw: '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path>',
  check: '<path d="M20 6 9 17l-5-5"></path>',
  loader: '<path d="M21 12a9 9 0 1 1-6.219-8.56"></path>',
  alertCircle: '<circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line>',
  sparkles: '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"></path><path d="M20 2v4"></path><path d="M22 4h-4"></path><circle cx="4" cy="20" r="2"></circle>',
  fileText: '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path>',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path>',
  lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path>',
  settings: '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"></path><circle cx="12" cy="12" r="3"></circle>',
  mail: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect>',
  download: '<path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path>',
  externalLink: '<path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',
  checkCircle: '<circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>',
};

// Fictional brief: the Kopi Gayo 250 gram roaster, as in the ground-truth captures.
const BRIEF = {
  offer: 'Kopi Gayo 250 gram',
  audience: 'Pecinta kopi specialty usia 25-40 di Jabodetabek yang ingin kopi Gayo asli, dan sering beli kopi instan',
  lead: 'Panduan seduh V60 di rumah (PDF 5 halaman)',
};

const ADS = [
  { v: 'A', angle: 'Fear', formula: 'PAS', h: 'Your morning cup is older than you think', b: 'Most roasted coffee loses its aroma within weeks on a shelf. Kopi Gayo 250 gram is roasted to order and shipped within 48 hours, so every brew tastes like the day it was roasted.', cta: 'Get fresh beans' },
  { v: 'B', angle: 'Curiosity', formula: 'AIDA', h: 'What does 1,400 metres of altitude taste like?', b: 'Gayo highlands coffee grows slowly in volcanic soil and carries notes of dark cocoa, orange peel and honey. One sip of Kopi Gayo 250 gram explains the rest.', cta: 'Taste the highlands' },
  { v: 'C', angle: 'Social Proof', formula: 'BAB', h: '2,300 home brews every month', b: 'Specialty coffee lovers across Jabodetabek switched to Kopi Gayo 250 gram and stayed. Join the roasters club that reorders before the bag runs out.', cta: 'Join 2,300 brewers' },
  { v: 'D', angle: 'Aspiration', formula: 'QUEST', h: 'Become the barista at your own kitchen table', b: 'Pour-over, slow and deliberate. Kopi Gayo 250 gram gives you a clean, balanced cup that rewards a proper V60 routine and a little patience.', cta: 'Start brewing' },
  { v: 'E', angle: 'Authority', formula: 'Slippery Slide', h: 'Q-grade cupped, roasted in small batches', b: 'Every batch of Kopi Gayo 250 gram is cupped by a certified Q-grader before it leaves the roastery. Scores are printed on the bag, not hidden on a website.', cta: 'See the cupping score' },
];

const LP_ANGLES = ['Fear', 'Curiosity', 'Social Proof', 'Aspiration', 'Authority'];

const EMAILS = [
  { send: 'Minute 0', s: 'Your free V60 guide is here', pre: 'Five pages, one brew method, zero guesswork.', b: 'Thanks for asking for the V60 guide. Download it below. It covers grind size, water temperature at 92 C, and a 3-minute bloom routine that works with Kopi Gayo.' },
  { send: 'Day 2', s: 'Why our Gayo beans come from one valley', pre: 'The farmers, the altitude, and the roast date on every bag.', b: 'We buy from three farms in Central Aceh. Shorter supply chains mean fresher beans, and fresher beans mean the sweetness you taste in the first sip.' },
  { send: 'Day 4', s: 'Still brewing with instant?', pre: 'A 3-minute routine you can start tonight.', b: 'Instant is fine at 3 p.m. The V60 takes three minutes and tastes like the bag says it should. Here is the shopping list, and a timer for the bloom.' },
];

const PRESETS = [
  { e: '\u{1FA7A}', cat: 'Health Supplement', t: 'GlucoShield Pro', d: 'Blood sugar supplement for pre-diabetic men — classic direct-response angle.' },
  { e: '⚡', cat: 'B2B SaaS', t: 'FlowState', d: 'Focus app for remote developers — productivity / curiosity hooks.' },
  { e: '\u{1F3A8}', cat: 'Online Course', t: 'Tattoo Mastery 101', d: 'Beginner tattoo course — aspiration and social-proof heavy.' },
  { e: '✨', cat: 'E-commerce', t: 'Lumina Glow Serum', d: 'Vitamin C serum for women 30-45 — social proof and authority angles.' },
  { e: '\u{1F4AA}', cat: 'Local Service', t: 'UrbanFit Studio', d: 'Boutique gym for busy professionals — local lead gen, authority angle.' },
];

const TABS = [
  { id: 'ad', label: 'Ad Copy', badge: '5 variants' },
  { id: 'lp', label: 'Landing Page', badge: '5 matched' },
  { id: 'em', label: 'Email Sequence', badge: '3 emails' },
  { id: 'dh', label: '\u{1F680} Deploy Hub', badge: '' },
];

// Timeline (30 fps, 12 s = 360 frames). Frame 0 and the last frame are the base colour.
const OFFER = [12, 38] as const;
const AUD = [42, 118] as const;
const LEAD = [121, 143] as const;
const GEN = 146;      // Generate clicked: form unmounts, generating view mounts (cut)
const AD_DONE = 180;
const LP_START = 160;
const LP_DONE = 212;
const EM_START = 190;
const EM_DONE = 222;
const RES = 226;      // generation done: results view mounts (cut)
const CARDS = 232;    // ad cards cascade (3-frame stagger, last lands ~253)
const TABS_ON = 248;  // tabs reveal L-to-R 248-260
const NOTE = 256;     // note types 256-274, fully typed before the ring finishes
const RING = 268;     // ring draws 268-286
const TAB_EM = 312;   // Email Sequence tab selected (cut); marks held >= 26 frames
const TAB_LP = 330;   // Landing Page tab selected (cut)

const linear = (x: number) => x;
const typed = (text: string, f: number, [a, b]: readonly [number, number]) =>
  text.slice(0, Math.round(t(f, a, b, 0, text.length, linear)));
const rise = (f: number, delay: number, dur = 6) => {
  const p = t(f, delay, delay + dur);
  return { opacity: p, transform: `translateY(${(1 - p) * 8}px)` } as React.CSSProperties;
};
const row = (gap: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ display: 'flex', alignItems: 'center', gap, ...extra });

// animate-spin is a CSS animation and does not render, so rotate by frame (1 turn per second).
const Spin: React.FC<{ f: number; size: number; color: string }> = ({ f, size, color }) => (
  <div style={{ display: 'flex', flex: 'none', transform: `rotate(${(f * 12) % 360}deg)` }}>
    <Icon svg={ICON.loader} size={size} color={color} />
  </div>
);

const Caret: React.FC = () => <span style={{ display: 'inline-block', width: 1, height: 16, background: TEXT, marginLeft: 1, flex: 'none' }} />;

const Field: React.FC<{ label: string; required?: boolean; children: React.ReactNode }> = ({ label, required, children }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <label style={{ display: 'block', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: MUTED }}>
      {label}
      {required && <span style={{ color: ACCENT, marginLeft: 2 }}>*</span>}
    </label>
    {children}
  </div>
);

const fieldBox = (focused: boolean, extra: React.CSSProperties = {}): React.CSSProperties => ({
  width: '100%', boxSizing: 'border-box', background: BG, border: `1px solid ${focused ? ACCENT : BORDER}`,
  borderRadius: 10, padding: '8px 12px', fontSize: 14, lineHeight: '20px', color: TEXT, height: 38,
  display: 'flex', alignItems: 'center', overflow: 'hidden', whiteSpace: 'nowrap', gap: 0, ...extra,
});

const Select: React.FC<{ value: string; options: string[] }> = ({ value, options }) => (
  <div style={{ ...fieldBox(false), padding: 0, height: 37 }}>
    <select defaultValue={value} style={{ width: '100%', height: '100%', background: 'transparent', color: TEXT, border: 'none', padding: '0 12px', fontSize: 14, fontFamily: SANS, outline: 'none' }}>
      {options.map((o) => <option key={o} value={o} style={{ background: SURFACE }}>{o}</option>)}
    </select>
  </div>
);

const LPCard: React.FC<{ icon: string; title: string; desc: string; detail?: string; selected: boolean; badge?: boolean }> = ({ icon, title, desc, detail, selected, badge }) => (
  <div style={{ position: 'relative', textAlign: 'left', padding: 16, borderRadius: 16, border: `2px solid ${selected ? ACCENT : BORDER}`, background: selected ? ACCENT_5 : BG, boxSizing: 'border-box' }}>
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
      <span style={{ marginTop: 2, display: 'flex', flex: 'none' }}>
        <Icon svg={icon} size={16} color={selected ? ACCENT : DIM} />
      </span>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, lineHeight: '17.5px', color: TEXT }}>{title}</div>
        <div style={{ fontSize: 13, color: DIM, marginTop: 2, lineHeight: '19.5px' }}>{desc}</div>
        {detail && <div style={{ fontSize: 11, color: DIM, marginTop: 4, lineHeight: '16.5px' }}>{detail}</div>}
      </div>
    </div>
    {badge && (
      <span style={{ position: 'absolute', top: 8, right: 8, fontSize: 9, lineHeight: '13.5px', padding: '2px 6px', borderRadius: 4, background: 'rgba(16, 185, 129, 0.2)', color: ACCENT, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        Recommended
      </span>
    )}
  </div>
);

const CardHeading: React.FC<{ icon: string; iconColor: string; children: React.ReactNode }> = ({ icon, iconColor, children }) => (
  <div style={row(8, { marginBottom: 16 })}>
    <Icon svg={icon} size={15} color={iconColor} />
    <h3 style={{ fontSize: 12, lineHeight: '16px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: MUTED, margin: 0 }}>{children}</h3>
  </div>
);

const Nav: React.FC<{ mode: 'idle' | 'generating' | 'generated'; f: number }> = ({ mode, f }) => (
  <header style={{ height: 57, boxSizing: 'border-box', borderBottom: `1px solid ${BORDER}`, background: 'rgba(20, 20, 20, 0.8)' }}>
    <div style={row(16, { width: 896, margin: '0 auto', padding: '0 24px', height: 56, justifyContent: 'space-between' })}>
      {mode === 'idle' ? (
        <div style={row(8, { flex: 'none' })}>
          <span style={{ fontSize: 18, lineHeight: '28px', color: ACCENT }}>{'⚡'}</span>
          <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.025em' }}>CampaignForge</span>
          <span style={{ fontSize: 10, lineHeight: '15px', color: DIM, marginLeft: 4, padding: '2px 8px', borderRadius: 999, border: `1px solid ${BORDER}`, textTransform: 'uppercase', letterSpacing: '0.05em' }}>MVP</span>
        </div>
      ) : (
        <div style={row(8, { flex: 'none' })}>
          <span style={row(6, { fontSize: 12, fontWeight: 500, color: MUTED })}>
            <Icon svg={ICON.arrowLeft} size={14} color={MUTED} />
            New Campaign
          </span>
          <span style={row(8, { padding: '4px 12px', background: BG, border: `1px solid ${BORDER}`, borderRadius: 10, height: 28, boxSizing: 'border-box' })}>
            <span style={{ fontSize: 12, fontWeight: 500, color: TEXT, maxWidth: 320, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{BRIEF.offer}</span>
            <span style={{ fontSize: 10, color: DIM }}>{'·'} META</span>
          </span>
        </div>
      )}
      <div style={row(8, { flex: 'none' })}>
        {mode === 'generating' && (
          <span style={row(6, { fontSize: 12, color: ACCENT })}>
            <Spin f={f} size={12} color={ACCENT} />
            Generating{'…'}
          </span>
        )}
        {mode === 'generated' && (
          <>
            <span style={row(6, { fontSize: 12, color: ACCENT })}>
              <Icon svg={ICON.check} size={12} color={ACCENT} />
              Generated
            </span>
            <span style={row(4, { fontSize: 12, color: MUTED, padding: '4px 8px', borderRadius: 4 })}>
              <Icon svg={ICON.rotateCw} size={12} color={MUTED} />
              Regenerate
            </span>
          </>
        )}
        <span style={row(8, { fontSize: 12, fontWeight: 500, color: MUTED, padding: '6px 12px', borderRadius: 10 })}>
          <Icon svg={ICON.settings} size={14} color={MUTED} />
          Settings
        </span>
      </div>
    </div>
  </header>
);

const BriefView: React.FC<{ f: number }> = ({ f }) => {
  const offerFocus = f >= OFFER[0] && f < AUD[0];
  const audFocus = f >= AUD[0] && f < LEAD[0];
  const leadFocus = f >= LEAD[0] && f < LEAD[1];
  const offerText = typed(BRIEF.offer, f, OFFER);
  const audText = typed(BRIEF.audience, f, AUD);
  const leadText = typed(BRIEF.lead, f, LEAD);

  return (
    <>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 30, lineHeight: '36px', fontWeight: 700, letterSpacing: '-0.025em', margin: 0, marginBottom: 8 }}>New Campaign Brief</h1>
        <p style={{ fontSize: 15, lineHeight: '22.5px', color: MUTED, margin: 0 }}>
          Fill in the brief {'—'} AI generates all assets in one pass, message-consistent across every touchpoint.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 32, alignItems: 'start' }}>
        {/* Brief form: src/features/generate/components/campaign-form.tsx */}
        <form style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Field label="Offer Name" required>
            <div style={fieldBox(offerFocus)}>
              {offerText ? <span>{offerText}</span> : <span style={{ color: DIM }}>GlucoShield Pro Blood Sugar Supplement</span>}
              {offerFocus && <Caret />}
            </div>
          </Field>

          <Field label="Target Audience" required>
            <div style={fieldBox(audFocus, { height: 78, alignItems: 'flex-start', whiteSpace: 'normal', display: 'block', paddingTop: 8 })}>
              {audText ? <span>{audText}</span> : <span style={{ color: DIM }}>Men 45-65, US, concerned, recently told pre-diabetic by doctor</span>}
              {audFocus && <Caret />}
            </div>
          </Field>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <Field label="Primary Angle" required>
              <Select value="Auto-detect" options={['Auto-detect', 'Fear', 'Curiosity', 'Social Proof', 'Aspiration', 'Authority']} />
            </Field>
            <Field label="Ad Network" required>
              <Select value="Meta (Facebook/Instagram)" options={['Meta (Facebook/Instagram)', 'Taboola', 'Google', 'TikTok']} />
            </Field>
          </div>

          <Field label="Lead Magnet" required>
            <div style={fieldBox(leadFocus)}>
              {leadText ? <span>{leadText}</span> : <span style={{ color: DIM }}>Free 3-page report: The Natural Blood Sugar Protocol</span>}
              {leadFocus && <Caret />}
            </div>
          </Field>

          <div>
            <div style={row(8, { marginBottom: 12 })}>
              <span style={{ fontSize: 12, lineHeight: '16px', fontWeight: 500, color: MUTED }}>Landing Page Mode</span>
              <span style={{ fontSize: 10, lineHeight: '15px', padding: '2px 6px', borderRadius: 999, background: ACCENT_15, color: ACCENT, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.025em' }}>v2</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <LPCard icon={ICON.fileText} title="Single Generic LP" desc="One LP for all 5 ad variants." detail="Best for: quick testing" selected={false} />
              <LPCard icon={ICON.layers} title="5 Angle-Matched LPs" desc="One LP per ad angle." selected badge />
            </div>
          </div>

          <div style={{ paddingTop: 8 }}>
            <div style={row(8, { justifyContent: 'center', height: 44, boxSizing: 'border-box', background: ACCENT, color: '#fff', borderRadius: 10, fontSize: 14, lineHeight: '20px', fontWeight: 600 })}>
              <Icon svg={ICON.sparkles} size={14} color="#fff" />
              Generate Campaign Package
            </div>
          </div>
        </form>

        {/* Right column: demo picker + tips + what you'll get (campaign-app.tsx) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, padding: 20 }}>
            <CardHeading icon={ICON.lightbulb} iconColor={WARN}>Try a sample topic</CardHeading>
            <p style={{ fontSize: 12, lineHeight: '19.5px', color: DIM, margin: 0, marginBottom: 16 }}>
              Pick one to auto-fill the brief {'—'} then click Generate to run real AI generation (uses your Zen key).
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {PRESETS.map((p) => (
                <div key={p.t} style={{ textAlign: 'left', padding: 12, borderRadius: 10, border: `1px solid ${BORDER}`, background: BG, display: 'flex', alignItems: 'flex-start', gap: 10, boxSizing: 'border-box' }}>
                  <span style={{ fontSize: 18, lineHeight: 1, marginTop: 2, flex: 'none' }}>{p.e}</span>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                      <span style={{ fontSize: 9, lineHeight: '13.5px', textTransform: 'uppercase', letterSpacing: '0.05em', color: DIM, fontWeight: 600 }}>{p.cat}</span>
                    </div>
                    <div style={{ fontSize: 14, lineHeight: '17.5px', fontWeight: 600, color: TEXT }}>{p.t}</div>
                    <div style={{ fontSize: 11, lineHeight: '15.125px', color: DIM, marginTop: 4 }}>{p.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, padding: 20 }}>
            <CardHeading icon={ICON.lightbulb} iconColor={WARN}>Tips for better results</CardHeading>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                ['Be specific about demographics', 'Men 45-65, US, concerned, older men'],
                ['Include the trigger event', '"Recently told pre-diabetic" signals awareness level'],
                ['Deploy Hub walks you through launch', 'After generation, step-by-step deployment guide'],
              ].map(([a, b]) => (
                <div key={a}>
                  <div style={{ fontSize: 14, lineHeight: '20px', fontWeight: 500, color: TEXT }}>{a}</div>
                  <div style={{ fontSize: 13, lineHeight: '19.5px', color: DIM, marginTop: 2 }}>{b}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, padding: 20 }}>
            <CardHeading icon={ICON.sparkles} iconColor={ACCENT}>What you&apos;ll get</CardHeading>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['5 ad copy variants', '5 angle-matched HTML opt-in pages', '3-email welcome sequence', 'Deploy Hub guidance'].map((x) => (
                <div key={x} style={row(8, { fontSize: 14, lineHeight: '20px', color: MUTED })}>
                  <Icon svg={ICON.check} size={14} color={ACCENT} />
                  <span>{x}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const GenSection: React.FC<{
  title: string; total: number; rows: { label: string; sub: string }[]; queuedIcon: string;
  start: number; end: number; pct: number; chipDone: string; f: number;
}> = ({ title, total, rows, queuedIcon, start, end, pct, chipDone, f }) => {
  const done = f >= end;
  const writing = f >= start && !done;
  const circleBg = done ? 'rgba(34, 197, 94, 0.15)' : writing ? ACCENT_15 : SURF2;
  const shown = done ? total : Math.min(total, Math.floor(pct / (100 / total) + 1e-6));
  const chip = done
    ? { text: chipDone, bg: 'rgba(34, 197, 94, 0.15)', color: GREEN }
    : writing
      ? { text: `writing… ${Math.round(pct)}%`, bg: ACCENT_15, color: ACCENT }
      : { text: 'queued', bg: SURF2, color: DIM };
  return (
    <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={row(16)}>
        <div style={{ width: 40, height: 40, borderRadius: 999, flex: 'none', background: circleBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {done ? <Icon svg={ICON.checkCircle} size={18} color={GREEN} />
            : writing ? <Spin f={f} size={18} color={ACCENT} />
              : <span style={{ fontSize: 16, lineHeight: 1 }}>{queuedIcon}</span>}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={row(8, { justifyContent: 'space-between', marginBottom: 8 })}>
            <span style={{ fontSize: 14, lineHeight: '20px', fontWeight: 600, color: TEXT }}>{title}</span>
            <span style={{ fontSize: 11, lineHeight: '16.5px', fontWeight: 700, padding: '4px 10px', borderRadius: 999, background: chip.bg, color: chip.color, whiteSpace: 'nowrap' }}>{chip.text}</span>
          </div>
          <div style={{ height: 6, background: SURF2, borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${done ? 100 : writing ? pct : 0}%`, background: done ? GREEN : ACCENT, borderRadius: 999 }} />
          </div>
        </div>
      </div>
      {shown > 0 && (
        <div style={{ background: BG, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
          {rows.slice(0, shown).map((r, i, arr) => (
            <div key={r.label} style={row(12, { padding: '10px 16px', borderBottom: i < arr.length - 1 ? `1px solid ${BORDER}` : 'none' })}>
              <span style={{ width: 6, height: 6, borderRadius: 999, background: done ? GREEN : ACCENT, flex: 'none' }} />
              <div style={{ minWidth: 0 }}>
                <span style={{ fontSize: 11, lineHeight: '16.5px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: DIM }}>{r.label}</span>
                <span style={{ fontSize: 12, lineHeight: '16px', color: MUTED, marginLeft: 8, maxWidth: 400, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', display: 'inline-block', verticalAlign: 'bottom' }}>{r.sub}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const GeneratingView: React.FC<{ f: number }> = ({ f }) => {
  const adP = t(f, GEN, AD_DONE) * 100;
  const lpP = t(f, LP_START, LP_DONE) * 100;
  const emP = t(f, EM_START, EM_DONE) * 100;
  const doneCount = (f >= AD_DONE ? 1 : 0) + (f >= LP_DONE ? 1 : 0) + (f >= EM_DONE ? 1 : 0);
  const est = ['60–90s', '40–60s', '20–40s', '~10s'][doneCount];
  const elapsed = Math.max(0, Math.floor((f - GEN) / 30));

  return (
    <div style={{ minHeight: 480, boxSizing: 'border-box', padding: '48px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 680 }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={row(8, { justifyContent: 'center', marginBottom: 8 })}>
            <Spin f={f} size={14} color={ACCENT} />
            <span style={{ fontSize: 12, lineHeight: '16px', fontWeight: 600, color: ACCENT, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Generating campaign package</span>
          </div>
          <div style={{ fontSize: 14, lineHeight: '20px', color: DIM }}>Generating 5 angle-matched landing pages{'…'}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <GenSection
            title="Ad Copy Variants" total={5} f={f} start={GEN} end={AD_DONE} pct={adP} chipDone={'✓ 5/5 complete'} queuedIcon={'\u{1F4DD}'}
            rows={ADS.map((a) => ({ label: `Variant ${a.v} · ${a.angle}`, sub: a.h }))}
          />
          <GenSection
            title={'Landing Page Variants (×5)'} total={5} f={f} start={LP_START} end={LP_DONE} pct={lpP} chipDone={'✓ 5/5 complete'} queuedIcon={'\u{1F4C4}'}
            rows={LP_ANGLES.map((a, i) => ({ label: `LP-${'ABCDE'[i]}`, sub: a }))}
          />
          <GenSection
            title="Email Welcome Sequence" total={3} f={f} start={EM_START} end={EM_DONE} pct={emP} chipDone={'✓ 3/3 complete'} queuedIcon={'✉️'}
            rows={EMAILS.map((e) => ({ label: `Welcome — ${e.s}`, sub: e.send }))}
          />

          {/* Deploy Hub, locked until generation completes */}
          <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 20, display: 'flex', alignItems: 'center', gap: 16, opacity: 0.5 }}>
            <div style={{ width: 40, height: 40, borderRadius: 999, background: SURF2, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
              <Icon svg={ICON.lock} size={16} color={DIM} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, lineHeight: '20px', fontWeight: 600, color: DIM }}>Deploy Hub</div>
              <div style={{ fontSize: 12, lineHeight: '16px', color: DIM, marginTop: 2 }}>Unlocks after generation completes</div>
            </div>
            <span style={{ fontSize: 11, lineHeight: '16.5px', padding: '4px 10px', borderRadius: 999, border: `1px solid ${BORDER}`, color: DIM }}>locked</span>
          </div>
        </div>

        <div style={row(8, { justifyContent: 'center', marginTop: 32, fontSize: 12, lineHeight: '16px', color: DIM, fontFamily: MONO })}>
          <span>Elapsed: {elapsed}s</span>
          <span style={{ color: BORDER }}>{'·'}</span>
          <span>Est. remaining: {est}</span>
        </div>
      </div>
    </div>
  );
};

const AdCopyTab: React.FC<{ f: number }> = ({ f }) => (
  <>
    <div style={row(0, { justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 })}>
      <div>
        <h3 style={{ fontSize: 14, lineHeight: '20px', fontWeight: 600, margin: 0 }}>Ad Copy Variants</h3>
        <p style={{ fontSize: 11, lineHeight: '16.5px', color: DIM, margin: '0 0 0' }}>5 angles for structured A/B testing</p>
      </div>
      <span style={row(6, { fontSize: 12, lineHeight: '16px', padding: '6px 12px', background: SURF2, borderRadius: 6 })}>Copy All Variants</span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {ADS.map((ad, i) => (
        <article key={ad.v} style={{ background: BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16, ...rise(f, CARDS + 3 * i) }}>
          <div style={row(8, { justifyContent: 'space-between', marginBottom: 12 })}>
            <div style={row(8)}>
              <span style={{ fontSize: 11, lineHeight: '16.5px', fontWeight: 700, color: DIM }}>Variant {ad.v}</span>
              <span style={{ fontSize: 10, lineHeight: '15px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', padding: '2px 8px', borderRadius: 999, background: ACCENT_15, color: ACCENT }}>{ad.angle}</span>
              <span style={{ fontSize: 10, lineHeight: '15px', fontFamily: MONO, color: DIM }}>{ad.formula}</span>
            </div>
            <span style={{ fontSize: 11, lineHeight: '16.5px', padding: '4px 8px', color: DIM, borderRadius: 4 }}>Copy All</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <div style={{ fontSize: 10, lineHeight: '15px', color: DIM, textTransform: 'uppercase', letterSpacing: '0.025em', marginBottom: 2 }}>Headline</div>
              <div style={{ fontSize: 14, lineHeight: '19.25px', fontWeight: 600, color: TEXT }}>{ad.h}</div>
            </div>
            <div>
              <div style={{ fontSize: 10, lineHeight: '15px', color: DIM, textTransform: 'uppercase', letterSpacing: '0.025em', marginBottom: 2 }}>Body</div>
              <div style={{ fontSize: 13, lineHeight: '21.125px', color: MUTED }}>{ad.b}</div>
            </div>
            <div>
              <div style={{ fontSize: 10, lineHeight: '15px', color: DIM, textTransform: 'uppercase', letterSpacing: '0.025em', marginBottom: 2 }}>CTA</div>
              <div style={{ fontSize: 12, lineHeight: '16px', fontWeight: 500, color: ACCENT }}>{ad.cta}</div>
            </div>
          </div>
        </article>
      ))}
    </div>
  </>
);

const LandingTab: React.FC = () => (
  <>
    <div style={row(0, { justifyContent: 'space-between', alignItems: 'flex-start' })}>
      <div>
        <h4 style={{ fontSize: 14, lineHeight: '20px', fontWeight: 600, margin: 0 }}>Landing Page Variants</h4>
        <p style={{ fontSize: 11, lineHeight: '16.5px', color: DIM, margin: 0 }}>5/5 angle-matched {'·'} self-contained HTML {'·'} zero JavaScript {'·'} sandboxed iframe</p>
      </div>
      <div style={row(8, { flex: 'none' })}>
        <span style={row(6, { fontSize: 12, lineHeight: '16px', padding: '4px 10px', background: SURF2, borderRadius: 4 })}>
          <Icon svg={ICON.externalLink} size={11} color={TEXT} />
          Open
        </span>
        <span style={{ ...row(6, { fontSize: 12, lineHeight: '16px', padding: '4px 10px', background: ACCENT, color: '#fff', borderRadius: 4 }), whiteSpace: 'nowrap' }}>
          <Icon svg={ICON.download} size={11} color="#fff" />
          Download .html
        </span>
      </div>
    </div>

    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
      {LP_ANGLES.map((a, i) => {
        const on = i === 0;
        return (
          <span key={a} style={{ fontSize: 11, lineHeight: '16.5px', padding: '4px 10px', borderRadius: 4, border: `1px solid ${on ? ACCENT_40 : BORDER}`, background: on ? ACCENT_15 : 'transparent', color: on ? ACCENT : MUTED }}>
            LP-{'ABCDE'[i]} {'·'} {a}
          </span>
        );
      })}
    </div>

    <div style={{ marginTop: 12, border: `1px solid ${BORDER}`, borderRadius: 6, overflow: 'hidden', background: '#ffffff' }}>
      <div style={row(6, { background: SURF2, padding: '6px 12px', borderBottom: `1px solid ${BORDER}`, height: 28, boxSizing: 'border-box' })}>
        <span style={{ width: 10, height: 10, borderRadius: 999, background: 'rgba(239, 68, 68, 0.6)' }} />
        <span style={{ width: 10, height: 10, borderRadius: 999, background: 'rgba(234, 179, 8, 0.6)' }} />
        <span style={{ width: 10, height: 10, borderRadius: 999, background: 'rgba(34, 197, 94, 0.6)' }} />
        <span style={{ fontSize: 10, lineHeight: '15px', fontFamily: MONO, color: DIM, marginLeft: 8 }}>LP-A {'·'} Fear {'·'} sandboxed iframe</span>
      </div>
      {/* The generated LP, exactly as the real generator writes it (capture refs). */}
      <div style={{ height: 500, background: '#faf7f2', color: '#1c1917', fontFamily: SANS, boxSizing: 'border-box', overflow: 'hidden' }}>
        <div style={{ maxWidth: 640, margin: '0 auto', padding: '48px 24px' }}>
          <div style={{ fontSize: 12, lineHeight: '19.2px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#92400e' }}>Fear {'·'} Variant A</div>
          <div style={{ fontSize: 36, lineHeight: '41.4px', fontWeight: 700, margin: '12px 0 16px' }}>Stale coffee ends here</div>
          <p style={{ fontSize: 17, lineHeight: '27.2px', color: '#44403c', margin: 0 }}>
            Kopi Gayo 250 gram is roasted to order in small batches from three farms in Central Aceh. Download the free 5-page V60 guide and brew better coffee this week.
          </p>
          <div style={{ ...row(8, { marginTop: 18 }), display: 'flex' }}>
            <div style={{ flex: 1, padding: 12, boxSizing: 'border-box', border: '1px solid #d6d3d1', borderRadius: 8, background: '#fff', fontSize: 14, color: '#a8a29e' }}>you@email.com</div>
            <div style={{ padding: '12px 18px', boxSizing: 'border-box', borderRadius: 8, background: '#7c2d12', color: '#fff', fontSize: 14, whiteSpace: 'nowrap' }}>Send me the guide</div>
          </div>
        </div>
      </div>
    </div>
  </>
);

const EmailTab: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    {EMAILS.map((em, i) => (
      <article key={em.send} style={{ background: BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
        <div style={row(8, { justifyContent: 'space-between', marginBottom: 12 })}>
          <div style={row(8)}>
            <span style={{ width: 28, height: 28, borderRadius: 999, background: ACCENT_15, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
              <Icon svg={ICON.mail} size={13} color={ACCENT} />
            </span>
            <div>
              <div style={{ fontSize: 10, lineHeight: '15px', color: DIM, textTransform: 'uppercase', letterSpacing: '0.025em' }}>Email {i + 1}</div>
              <div style={{ fontSize: 12, lineHeight: '16px', fontWeight: 500, color: TEXT }}>{em.send}</div>
            </div>
          </div>
          <span style={row(4, { fontSize: 11, lineHeight: '16.5px', padding: '4px 8px', color: DIM, borderRadius: 4 })}>
            <Icon svg={ICON.copy} size={11} color={DIM} />
            Copy
          </span>
        </div>
        <div style={{ background: SURFACE, borderRadius: 6, padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div>
            <div style={{ fontSize: 10, lineHeight: '15px', color: DIM, textTransform: 'uppercase', letterSpacing: '0.025em', marginBottom: 2 }}>Subject</div>
            <div style={{ fontSize: 14, lineHeight: '20px', fontWeight: 600, color: TEXT }}>{em.s}</div>
          </div>
          <div>
            <div style={{ fontSize: 10, lineHeight: '15px', color: DIM, textTransform: 'uppercase', letterSpacing: '0.025em', marginBottom: 2 }}>Preheader</div>
            <div style={{ fontSize: 12, lineHeight: '16px', fontStyle: 'italic', color: MUTED }}>{em.pre}</div>
          </div>
          <div style={{ paddingTop: 8, borderTop: `1px solid ${BORDER}` }}>
            <div style={{ fontSize: 10, lineHeight: '15px', color: DIM, textTransform: 'uppercase', letterSpacing: '0.025em', marginBottom: 4 }}>Body</div>
            <div style={{ fontSize: 13, lineHeight: '21.125px', color: MUTED }}>{em.b}</div>
          </div>
        </div>
      </article>
    ))}
  </div>
);

const CampaignForge: React.FC = () => {
  const f = useCurrentFrame();
  // Intro fade up from the base colour; outro returns to it, so frame 0 == last frame.
  const overlay = Math.max(1 - t(f, 0, 10), loopOut(f, SECONDS * 30, 10));

  const mode: 'idle' | 'generating' | 'generated' = f < GEN ? 'idle' : f < RES ? 'generating' : 'generated';
  const tab = f < TAB_EM ? 'ad' : f < TAB_LP ? 'em' : 'lp';

  // Canvas px (AppFrame 1280 -> x1.25). The cursor clicks Generate (155), moves up to
  // the Email Sequence tab and clicks it (311), then clicks the Landing Page tab (329),
  // then leaves the frame before the loop fade.
  const keys: [number, number, number][] = [
    [0, 1010, 560],
    [136, 1010, 560],
    [156, 700, 930],
    [240, 700, 930],
    [295, 375, 226],
    [311, 375, 226],
    [329, 640, 226],
    [340, 1640, 1030],
    [360, 1640, 1030],
  ];
  const cursor = path(f, keys);

  return (
    <>
      {/* Tailwind preflight resets that AppFrame does not set. */}
      <div style={{ position: 'absolute', inset: 0, boxSizing: 'border-box', lineHeight: 1.5, letterSpacing: 'normal' }}>
        <AppFrame background={BG} fontFamily={SANS} color={TEXT}>
          <Nav mode={mode} f={f} />
          <main style={{ width: 1152, margin: '0 auto', padding: '32px 24px', boxSizing: 'border-box' }}>
            {mode === 'idle' && <BriefView f={f} />}
            {mode === 'generating' && <GeneratingView f={f} />}
            {mode === 'generated' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {/* Consistency bar (src/features/generate/components/consistency-meter.tsx) */}
                <div style={{ ...row(12, { justifyContent: 'space-between', height: 46, boxSizing: 'border-box', padding: '10px 14px', border: `1px solid ${ACCENT_40}`, background: ACCENT_10, borderRadius: 10 }) }}>
                  <div style={row(8, { minWidth: 0 })}>
                    <span style={{ fontSize: 16, lineHeight: '24px' }}>{'\u{1F517}'}</span>
                    <span style={{ fontSize: 11, lineHeight: '16.5px', color: DIM, textTransform: 'uppercase', letterSpacing: '0.025em' }}>Message Consistency:</span>
                  </div>
                  <div style={row(8, { flex: 'none' })}>
                    <span style={{ fontSize: 14, lineHeight: '20px', fontWeight: 700, color: ACCENT }}>91% match</span>
                    <span style={{ fontSize: 12, lineHeight: '16px', color: ACCENT }}>{'▾'} Details</span>
                  </div>
                </div>

                {/* Tab card (src/features/generate/components/output-tabs.tsx) */}
                <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
                  <div style={{ display: 'flex', alignItems: 'stretch', borderBottom: `1px solid ${BORDER}`, whiteSpace: 'nowrap', height: 45, boxSizing: 'border-box' }}>
                    {TABS.map((tb) => {
                      const on = (tb.id === 'ad' && tab === 'ad') || (tb.id === 'lp' && tab === 'lp') || (tb.id === 'em' && tab === 'em');
                      // The strip reveals left to right, so the Deploy Hub tab arrives after
                      // the camera has framed the note at the strip's right end (portrait cut).
                      const reveal = t(f, TABS_ON + 4 * TABS.indexOf(tb), TABS_ON + 4 * TABS.indexOf(tb) + 6);
                      return (
                        <div key={tb.id} style={{ position: 'relative', padding: '12px 20px', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: on ? TEXT : DIM, display: 'flex', alignItems: 'center', opacity: reveal }}>
                          {tb.label}
                          {tb.badge && (
                            <span style={{ marginLeft: 8, fontSize: 10, lineHeight: '15px', fontWeight: 600, padding: '2px 6px', borderRadius: 999, background: ACCENT_15, color: ACCENT }}>{tb.badge}</span>
                          )}
                          {on && <span style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 2, background: ACCENT }} />}
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ padding: 20, minHeight: 400, boxSizing: 'border-box' }}>
                    {tab === 'ad' ? <AdCopyTab f={f} /> : tab === 'lp' ? <LandingTab /> : <EmailTab />}
                  </div>
                </div>
              </div>
            )}
          </main>
        </AppFrame>
      </div>

      {/* Redline: a pencil ring on the tab counts + one margin note (canvas px).
          The note sits in the tab-strip row to the right of the Deploy Hub tab
          (app x 826..1185, y 158..187), which is empty #141414 surface in all three
          results states, so it stays readable through the tab switches and until
          the loop fade, as the Redline brief asks. */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <Circle x={toCanvas(89)} y={toCanvas(145)} w={toCanvas(585)} h={toCanvas(40)} start={RING} dur={18} color={PENCIL_ON_DARK} />
        <Note x={toCanvas(826)} y={toCanvas(158)} text="one brief, whole campaign" start={NOTE} color={PENCIL_ON_DARK} size={26} maxWidth={460} />
      </div>

      <Cursor keys={[[0, cursor.x, cursor.y]]} dark />

      {/* Loop overlay in the base colour */}
      <AbsoluteFill style={{ background: BG, opacity: overlay, pointerEvents: 'none', zIndex: 60 }} />
    </>
  );
};

export default CampaignForge;

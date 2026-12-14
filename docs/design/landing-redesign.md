# Landing redesign: "Redline"

## Quality in one line

Reads like a product spec being edited for clarity by someone who has done it for twenty years, and every claim on it can be checked.

## Idea

The thesis of the site is "most product failures are clarity problems". The page therefore behaves like a document under edit. The one highlight idea is the **editor's blue pencil**: a vague word is struck through and the precise word is written above it with a caret (‸). It is used three times only:

1. Hero: "Most product failures are ~~engineering~~ ‸clarity problems."
2. Method: "~~Consumer platform~~ ‸Inventory first." (the real Pro Archery story)
3. Closing: the word "welcome" gets the pencil underline.

Margin notes (small italic serif, muted, in the left margin column) carry the context that would otherwise become eyebrow labels.

## Tokens (all in `components/home/styles/tokens.css`, scoped to `.home`)

| Token | Value | Job | Contrast |
|---|---|---|---|
| `--bg` | #EEF1F4 | page paper (cool) | — |
| `--surface` | #F8FAFB | raised paper | — |
| `--text` | #0C1722 | ink | 15.95 on bg |
| `--text-muted` | #4B5968 | secondary text | 6.33 on bg |
| `--line` | #C9D1DA | ledger rules only | decorative |
| `--accent` | #2B45D4 | blue pencil, main CTA | 6.38 on bg, 6.91 white-ish on it |
| `--ink-bg` | #0C1722 | dark sections | — |
| `--ink-raised` | #152230 | raised on dark | — |
| `--ink-text` | #E6EBF0 | text on dark | 15.07 |
| `--ink-muted` | #93A1B0 | muted on dark | 6.86 |
| `--accent-on-ink` | #9DB0FF | pencil on dark | 8.69 |

Fonts: **Newsreader** (display, quotes; editorial newspaper voice with optical sizes) and **Atkinson Hyperlegible Next** (text and UI; designed by the Braille Institute for legibility, which is the site's subject). Two families, loaded by `next/font` (self-hosted, swap, preloaded) only on the home route.

Spacing scale: 4 8 12 16 24 32 48 64 96 128 160 (`--s-1` … `--s-11`).
Type scale (rem): 0.875, 1, 1.125 (body), 1.375, 1.75, 2.25, 3, 4, display clamp.
Radius: square corners (2px on buttons), portrait is a plain rectangle.
Motion: `--dur-fast` 180ms, `--dur` 280ms, `--dur-slow` 400ms, ease `cubic-bezier(.2,.7,.2,1)`. Moves ≤ 16px. All removed under `prefers-reduced-motion`.

## Bans (house rules)

No gradients, eyebrows, middot pill rows, thick left borders, decorative 01/02/03, infinite animations, emoji icons, hype words. Accent only on: the pencil marks, the one primary CTA per screen, focus ring.

## Structure (each section has one job)

| Section | id | Job | Signature moment |
|---|---|---|---|
| Nav | — | wayfinding, language, contact | current section marked with `aria-current` |
| Hero | `top` | thesis + who | load choreography: sentence sets, pencil strikes "engineering", writes "clarity" |
| Ledger | — | the numbers, as a ledger row | figures count up once in view |
| Practice | `practice` | three ways to work with Oci | typographic list, varied scale (not 3 cards) |
| Work | `work` | proof of work | Pro Archery phases fill along a rail as you scroll; index list with cursor-following preview |
| Method | `approach` | how decisions get made | second pencil edit |
| Journey | `timeline` | twenty years | sticky year numeral that changes as entries pass |
| Proof | `proof` | what clients said | one large lead quote + a column of the rest, hanging quote marks |
| Record | `record` | recognition + credentials | a real table/ledger |
| Closing | `contact` | the one action | email with copy-to-clipboard feedback |

## Facts to preserve

All facts in the old components are carried over unchanged (8,000+ MyArchery users, live OpenCode installs via `/api/installs`, 3 continents, 20 years, 5.0 rating, the timeline roles and dates, awards, credentials, email, LinkedIn). MyArchery is 8,000+ everywhere (owner decision, 14 Dec 2026).

**Meet the Builders entry (owner decision, 14 Dec 2026).** Novaliners appears in the
`Meet the Builders` roster of the Google Gen AI Academy APAC Edition 2026
(`id:"1004"` in the page bundle, `projectTitle:"Novaliners"`), and its 90-second video is
served publicly at `https://hacktoskill.com/opsteam/APAC2026/Laksmana_Tri_Moerdani_Novaliners_MeetTheBuilders.webm`
(HTTP 200, `video/webm`, 93 s). The award row says *selected and published among 1,000
builders*, and states plainly that the AI Builder Cup 2026 entry was **not** shortlisted for
the Singapore finale: the published shortlist is the **top 50** teams on aibuildercup.com,
and `Novaliners` is not on it. Never write "top 10", "finalist", or "Hall of Fame" for this:
the Hall of Fame carousel is the weekly top 3 and does not include the project.

**Badge asset (owner-supplied, 14 Dec 2026).** Source file is a 1620x1620 Figma PNG the owner
received from Hack2skill (`drive.google.com/file/d/1tgnz-LB791qcR4WzJ1uKP9d8ACJHcsXS`). The
shipped file, `public/genai-apac-builder-2026.png`, is the same artwork cropped to its content
box (130,178)–(1508,1502) and resized to 512x512, so the title stays legible at 200px on
desktop and 132px on phones. Readable text on the badge: *Google Cloud, Google, Gen AI APAC
Builder 2026, featured*. It is rendered once, in `Record`, as a `figure` under the awards
table with a caption that names the issuer and links to the roster. One badge per page; the
Record section is the only place tables and issued artifacts are allowed.

## Exhibits (round 2, 14 Dec 2026)

**Diagnosis.** Round 1 was typographically sound but almost all text: product evidence only
appeared on mouse hover, and the Pro Archery panel was a timeline with no product in it. A
spec without attachments.

**Direction: Redline + Exhibits.** The work is shown as exhibits attached to the spec. Each
exhibit is a short loop that rebuilds a real product screen from its source code (the
Zertifico method), then the same blue pencil from the hero annotates it: one circle or
underline, one short margin note in Newsreader italic. The pencil is the only thing that
belongs to this site; the UI keeps each product's own brand.

| Exhibit | Product | Rebuilt from | The point it makes |
|---|---|---|---|
| A | Pro Archery | `RCD/proarchery/Inventory/frontend` inventory + POS | inventory had to hold before the till could sell |
| B | MyArchery | `RCD/scoring-app` keypad + myarchery.id live score | the line to the leaderboard in seconds |
| C | CampaignForge | `Startup/campaign-forge` generator | one brief, a whole campaign |
| D | OpenCode | `Startup/opencode-copilot-chat` model picker + status bar | same chat, more models, usage in the status bar (tokens and plan percentages) |
| E | Blazz | `Startup/blazz_next` inbox + AI suggestion popover | the AI suggests a reply, a person sends it |

**Rules.** Fictional data only (the live leaderboard shows real athletes, some are students).
Caption says "Rebuilt from the production UI, sample data." No device bezels (none of the
reference sites use them). Video, not a JS player: `<video muted loop playsinline
preload="none" poster>`, plays only while 40% visible, poster-only under reduced motion,
44px pause control on every loop (WCAG 2.2.2).

**Pipeline.** `video/` is a standalone Remotion 4.0.549 project (own package.json, excluded
from the app tsconfig), as in Zertifico's `docs/marketing/*/remotion`. Shared vocabulary in
`video/src/lib` (motion helpers, Redline marks, cursor), rules in `video/EXHIBIT-BRIEF.md`.
`cd video && npm run render` writes `public/exhibits/<id>.{mp4,jpg}` at 1280x800 (H.264 only: VP9 came out larger; 4.0 MB for all ten clips and their posters after the round-3 render, lazy-loaded).
Licence: Remotion is free for individuals and companies of up to 3 people; check headcount
(contractors count from v5) before RCD uses it commercially.

**Research method (round 2).** The first round only read articles about reference sites.
This round fetched the sites' own HTML and CSS (rauno.me, paco.me, emilkowal.ski,
brianlovin.com, linear.app/method, stripe.com/sessions, joshwcomeau.com, frankchimero.com,
craigmod.com, maggieappleton.com, stripe.press, vercel.com/blog, figma.com/blog,
remotion.dev/showcase; read.cv refused) and captured every live product and local prototype
with headless Chromium (Playwright). What carried over: raw UI with no bezel; looping clip
as a captioned figure with a poster (frankchimero.com); a pause control on ambient motion
(stripe.com/sessions); one hand-named animation per mark instead of a shared fade
(joshwcomeau.com); a ~640px measure for running text.

**Pro Archery facts (owner decision, 14 Dec 2026).** Rp10M+ monthly transactions removed (no data yet).
12,000+ SKUs replaced by 700+ products in the live catalogue: `GET https://api.proarchery.id/public/inventory-products`
returned `totalItems: 709` (published products, parent level) on 14 Dec 2026. A variant-level SKU count needs the
production DB. Phase dates come from the repos' git history: inventory from Nov 2024, location transfers in 2025,
public inventory API for the storefront Aug 2026, storefront in production as a trial since Sep 2026 (proarchery.id
shows a "trial phase" banner; /shop is still "coming soon").

**Phone cuts.** A 1600x1000 UI shrunk to a ~360px phone is unreadable, and a static crop
cuts the story. Each exhibit therefore also renders a 1080x1350 (4:5) portrait cut,
`<id>-m.mp4`: the same scene inside `video/src/lib/Camera.tsx`, a virtual camera that
zooms 1.35 to 2.0x and pans to where the action is (paths in `video/src/portrait/<id>.ts`,
rules in `video/PORTRAIT-BRIEF.md`). `<Exhibit>` serves it with `<source media="(max-width:
599px)">` and swaps the poster on phones.

## Exhibits (round 3, 14 Dec 2026): from plausible to the real screen

**Diagnosis.** Round 2 took the colours from the repos but invented layout, shell, icons and
copy. The clips read as mock-ups. Round 3 rebuilds each screen from the product's own source
and checks it side by side against a screenshot of the real running app.

**Shared tools.** Two additions in `video/src/lib`. `AppFrame.tsx` lays the UI out at a real
viewport (1280x800 by default; Pro Archery at 1440x900) and scales it to the 1600x1000 canvas,
so px values from the source are used as written: `p-4` is 16, `text-sm` is 14/20, `rounded-lg`
is the project's `--radius`. `Icon.tsx` renders each product's icon SVG verbatim (lucide paths,
Blazz's custom nav marks, VS Code codicons and seti glyphs) instead of look-alike shapes. Redline
marks, the cursor and the portrait camera stay in canvas px (`toCanvas(appPx)`).

**Nothing invented.** Real shell, and every nav item in its real order, label and icon. Real
icon library SVGs, copied from the product's `node_modules`. Real copy strings from the code or
the i18n file, in the language the product shows by default. Real components only: if the app has
no panel, the exhibit has none. Real logo assets copied into `video/public/<id>/` and loaded with
`staticFile`. Data stays fictional (names, phones, prices of a customer); structure and catalogue
are real.

**Ground truth per product.** Each product was run from a disposable scratch copy with mocked
or fixture APIs (never credentials or a production database), then captured with Playwright and
measured for computed styles.

| Exhibit | Product | What was rebuilt, and from where |
|---|---|---|
| A | Pro Archery | Real admin app, 1440x900 light theme (the round-2 clips copied a static HTML prototype that the app never renders). Inventory list (`inventory-v2`) and POS at the app's own Tailwind sizes, `globals.css` tokens, lucide 0.358.0, the app's logo and product placeholder. |
| B | MyArchery | Vite scoring app at 390x844 (working-tree keypad colours), then the deployed myarchery.id live leaderboard table at 1280x800. Copy in Indonesian as the app shows it. |
| C | CampaignForge | Form, generating view and results: consistency bar and output tabs, emerald `#10b981` on `#0a0a0a` from the shipped app, not the blue v4 prototype. |
| D | OpenCode | Real VS Code Dark Modern metrics; codicon and seti icon fonts copied from the VS Code bundle; model-picker rows formatted by the extension's own `formatModelName()`, with its hover card. Status bar reads usage as token counts and plan percentages (session, weekly, monthly); no dollar cost. |
| E | Blazz | Populated inbox and the composer's AI suggestion popover, in Indonesian. The approve/reject card and the contact panel from round 2 were round-2 inventions and are gone: the inbox has no such card (the approval queue is a separate page). |

**Verification.** Different from round 2 too. Every clip is compared against the reference
screenshot by stacking stills above it (`video`'s compare loop) and read by eye; shell, spacing,
type, icons and colour must be indistinguishable, leaving only the fictional data, the animation
state and the pencil marks as allowed differences. Loop endpoints must be identical. Pencil marks
are checked at the frame where they are fully drawn for four conditions: fully inside the canvas,
no clipping, no crossing the glyphs they mark, and no note over product text. Procedure in
`video/REDLINE-FIT.md`; portrait cuts are checked at the same frames, in the camera's 1080x1350
viewport.

**Rules.** The round-2 rules hold: fictional data, the "Rebuilt from the production UI, sample
data." caption, video with `preload="none"` and a poster, plays only while 40% visible, the pause
control. Full procedure in `video/PRECISION-BRIEF.md`.

**File size.** The lazy-loading setup is unchanged (`preload="none"`, poster, plays while visible).
After the round-3 render, `public/exhibits` holds 20 files (ten clips, `-m` portrait cuts, plus
posters) at 4.0 MB (`du -sh`: 4.0M).

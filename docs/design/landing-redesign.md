**Status:** 🟢 Active

# Landing redesign: "Redline"

**Topic:** design / ui / copywriting
**Created:** 2026-12-14
**Updated:** 2026-12-16
**Tags:** #design #landing #hero #three-js #atmosphere #redline
**Supersedes:** [01-2026-07-05 hero text and em dash cleanup](01-2026-07-05-hero-text-size-em-dash-cleanup.md) (the July hero and its copy; that document is deprecated)

---

## Quality in one line

Reads like a product spec being edited for clarity by someone who has done it for twenty years, and every claim on it can be checked.

## Idea

The thesis of the site is "most product failures are clarity problems". The page therefore behaves like a document under edit. The one highlight idea is the **editor's blue pencil**: a vague word is struck through and the precise word is written above it with a caret (‸). It is used three times only:

1. Hero: "I help businesses build the software ~~they want~~ ‸they need." (ID: "Saya bantu bisnis membangun aplikasi yang ~~keren~~ ‸berguna."). The thesis above, that most product failures are clarity problems, is still the site's argument; the hero now states the offer and uses the pencil on the word "need".
2. Method: "~~Consumer platform~~ ‸Inventory first." (the real PRO Archery story)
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

Fonts: **Newsreader** (display, quotes; editorial newspaper voice with optical sizes) and **Atkinson Hyperlegible Next** (text and UI; designed by the Braille Institute for legibility, which is the site's subject). Two families, loaded by `next/font` (self-hosted, swap, preloaded) in `components/home/fonts.ts` and applied as classes on the `[locale]` layout wrapper — shared by the home page, work-with-me, case studies, writing and 404. The legacy trio in the root layout remains only for the out-of-scope `/jual-tanah-bogor` page (see "Document pages on Redline").

Spacing scale: 4 8 12 16 24 32 48 64 96 128 160 (`--s-1` … `--s-11`).
Type scale (rem): 0.875, 1, 1.125 (body), 1.375, 1.75, 2.25, 3, then `--t-4xl` (clamp 2.5 to 4.5) and the display clamp.
Radius: square corners (2px on buttons), portrait is a plain rectangle.
Motion: `--dur-fast` 180ms, `--dur` 280ms, `--dur-slow` 400ms, ease `cubic-bezier(.2,.7,.2,1)`. Interface moves ≤ 16px; the scroll-driven section titles rise 28px (see Atmosphere). All motion is removed or frozen under `prefers-reduced-motion`.

## Bans (house rules)

No eyebrows, middot pill rows, thick left borders, decorative 01/02/03, emoji icons, hype words. Gradients and infinite animations were lifted from this list on purpose (owner decision, 15 Dec 2026, so the page feels less flat); the rules that replace them are in [Atmosphere](#atmosphere-15-dec-2026): every moving layer is decorative (`aria-hidden`, `pointer-events: none`), stops under `prefers-reduced-motion`, the cursor lamp is off on touch, and the hero canvas pauses off screen, runs at 30fps and caps DPR at 1.5. Accent only on: the pencil marks, the one primary CTA per screen, focus ring. One exception (owner request, 14 Dec 2026): the LinkedIn button in the closing is LinkedIn blue (#0A66C2, hover #004182), sized like the secondary "Copy address" button, because it reproduces the pre-redesign footer button from commit 79909e9. The colour is local to `closing.css` (`--li-blue`, `--li-blue-press`), not a Redline token. The email button stays the one primary action.

## Structure (each section has one job)

| Section | id | Job | Signature moment |
|---|---|---|---|
| Nav | — | wayfinding, language, contact | current section marked with `aria-current`; a filled "Work with me" button at the right end of the bar (to `/work-with-me`); the bar turns ink while a dark section sits under it |
| Hero | `top` | the offer + who | load choreography: pencil strikes "want", writes "need" (ID: "keren" to "berguna"); three hand-set lines |
| Ledger | — | the numbers, as a ledger row | figures count up once in view; sits on the light hero stage (paper, page ink, ink rules and labels) |
| Practice | `practice` | three ways to work with Oci | typographic list, varied scale (not 3 cards) |
| Work | `work` | proof of work | PRO Archery phases fill along a rail as you scroll; index as a two-column ledger |
| Method | `approach` | how decisions get made | second pencil edit |
| Journey | `timeline` | twenty years | sticky year numeral that changes as entries pass; each entry carries the employer's mark on a light tile |
| Proof | `proof` | what clients said | rating cue, lead quote, feature card, four reviews |
| Record | `record` | recognition + credentials | a real table/ledger; the issuer's mark beside each entry name |
| Closing | `contact` | the one action | email (primary) with copy-to-clipboard; WhatsApp in its brand green; LinkedIn button in LinkedIn blue |

## Atmosphere (15 Dec 2026)

**Owner decision.** The page read as flat. Gradients and infinite animations, banned under Bans, are allowed here on purpose, and only under the rules below. The hero portrait and the Journey employer logos are back in full colour (grayscale removed).

**Art direction: a drafting table under a lamp.** The site is a plan being drawn. Paper carries a drafting grid (32px minor lines, 160px major). A lamp follows the pointer and brightens the grid where you look. Dark sections are the night shift, lit by slow blue light. Film grain sits over the whole page.

**Layers** (`components/home/Atmos.tsx`, `components/home/styles/atmos.css`):

- **Grid:** 32px minor and 160px major lines, faded at the edges. Anchored to each section's top-left, so the hero canvas snaps to the same lines.
- **Lamp:** the same grid, brighter, shown only in a 200px circle around the pointer, with a soft 520px glow. `Lamp.tsx` owns the lamp's pointer listener and is mounted once per page; the home page and work-with-me mount it directly, and document pages mount it through `DocShell`. It writes `--lx`, `--ly`, `--lo` on each visible lamp layer, at most once per frame. `DraftCanvas` keeps its own `pointermove` listener for the crosshair.
- **Aurora:** three radial-gradient lights on 34s, 41s and 47s alternating loops. Dark sections use blue and violet; `paper` sections use pale tints.
- **Canvas** (hero only, `DraftCanvas.tsx`): construction lines draw in, hold and fade, in `--accent` on the light stage (`.on-ink` keeps `--accent-on-ink`). Horizontal and vertical runs and diagonals snap to the 32px grid, arcs carry compass points, and runs carry a mono length label. Some spawn near the pointer, and a fine pointer gets a crosshair with its grid coordinates. The pointer layer is back on the light stage (`Atmos` mounts `grid lamp canvas` again, vignette off): with the 3D scene on, the canvas sits at 0.75 opacity, and the flat grid is masked to the upper left so it does not cross the scene's own grid; the lamp still lights the grid anywhere. At most 9 strokes; 30fps; DPR capped at 1.5; paused when the hero is off screen or the tab is hidden.
- **Ruler:** a 14px tick ruler along a section's top edge. Its scaleX follows scroll (CSS `view()` timeline, entry 0% to 80%); without view-timeline support it shows finished.
- **Spill:** a 420px soft light from the section above, on the paper below it.
- **Vignette:** darkens the edges of dark sections so text areas stay calm.
- **Stage sink:** the hero's aurora and canvas drift 22vh slower than the page as it leaves (scroll-driven CSS, no JS).
- **Grain:** one fixed SVG noise layer (`.h-grain`, 5%, static, `pointer-events: none`) on `page.tsx` and `work-with-me/page.tsx`.

**Rules.** Every layer is decorative: the container is `aria-hidden="true"` and `pointer-events: none`, and no layer carries text or meaning. Under `prefers-reduced-motion`, the aurora stops, the lamp is hidden, the scroll ruler, compass and stage sink are skipped, and the canvas draws seven static strokes once. On touch screens (`hover: none`, `pointer: coarse`) the lamp is hidden in CSS, and `Lamp.tsx` exits without a fine pointer.

**Off screen.** The canvas pauses itself (`DraftCanvas`, its own IntersectionObserver). `Lamp.tsx` also watches every `.has-atmos` section and sets `is-off` on it while it is outside the viewport; `atmos.css` then pauses the aurora drift, the compass turn and the email button ring. Scroll-driven effects need no pausing, because they only advance while scrolled into view.

**Section rhythm** (top to bottom):

| Section | Surface | Layers | Notes |
|---|---|---|---|
| Stage (hero and ledger) | paper (`h-stage--light`, `--bg`, page ink) | aurora (`paper`), grid, lamp, canvas | one light block, so the grid and pale aurora run unbroken behind the hero and figures; no vignette; the Ledger has no layer of its own |
| Help | paper | spill, grid, lamp, ruler | spill from the stage above |
| Work head | paper | spill, grid, lamp, ruler | |
| Work feature | ink | aurora, vignette, grid, lamp | the feature card |
| Work index | paper | grid, lamp | |
| Practice | paper, pale aurora | aurora (`paper`), grid, lamp, ruler | compass ornament on the right, `h-practice__compass`: an SVG that draws once on view and turns once every 180s; hidden below 900px |
| Method | blueprint blue `#2238B8` | grid, lamp, ruler | radial gradients `#3552E6` and `#1A2A9C` over the blue; tokens re-pointed in `method.css` (`--ink-text` `#F4F6FF`, `--ink-muted` `#DCE3FF`, `--accent-on-ink` `#FFFFFF`, `--ink-line` white at 22%); the grid is white |
| Journey | ink | aurora at 0.55, vignette, grid, lamp, ruler | progress rail left of the list (desktop only; `--jp` set from scroll, full under reduced motion); a soft glow behind the sticky year |
| Proof | paper, pale aurora | aurora (`paper`), grid, lamp, ruler | the feature card is translucent (88% surface, 6px blur) over the aurora |
| Record | surface (`--surface`) | grid, lamp, ruler | the surface colour separates it from the pale Proof above |
| Closing | ink | aurora, vignette, grid, lamp | horizon glow along the bottom edge; the email button has an ambient ring (`box-shadow`, infinite, only with motion and a pointer, stops on hover) |

Ink nav: while a `.on-ink` section sits under the bar, the nav switches to ink (`.h-nav.is-ink`).

**Work with me page (`/work-with-me`, `components/home/Offers.tsx`).** The same system, in this order: an ink stage for the intro (`h-stage on-ink has-atmos`, with `aurora vignette grid lamp canvas`; the canvas is the same construction-line layer, drawn in `--accent-on-ink`), then "Which one fits?" (`grid lamp ruler`, paper), the list of four offers (`grid lamp`, paper), "How it works" (ink, `aurora vignette grid lamp`) and the FAQ (`aurora paper grid lamp ruler`, paper). The page does not use the hero 3D scene. It mounts `Lamp` and the grain layer, as the homepage does, and it uses the same nav with the ink mode.

**`<Atmos>` props** (`components/home/Atmos.tsx`). The parent needs `has-atmos`. `<Lamp />` must be mounted on the page once, and only pages that have lamp layers need it.

| Prop | Layer |
|---|---|
| `grid` | drafting grid, edge-faded |
| `lamp` | cursor lamp: brighter grid and glow around the pointer; sets `data-lamp` |
| `aurora` | three drifting lights; dark colours unless `paper` |
| `paper` | pale aurora tints (for paper sections) |
| `spill` | 420px soft light from above |
| `ruler` | 14px tick ruler on the top edge |
| `vignette` | edge darkening for dark sections |
| `canvas` | hero construction-line canvas (`DraftCanvas`) |

## Hero 3D scene (15 Dec 2026)

**Status.** The scene was rewritten the same day. The first version was a dark glass tower on the navy stage: 12 PBR glass plates with blueprint outlines, helical connectors, bloom and a studio HDRI. The owner rejected it as too dark, heavy and passive, "like a dark blue sheet of paper". The direction that replaced it: bring life into the bright design, not replace it with a dark animated scene. The glass tower and its post-processing are gone from `hero3d/scene.ts`, which was rewritten in full. `Hero3D.tsx` and `hero3d/tier.ts` were kept.

**Superseded (iteration 3).** The abstract module town described below was replaced, because its boxes read as generic city blocks, or as a bar chart, with no meaning. See the iteration 3 subsection at the end of this section.

**History notice.** Everything from **Idea** to **Integration** describes the town of iteration 2, which is kept as the record of how the scene was built. **Performance**, **Fallbacks** and **Dependency** below still apply to the current scene, except where marked otherwise. The current scene is described under "Hero 3D, iteration 3" and its iteration 4 and 5 successors at the end of this section. Where a value below differs from the current code, the current code wins.

**Idea.** A plan on paper grows into a working system. The scene uses the page's own drafting language: blue construction lines first, then solid white modules built on those lines, then wires and traffic. It is a town of 7 by 6 plots, not a tower. The canvas is transparent and sits over the light stage, so the paper shows through. The scene is in `components/home/Hero3D.tsx` and `components/home/hero3d/scene.ts`. Its town is generated from a seeded random source, so it is the same on every visit.

**Build sequence** (one pass on load, then the scene keeps running):
1. The street grid draws outward from a seed point over about 1.6s.
2. Each plot's outline is drawn in blue.
3. A white matte module rises out of each outline. While it rises, its edges are blueprint blue; once built, they turn pencil grey.
4. Each new module is wired to its nearest neighbour along the streets.
5. Blue packets travel along the wires and bounce between modules. A module's top lights pale blue when a packet arrives.

One module is solid brand blue (#2B45D4): "the need". On desktop in English it sits just below the word "need." in the headline.

**Motion after the build.**
- One event every 2.8s: an empty plot is planned and built next to the existing ones.
- Once the lot is full, an old leaf module (one wire) sinks back to its outline and is rebuilt later.
- Pointer: the view turns a few degrees toward the pointer.
- Scroll: the camera rises toward plan view and the modules sink back into their outlines, so the town turns back into the drawing as the reader leaves the hero.
- Reduced motion: one still frame of the finished, wired town, with no packets and no events.

**Look.**
- Orthographic isometric camera, so the plots read as a plan.
- White matte Lambert modules. Lighting is a hemisphere sky light and a soft sun. Shadows were PCF soft shadows in iteration 2 (the current scene uses `PCFShadowMap`), cast onto a `ShadowMaterial` tinted blue-slate at opacity 0.12.
- No tone mapping and no post-processing: no bloom, no composer, no PMREM, no dust.
- MSAA antialiasing.

**Layout** (town centre, as a share of the canvas):
- 1200px and up: 78% across, 64% down.
- 900 to 1199px: 77% across, 66% down.
- 600 to 899px: top right.
- Under 600px: top, faint.

**Integration.**
- The canvas (`.h-hero__gl`) sits inside the hero header, behind the content. It runs up behind the nav.
- A CSS mask fades it toward the headline (left) and the figures (bottom), retuned for the light stage.
- With the scene on, the headline letters get a paper-coloured halo (`rgba(248,249,251,…)`, the light stage colour, `.h-stage.has-3d .h-hero__line`), so the drawing does not sit behind the text at full contrast.
- With the scene on, the `DraftCanvas` layer is raised to 0.75 opacity on the light stage (it was 0.35 for the dark stage, which hid the crosshair and coordinates on white paper).

**Performance.**
- Tiers `none`, `low`, `mid` and `high` come from `components/home/hero3d/tier.ts`, based on WebGL2 support, the GPU renderer string, core count, device memory and pointer type. Add `?tier=low` (or any tier) to the URL to test a tier.
- three.js is loaded lazily when the browser is idle (`requestIdleCallback`, 1.2s timeout).
- The scene renders only while the hero is on screen (IntersectionObserver) and the tab is visible.
- DPR is adaptive. Each tier has its own range (`TIER_DPR`: low 0.6 to 1, mid 0.75 to 1.5, high 1 to 1.75). A level that proved slow sets a ceiling. The ceiling is lifted again after 30 seconds of fast frames, so the scene can retry a higher level.
- Measured 15 Dec 2026 for the iteration 2 town, on a 120Hz desktop display with the hero in view: about 111 fps at DPR 1.75, with no console errors. The glass tower managed about 86 fps only after dropping to DPR 1.45. Both figures belong to those versions. The iteration 3 figures are under "Implementation notes" below.

**Fallbacks.**
- No WebGL2, a software renderer, or Save-Data: the CSS stage alone.
- Reduced motion: one still frame, with no animation.
- Context loss: the canvas fades out and the CSS stage remains.

**Dependency.** `three` `^0.187.0` and `@types/three` `^0.187.0`, added in commit `df50e5b`, the light-stage commit (`package.json`). Remotion is not used for this scene. The Bans section does not forbid WebGL or new dependencies, so nothing in it needs superseding.

### Hero 3D, iteration 3: from paperwork to one working system

**Brief (owner, 15 Dec 2026).** Keep the bright blueprint direction: white paper, a subtle grid, isometric view, blue accent, moving lines, staged construction. Replace the generic boxes with objects that mean something for "I help businesses build the software they need". The animation has five phases: Emergence, Construction, Connection, Activation and Operation. It must read for a visitor who is not technical. The paper must be brighter, because the previous paper read blue-grey.

**Three directions explored.**
1. **One app assembled** (blueprint to working software). One large isometric phone or browser is assembled layer by layer: wireframe, then components, then live data. It says "software" well but says little about "business", and it does not show the owner's real work, which spans shop, stock and chat. Once built, there is little left to watch.
2. **Miniature business district** (living digital architecture). A shop, warehouse, office, phone and server form a small town joined by data roads. It is the easiest to read, but with no "before" it shows a result, not the help.
3. **From paperwork to one system** (business problem to solution). Chosen. Described below.

**The chosen direction.** Loose paper slips, receipts and notes lie scattered on the drawing. They stand for the manual state that the Help section describes: stock written down in several places, paper and spreadsheets, the same work done again and again. Then the scene runs in order:
1. **Emergence:** the blueprint lines draw in, and the slips lie on the paper.
2. **Construction:** the slips are gathered into planned plots, and recognisable miniatures are built from them around one blue data core, "the need". In the English headline the core sits below the word "need". The miniatures are a shop with an awning (sales), stock shelves with cartons, a phone with chat bubbles (WhatsApp orders), a laptop showing an online shop, a dashboard with a live bar chart, gears (automation of repetitive work) and a printer that issues reports.
3. **Connection:** wires join each miniature to the core.
4. **Activation:** an order arrives from outside the lot at the shop, the phone or the online shop. It travels to the core, a carton leaves the shelf, a bar on the dashboard grows, the gears turn and a report prints.
5. **Operation:** the system keeps running, and the cause and effect stays visible. Something meaningful moves after the build, without a rebuild.

**Why this one.** It maps one to one onto the site's own problems and proof: PRO Archery (stock, POS and online shop), Blazz (WhatsApp) and MyArchery (paper to app). It shows a before and after, and it keeps something happening once the build is done.

**Criteria.** Each direction was judged on relevance to the positioning, clarity for a visitor who is not technical, aesthetics, motion, and performance. For performance, the limits are the same as for the town above: one orthographic camera, no post-processing, shadows from one sun, and instanced packets.

**Implementation notes (15 Dec 2026, branch `feat/landing-redline`).**

*Files.* `components/home/hero3d/scene.ts` is rewritten. The new file `components/home/hero3d/screens.ts` makes the screen images (shop page, chat, paper, note, blank). Each one is a cached canvas texture, so it is drawn once.

*Objects.* A shop with a striped awning and a sign that bounces. Stock shelves with six cartons; one carton leaves per order and is restocked 4 to 7 seconds later. A phone with chat bubbles: a customer message, then an automatic reply 0.7 seconds later. A laptop with an online-shop screen, where one product card highlights per order. A dashboard with six bars that shift and grow per order. Gears that turn slowly and speed up per order. A printer that prints one sheet onto a stack every other order, then a signal leaves the drawing for the owner. The centre piece, "the need", is a blue app icon with a white tick and a small window title bar (three dots), floating over a two-disc white plinth. The first version used a blue database stack. A reader with no technical background said the cylinder meant nothing to them, so it became an app icon. A second reader took the bare tick for an approval stamp, so the title bar was added to make it read as an app. The icon floats and bobs gently, and hops when an order reaches it.

*Phases.* One timeline, no rebuild loop.
- Emergence: the grid draws outward over 1.8 seconds. 22 paper slips and notes flutter down onto it.
- Construction: plots are drawn in blue one at a time, every 0.8 seconds. Slips are swept into their plot. Parts drop, pop or grow under a blue construction frame, which fades once the part is built.
- Connection: an L-shaped wire runs from each module to the core. The printer is wired through the gears.
- Activation: the core's first packet switches each module on. Screens change from blank to content, bars rise, gears start.
- Operation: an order arrives from outside the drawing about every 2.9 seconds on average (the gap varies between 2.3 and 3.5 seconds), into the shop, the phone or the laptop. It goes to the core, then to stock and the dashboard. Every other order goes on to the gears and the printer.

*Materials and rendering.* Solid parts use `MeshStandardMaterial`: matte white, pale blue, blue accent, kraft for the cartons. Screens use `MeshBasicMaterial`, so they stay unlit. Modules use `RoundedBoxGeometry`. The shadow map is `PCFShadowMap`. `PCFSoftShadowMap` was removed in three r187 and logged a warning. The grid is wider (plus or minus 13 units), and each vertex has an alpha value that fades out from the centre.

*Paper.* The brighter paper applies to the hero stage only. `.h-stage--light` uses `--bg` `#F8F9FB`, with a gradient into `#EEF1F4` at the bottom. The global `--bg` is unchanged. The paper aurora tints are paler (`#C9D3FF` at 0.26, `#CFEAFF` at 0.24, `#E3DAFF` at 0.18), and the text halo is matched to them. `--text-muted` on `#F8F9FB` has a contrast of 6.81:1.

*Layout numbers* (`scene.ts`, `applySize`). The core's position as a share of the canvas (across, down) and the world units across it: 1200px and up 76.5%, 67.5%, span 25; 900 to 1199px 74%, 69%, span 24; 600 to 899px 77.5%, 22%, span 21; under 600px 87%, 12.5%, span 29. The visible height is never less than 11 units.

*Composition.* On desktop, the core sits under the word "need". Tall objects are right of the headline and short ones sit at the back. On tablet (600 to 899 px), the scene is right of the headline. It used to sit bottom right, where it overlapped the portrait caption. On a phone (below 600 px), the scene is small and sits right of the short first headline lines. A mask fades it out before the lead.

*Checks run.*
- `tsc` is clean.
- The production build passes with `next build --webpack` in an isolated copy. Turbopack failed in that copy only because `node_modules` was a symlink.
- The hero scene chunk is 23.4 KB raw, 9.7 KB gzipped.
- 120 fps at device pixel ratio 1.75 on a 120 Hz Mac.
- No console warnings after the shadow fix.
- The scroll sink works.
- Layout checked in 768 px and 390 px iframes and in a 490 px window.

*Review fixes (Haiku subagent reviews).*
- The shop wall's resting transform was captured before it was positioned, so the roof floated after the build.
- The printer stack overrode its build pop.
- With reduced motion, the phone showed only one bubble.
- Swapped screen materials were not disposed.

*Not verified.* The reduced-motion still frame in a real browser. Real tablet and phone devices (only the iframes and the window above).

### Hero 3D, iteration 4: craft and rendering fidelity (15 Dec 2026)

**Brief (owner, 15 Dec 2026).** Keep the concept: bright isometric white-and-blue digital ecosystem, blueprint grid, connection lines, the same eight modules and the same story. Upgrade only the execution: much richer object detail (large, medium and small tiers of detail; bevels; layered depth; frames, panels, insets), premium rendering (studio environment light, soft shadows, ambient occlusion, Khronos PBR Neutral tone mapping, edge light), premium materials (ceramic white, satin, frosted acrylic, thin metal trims, glow accents), a refined activity layer, stronger composition and hero presence, and small storytelling details on every module. "Keep the concept. Upgrade the craft."

**Files.** `hero3d/` is now a small set of files with one job each:
- `scene.ts` — orchestration only: timeline, framing, camera, router, the blueprint grid shader and the state still.
- `stage.ts` — the render pipeline: a PMREM studio environment (white ceiling, pale blue floor, warm key panel, cool fill, rim strip), a warm key light casting VSM shadows, a cool rim light, a hemisphere fill, a transparent blue-slate ground that catches shadows, and, on the high tier, an EffectComposer chain: MSAA sRGB render target → GTAO → a final pass that applies Neutral tone mapping and sRGB to un-premultiplied pixels (so edges stay clean over the page). MSAA samples scale with pixel count: 4 on small or low-DPR canvases, 2 on medium, 0 on large high-DPR ones. `Tune` lets a dev caller override the numbers.
- `kit.ts` — shared materials (`white`, `offwhite`, `pale`, `soft`, `blue`, `blueDeep`, `grey`, `recess`, `metal`, `ink`, `kraft`, `tape`, `paper`, `glass`, `glassBlue`, `glow`, `screen(map)`), `MeshPhysicalMaterial` with clearcoat on mid/high and `MeshStandardMaterial` on low (physical-only keys are stripped, so no console warnings), and cached geometry helpers.
- `modules/<key>.ts` — one file per module, same eight keys, pad sizes and story as iteration 3. `modules/index.ts` holds their positions.
- `wires.ts` — connection lines as anti-aliased ribbons with rounded corners and round caps, drawn on by progress, carrying pulses drawn in the shader (bright head, tail, halo); ports are rings with a dot that flash on arrival.
- `base.ts` — the two-layer pad, the plot outline ribbon, the soft contact-shadow decal, the construction frame.
- `assemble.ts` — the parts timeline shared by the scene and dev previews.
- `merge.ts` — once a module's last part lands, its still meshes are merged per material (objects listed in the module's `dynamic` are left alone): full-frame draw calls fell from 1600 to 810 with all passes counted.

**Lighting numbers.** Key `#fff6ea` at 0.85, rim `#dfe8ff` at 0.3, hemisphere 0.1, environment 0.42, exposure 1.0. Shadows: VSM, 1024 map (the blur gives the softness; PCF left streaky penumbras on white), radius 8, blurSamples 20, shadow intensity 0.75; ground `ShadowMaterial` `#2a3f8f` at 0.3. Ambient occlusion (high tier): radius 0.32, 32 samples; the denoise blurs across depth and normal edges (depthPhi 4, normalPhi 1, radius 6, 3 rings, 32 samples, blend 0.5). Three's stock denoise left salt-and-pepper speckle at silhouettes; the blur across edges cleans it and leaves the canvas alpha untouched. Low tier is plain standard materials with PCF shadows and no AO.

**Objects.** All eight modules were rebuilt, keeping their behaviour:
- `core` (now h 2.3, the focal anchor): stepped plinth with a blue light channel, data column with stacked discs, orbit ring with satellite chips, the app tile layered as white back plate, blue front slab, inset title bar and raised tick, connector sockets.
- `shop`: two-step base, piers around a recessed display window (goods, price tag, glass), door with frame and pull, scalloped striped awning, roof sign on legs with an abstract wordmark, side window, parapet, hatch, vent, lamp, planter; roof stays below 1.0.
- `stock`: perforated uprights, shelf beams with lips, cross-bracing, eight cartons with tape, labels and barcodes, a blue index plate, a hand scanner, a pallet and a floor zone.
- `phone`: metal frame band, glass front, camera island, side buttons, stand with hinge, chat header and bubbles, typing dots, badge, dock LED.
- `laptop`: metal shell, dark bezel, keyboard well with key rows, trackpad, shop screen, highlight, cursor, floating cart card, count dots.
- `dash`: monitor with chin, neck and base; sidebar, top bar, raised KPI cards, line chart, donut and table; real raised bars that move; live badge.
- `gears`: housing with a recessed gear bay and bezel, two meshing gears with spokes and hubs (12:8), motor with cooling fins and flange, control box with readout.
- `printer`: rounded body, separate cover, output tray and slot with lip, console with display and buttons, paper stack with a printed sheet, input tray with sheets, sent tab.
- Every module returns `dynamic`: the objects it still animates after the build, so the merge never freezes them.

**Composition.** On desktop the scene again fits itself into the room between the headline and the buttons, now measured from the real DOM: tight glyph boxes (via Range) of the headline lines, the lead and the buttons. The last headline line is short, so to the right of its last word the room rises to the line above; the cluster's diamond extent is measured from the actual mesh boxes and fitted, with its apex allowed into that upper room while its upper-left edge clears the last word. At 1440x900 this gives about 59.5 px per world unit. From 900 to 1199 px the lead is stacked and there is no free column, so the scene steps back to 45% opacity behind the lead, which gets the same paper halo as the headline. The desktop bottom mask fade moved to 86% to 95%; the fit, not the mask, keeps the scene clear of the buttons.

**Checks.** `tsc` clean. Dev-server console clean at 1440x900 (live, construction phase, reduced-motion still), 1920x1080, 1024x768, 390x844, mid and low tiers, and scrolled. Frame cadence on the 120 Hz Mac (headless Chromium, ANGLE Metal) at 1440x900: high 12.8 ms mean at DPR 1.75 (2520x1554 canvas), mid 8.3 ms at DPR 1.5, low 8.3 ms at DPR 1. Whole frame, all passes on high: 810 draw calls, 1.55M triangles.

**Not kept.** The dev-only preview pages under `app/[locale]/dev-preview/` used to iterate module by module were removed after the pass. The dev hooks in the scene (`view`, `stats()`, `measure()`, `canvas.dataset.frame`, `Tune`) remain; they do nothing unless called.

### Hero 3D, iteration 5: the loose paperwork, rebuilt (16 Dec 2026)

**Brief.** Keep the iteration 3 story (manual paperwork becomes one working system) and the iteration 4 craft (eight modules, studio lighting, wired activity). Rebuild only the opening clutter: the 22 random flat slips are replaced by a curated set of printed documents. A persistent board or device was considered and rejected; the scene has none.

**Files.** `hero3d/documents.ts` is new: five cached `CanvasTexture` faces, drawn as large flat editorial shapes with no readable text — brief 768x560 (the hub), wireframe 768x480, dashboard 768x480, spec 512x720 and roadmap 512x720. `hero3d/paperwork.ts` is new: eleven solid, flat-lying sheets with a white body slab, a rim, a matte printed face and a soft blue shadow; it owns their fall and gather motion. `screens.ts` no longer exports `makeScreen` or draws the old shop/chat/paper/note/blank images; it keeps the `C` palette, `roundRect`, `fillRound`, `makeCanvasTexture` and `disposeScreens` helpers used by the document faces. `kit.ts` adds the `doc(map, selfLit)` and `docRim` materials. `scene.ts` drops its old slip block and calls `paperwork.update` in the frame loop; the module layout, plot timing and wires are unchanged from iteration 4.

**Layout.** The eleven positions are hand-set, not random: they clear every module pad and sit at least about 0.13 world units apart. The largest sheet is the product brief (1.37x1.0 world units, lower-right); it is the visual hub, with an accent-blue rim, a slightly stronger shadow and a brighter printed face. Supporting sheets are landscape (about 1.0x0.64) or portrait (0.66x0.93), with the periwinkle `docRim`.

**Phases.** Emergence: the grid draws outward over 1.8 seconds while the sheets flutter down from 0.9 world units above their resting slots, staggered from 0.3 to 1.25 seconds, and settle flat. Construction: plots are drawn from 2.5 seconds at 0.8-second intervals; 0.1 seconds after a plot's plan time the sheets assigned to it sweep into that plot and shrink away as its miniature assembles. Connection, Activation and Operation are the iteration 3/4 timeline, unchanged. Under reduced motion the still frame contains the finished system, with no loose sheets.

**Checks (16 Dec 2026).** `tsc --noEmit` clean (exit 0). Loaded `/en` in headless Chromium (Playwright, Chromium for Testing, ANGLE Metal) at 1440x900, 1920x1080, 1280x800, 1024x768, 768x1024 and 390x844, with `?tier=mid` at 1024/768 and `?tier=low` at 390; also checked `?tier=low` and `?tier=mid` at 1440 and `prefers-reduced-motion: reduce` at 1440 and 390. No browser console errors or warnings, WebGL2 canvas present, no horizontal page overflow. Headless frame pace at 1440 on the high tier: 106.5 fps mean (9.39 ms/frame, median 8.4 ms, p95 16.7 ms). Production build in an isolated copy (`NEXT_PUBLIC_SITE_URL=https://ltmoerdani.com npx next build --webpack` in `/tmp/h3d-build/repo`): exit 0, 23/23 static pages, with two non-fatal Next font override warnings for Atkinson Hyperlegible Next. Committed on `feat/hero3d-premium-fidelity` and later merged to `main` in `c503ad1`; production deployment not verified here.

## Section notes

**Hero.** Both languages set the headline in three hand-broken lines. English: "I help businesses" / "build the software" / "they ~~want~~ ‸need." The struck word and its caret close line 3, and the correction follows it. Indonesian: "Saya bantu bisnis" / "membangun aplikasi" / "yang ~~keren~~ ‸berguna." (The pencil correction was first written as "diinginkan" to "butuhkan"; it was judged ambiguous and too wide, see the audience audit.) `Redline` is split into two exported halves, `RedlineFrom` (strike, optional caret) and `RedlineTo` (correction, caret optional, default on), so the two halves can sit on different lines; each half carries its own `is-on` and they animate as one sequence. The Indonesian headline still uses the combined `Redline` on line 3. At 480px and below the headline size is `clamp(1.875rem, 9.4vw, 2.75rem)` in place of `--t-display`, so the three hand-set lines hold down to 320px; from 481px up it is `--t-display`. Below 1200px the lead stacks above the two buttons, because the body column is then too narrow for both; at 1200px and up they sit side by side, the lead in the flexible column and the actions in an auto-width right column. The gap between the nav and the headline was 64px larger than intended (owner report, 15 Dec 2026, `FIX-13`). `.h-nav + main > .h-stage:first-child` pairs `margin-top: -64px` (the stage runs up behind the sticky nav) with a `padding-top` that used to be 64px as well, so the stage painted behind the bar and then added another 64px of blank paper under it. The `padding-top` is gone; the margin stays, and the hero's own top pad (`clamp(64px, 10vw, 152px)`) keeps the content clear of the bar. Below 900px that pad drops to `var(--s-7)` (48px), so a `@media (max-width: 899px)` block restores `padding-top: 64px` on the stage for phones and tablets only. The layout, the type sizes and the two-column foot are unchanged. The hero and the Ledger share one light stage (`h-stage--light`: paper and page ink, not a dark block). The portrait is in full colour (owner request, 15 Dec 2026; the grayscale filter is gone) on a `--surface` plate with a blue-slate shadow and a `--line` ring, in a frame (`.h-hero__frame`) with corner crop marks in `--accent`. The construction-line canvas behind the stage is described under Atmosphere.

**Work index.** "Products built, and one book" is a two-column ledger spanning the full frame (`h-full`, not the 9fr body column): a 1.5px `--text` rule on top, 1px `--line` rules between rows and between columns. Each row now has a footer meta strip (hairline top rule) separating `kind` (muted, type of product) from the proof line (ink, semibold, with an accent pencil tick): MyArchery 8,000+ active users; OpenCode installs/rated 5.0; Novaliners AI Builder Cup 2026 entry; book validasiidebisnis.com; others kind only. Body text is `--t-md`/1.55 with a 52ch measure and row gap `--s-4`. Rows without an exhibit (JAKI, Novaliners) carry text only. The book closes the ledger on a full-width row; its cover shows at 220px on desktop and is never hover-only. The cursor-following preview (JS pointer loop plus fixed-position image box) is gone; a linked row now moves its title 12px and its arrow 4px on hover. Exhibits sit at the bottom of their cell (`margin-top: auto`) and their captions reserve two lines (`min-height: 2lh` at 900px and up), so both exhibits in a row start level. Below 900px the ledger is one column and the book cover becomes a 16:9 thumb.

**Journey.** Each entry carries the employer's own mark on a light tile. From 1200px up the tiles sit in a third grid column at the right of the row; below 1200px a marks column would squeeze the role and text, so the year line takes `when marks` and the tiles sit right-aligned on it; below 420px, where two tiles no longer fit beside the year, they get their own row under it. Tiles are pure white (`#fff`, not `--surface`, because two logo files carry a baked-in white plate), 52px tall (44px on phones), with the 2px radius; the mark is capped at 132x28px (104x24px on phones), and its display width and ratio are set inline so the box is reserved before the lazy file loads and the row does not re-wrap. Tiles are always full colour at full opacity, resting or active (owner request, 15 Dec 2026; the earlier grayscale filter and 0.72 resting opacity are removed). Marks are decorative (`aria-hidden`, empty `alt`) because the organisation is named in the text. Every entry now carries its own logo: PRO Archery, Reka Cipta Digital, Plaza Digital Solusi, Trimedia Global Kreasi, Photomobs, McDermott International (the 2009–2011 badge lockup, not today's wordmark), and Batavianet plus BINUS Center as two tiles on the one 2007–2009 entry. The Plaza and Trimedia files are owner-supplied (Dropbox, 14 Dec 2026) and keep the name inside the lockup, per the owner's request; a lockup tile is taller (76px, 62px on phones) and its mark cap is 290x54px (224x42px), so the wordmark stays legible. At owner request on 16 Dec 2026 the two Plaza Digital Solusi roles (2018–2020 Product Manager and 2020–2021 Head of Product) were merged into one 2018–2021 entry, role "Product Manager → Head of Product", keeping every fact (MyHalalTrip/Pesantren Go Digital with Telkom Indonesia, active users +35%, product users +40%, new versions in half the time, the small-experiments line) and one lockup tile. The timeline now has 7 entries. Assets live in `public/logos/timeline/`.

**Proof.** The body column runs: heading, intro paragraph, rating cue, the lead quote (display type, opening mark hangs left), then a row with one filled `--surface` feature card (5fr) and the four remaining reviews on hairline rules in two columns (7fr) from 1200px up. Below 1200px the card stacks above the list. The list itself is two columns between 640px and 1199px and from 1200px up, one column otherwise. The rating cue is now a compact `--surface` chip with five ink stars, `5.0` and a link to the public Fiverr profile (`https://www.fiverr.com/ltmoerdani`); note text is "Fiverr · business plans & model canvas" (EN) / "Fiverr · business plan & business model canvas" (ID). Attribution is now avatar + stacked name/country with an inline flag, not `handle | country` with a hairline: four reviews use real 100x100 profile photos from Fiverr stored in `public/reviews/` (`almutaz-bellah.jpg`, `yashica23.jpg`, `gederay.jpg`, `brampyvich.jpg`), and `salatas`/`asudradji` use an italic serif monogram tile. Avatar sizes: 40px lead, 36px feature, 28px list items. Each review's attribution sits at the bottom of its cell. The stars stay ink and there is no Fiverr logo; the flags are full-colour country flags.

**Help.** Three layers: a client quote in display Newsreader `--t-xl` with one key phrase wrapped in `<mark class="h-help__mark">` (accent at 15% tint, `box-decoration-break: clone`), what I do in `--t-md` ink, and a `--surface` evidence slip with a 1px `--line` border, 2px radius, a pencil-tick SVG in accent (from `Marks.tsx`) and label "Done before"/"Pernah dikerjakan"; evidence text is `--t-sm` ink. Linked evidence keeps the case-study link. On mobile the slip padding tightens to `--s-3 --s-4`.

**Ledger.** Each figure has a decorative mark inside its `<dd>` (valid dl content; visual order value → mark → label via flex `order`), in a fixed `min-height: 26px` slot: "2007–2026" text, PRO Archery logo (`/logos/timeline/pro-archery.png`, 640×132, height 22px), MyArchery logo (`/myarchery-logo.svg`, 181×35), VS Code mark (inline SVG from `Marks.tsx`, brand blue `#007ACC`), and three flags Norway/United States/Indonesia. All marks are inside `aria-hidden` wrappers; the dt labels stay. Shared inline marks live in `components/home/Marks.tsx`: FlagId, FlagEn, FlagNo, FlagUs, VsCodeMark, PencilTick — one shared source, no icon dependency, no emoji flags.

**Nav.** The EN/ID two-link group is replaced by one compact icon-only Link in `.h-nav__end` showing the TARGET language's flag (FlagId on EN pages, FlagEn on ID pages), 44×44 min target, 24×16 SVG, `aria-label` in the current page's language ("Switch to Bahasa Indonesia" / "Ganti ke English"), `title` names the target language, `hrefLang` kept and `lang` removed so the label is spoken in the page language; tooltip/label is not visible text. There is no separate mobile sheet language block — the toggle stays in the bar at all widths. Mobile ≤559px tightens gaps and padding; an extra `max-width: 359px` block (bar padding 8px, mark `--t-sm`, end gap 4px, CTA padding 6px, menu padding 8px) keeps 320px overflow at 0 for both locales.

**Record.** The issuer's mark sits small beside the entry name in both tables (no wider than its slot, at most 32px tall), as attribution, decorative (`alt=""`) because the issuer is named in the text. The mark sits in a fixed slot (72px in Recognition, 56px in Credentials, 48px on phones) that stays empty on rows without a mark, so every title starts on the same edge and a wrapped title hangs under itself; the title text, not the mark, gives the cell its baseline, so year and note stay level with the title's first line. The name column is 40% (Recognition) and 44% (Credentials) wide so titles hold to two lines; its display width and ratio are set inline so the box is reserved before the lazy file loads. Recognition: Asosiasi Muslim Startup Indonesia (owner-confirmed 14 Dec 2026; its acronym is also used by the venture-capital association, so the issuer had to be pinned down), 1337 Ventures (its published logo is a black plate, shown as is) and SBM ITB (2019-era colour lockup, the only colour version the school publishes). "Meet the Builders" carries the official Hack2skill gradient logo (`public/logos/record/hack2skill.svg`, 404.588×152.331 viewBox, transparent background, brand asset from hack2skill.com brand guidelines, added at owner request 16 Dec 2026); the issued badge figure remains below the table. Credentials: PERPANI national emblem (judge licence), ITB (MBA), BINUS University (S.Kom.). None for Languages. Assets live in `public/logos/record/`. The badge figure under the awards table no longer has its own top rule; the table's last rule already separates it.

**Copy.** CampaignForge in the Work index says "5 self-hostable landing pages" (EN) and "5 landing page yang bisa self-host" (ID). The OpenCode writing post (`lib/blog.ts`, EN and ID) says the status bar shows token counts and the percentage of the plan allowance used, not a money amount.

**Closing.** Four actions in one row: the email button (primary, `--accent-on-ink` on the dark surface), "Copy address" (secondary, label flips to "Copied" for 2s, width held at 10.5em), WhatsApp (`.h-btn`, brand green `#25D366` with an ink label, local to `closing.css`), and LinkedIn (secondary-sized, LinkedIn blue, official "in" mark as an inline SVG). The LinkedIn button is the owner-requested exception recorded under Bans; its hover overrides the generic `.on-ink .h-btn:hover` fill so it darkens to #004182 instead of turning white.

## Facts to preserve

All facts in the old components are carried over unchanged (8,000+ MyArchery users, live OpenCode installs via `/api/installs`, 3 continents, 20 years, 5.0 rating, the timeline roles and dates, awards, credentials, email, LinkedIn), except the two copy corrections above: CampaignForge says five landing pages, and the OpenCode status bar is described as token counts and plan percentages. MyArchery is 8,000+ everywhere (owner decision, 14 Dec 2026).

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

**Proof provenance (verified 16 Dec 2026).** The six quotes in `Proof` are verbatim reviews from the public Fiverr profile (`fiverr.com/ltmoerdani`, reached through a reader proxy because Fiverr returned HTTP 403 to direct bot requests): five on the Business Plans for Startups gig and one (yashica23) on the Business Model Canvas gig, all 5.0. Quote texts were corrected to the exact Fiverr wording, including typos; the side note, intro and rating note now say "business plan or business model canvas". Reviewer avatars were downloaded from the same public profile on 16 Dec 2026. Dates, per-quote scores and per-quote channel are still not shown.

**Organisation marks provenance (14 Dec 2026, updated 16 Dec 2026).** The Journey and Record marks are third-party trademarks, taken from each organisation's own website (two from the Wayback Machine because the sites are gone), shown only to say where the work or the credential came from. They are not endorsements. The marks are unmodified except for resizing and, for PRO Archery, repainting its white wordmark dark so it reads on a light tile; the Hack2skill mark is the official brand-guidelines asset. The Fiverr logo is still deliberately not used (Fiverr's terms restrict using its mark alongside seller ratings as marketing); the rating cue stays text, now a link to the profile.

## Exhibits (round 2, 14 Dec 2026)

**Diagnosis.** Round 1 was typographically sound but almost all text: product evidence only
appeared on mouse hover, and the PRO Archery panel was a timeline with no product in it. A
spec without attachments.

**Direction: Redline + Exhibits.** The work is shown as exhibits attached to the spec. Each
exhibit is a short loop that rebuilds a real product screen from its source code (the
Zertifico method), then the same blue pencil from the hero annotates it: one circle or
underline, one short margin note in Newsreader italic. The pencil is the only thing that
belongs to this site; the UI keeps each product's own brand.

| Exhibit | Product | Rebuilt from | The point it makes |
|---|---|---|---|
| A | PRO Archery | `RCD/proarchery/Inventory/frontend` inventory + POS | inventory had to hold before the till could sell |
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
`cd video && npm run render` writes `public/exhibits/<id>.{mp4,jpg}` at 1280x800 (H.264 only: VP9 came out larger; size after the round-3 render is given under [Exhibits, round 3](#exhibits-round-3-14-dec-2026-from-plausible-to-the-real-screen); lazy-loaded).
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

**PRO Archery facts (owner decision, 14 Dec 2026).** Rp10M+ monthly transactions removed (no data yet).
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
viewport (1280x800 by default; PRO Archery at 1440x900) and scales it to the 1600x1000 canvas,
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
| A | PRO Archery | Real admin app, 1440x900 light theme (the round-2 clips copied a static HTML prototype that the app never renders). Inventory list (`inventory-v2`) and POS at the app's own Tailwind sizes, `globals.css` tokens, lucide 0.358.0, the app's logo and product placeholder. |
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
posters) at 4.0 MB (`du -sh`: 4.0M). That is the figure at that time: on 15 Dec 2026 the folder holds 24 files (`du -sh`: 5.7M).

## Refinement pass (15 Dec 2026)

A UX audit against the 30 Laws of UX (Yablonski), checked on rendered pages at 1440, 820 and 390px. Identity, tokens and copy voice unchanged. Changes and the law behind each:

- **Practice** ends with "Not sure which one fits?" and a secondary button "Tell me where you are" to `#contact` (ID: "Belum yakin mana yang pas?" / "Ceritakan posisi Anda"). The heading asks the reader to pick, and the list had no way to act on the pick (Hick's Law, Goal-Gradient). The rows' hover shift is gone: they are not links, and motion implied they were (Law of Similarity).
- **Nav** order is How I help, Work, How I work, Writing, Contact (Journey has no nav item): contact last, where visitors look for it (Jakob's Law, Serial Position). "Work with me" is no longer a text link; it is a filled button at the right end of the bar (15 Dec 2026, owner request). The mobile sheet moves focus to its first link on open and back to the Menu button on Escape or Close.
- **Ledger** no longer leaves an empty ruled cell: from 600 to 1099px it is three figures over two wider ones (a 6-column grid), and on phones the fifth figure takes the full row (Law of Prägnanz, Common Region).
- **Hero** buttons are full width and stacked at 480px and below (Fitts's Law).
- **Proof** intro no longer repeats 5.0, which the heading and the rating cue already state (Occam's Razor). EN: "What I can’t tell you yet is whether this approach scales past a handful of sessions per founder. So far it hasn’t needed to."
- **Exhibits** start their first play at 0.3s: every clip opens on blank paper and fades in, so starting at 0 swapped the poster for a blank frame (Doherty Threshold, perceived performance). The loop still fades through the paper (manual `onEnded` rewind to 0, `loop` attribute removed). The caption row is now the figure's `figcaption` (it was a `figcaption` nested in a `div`, which is invalid).
- **Accessibility:** the document `lang` follows the locale (`components/HtmlLang.tsx`; the root layout's `lang="id"` was wrong on /en). Ledger `aria-label`, the badge alt text and the Record header cells are localised; external Work rows announce that they open a new tab.

Known and left as is: the closing row has three filled colours (email in `--accent-on-ink`, WhatsApp green, LinkedIn blue), the LinkedIn colour an owner decision recorded under Bans; it weakens the email button's isolation (Von Restorff). Novaliners and JAKI have no exhibit.

## Section polish (16 Dec 2026)

**Owner brief (7 points).** Flag language switch; iconic ledger marks; Help hierarchy; Work index hierarchy; merge Plaza roles; Fiverr reviews trust cues; Hack2skill mark.

**Changes.** Nav language group becomes one icon-only target-flag toggle in the bar at all widths, with the target at 44×44 and accessible label in the page language. Ledger figures get decorative marks in their `<dd>` slots. Help gets the three-layer hierarchy (quote, explanation, evidence slip). Work index rows get a footer meta strip with kind and proof. The two Plaza roles merge into one 2018–2021 entry; the timeline has 7 entries. Proof gets the linked `--surface` rating chip, real Fiverr avatars and stacked name/country attribution; all six review texts were aligned to the exact Fiverr wording found during this pass. Record gets the official Hack2skill gradient logo on "Meet the Builders". `components/home/Marks.tsx` was added as the single shared source for FlagId, FlagEn, FlagNo, FlagUs, VsCodeMark and PencilTick (no icon dependency, no emoji flags); reviewer avatars in `public/reviews/` and the Hack2skill asset in `public/logos/record/` were added. The Fiverr logo was not added: the terms restriction recorded above still applies.

**Laws of UX.** Similarity, Common Region and Proximity group the ledger mark with its figure, the Help evidence with its layer, and the Work meta strip with its row. Chunking and Serial Position keep the seven timeline entries and the figure order readable. Von Restorff isolates the rating chip, the pencil tick and the flag toggle. Recognition over Recall favours real logos, flags, avatars and the target-language flag over a text language label. Occam's Razor removes the duplicate language links, the `handle | country` hairline and the repeated service wording. Jakob's Law and Fitts's Law favour a familiar, 44×44 language toggle in the bar. Aesthetic-Usability is the overall test: the page still reads as one drafting document.

**Verification (16 Dec 2026).** `tsc --noEmit` exit 0. Isolated `next build --webpack` exit 0 (23 pages; two non-fatal Atkinson font override warnings). Headless Chromium at 1440×900 and 390×844 for EN and ID, nav checks at 320/360/390 (0px horizontal overflow both locales), EN↔ID toggle navigation verified, ink nav verified over Journey, all six proof items reveal on scroll, and no browser console errors or warnings.

## Document pages on Redline (16 Dec 2026)

**Why.** After the landing redesign, the case studies, writing index, article pages and 404 still ran the legacy system: warm paper `#F8F7F3`, forest accent `#2E5D4B`, Archivo + Instrument Serif italic + JetBrains Mono, inline style objects, `CaseNav`/`LangToggle`/`Reveal`, rounded 16–99px cards and fade-up on every block. They read as a different site. They now extend the Redline system rather than repeat the landing layout: an annotated document — ink stage, margin column for notes/meta/tags, body column for the reading, drafting grid under a lamp, paper bands and an ink footer.

**Shared layer.**
- `components/doc/DocShell.tsx` — `.home` wrapper, skip link, `HomeNav`, `<main>`, optional `footer` after main, `Lamp`, `.h-grain`. Fonts (`--font-display`, `--font-text`) are set on the `[locale]` layout wrapper so every locale page shares Newsreader and Atkinson Hyperlegible Next.
- `components/doc/DocHero.tsx` — ink hero: old eyebrow becomes the margin note, title + lede in the body column, optional logo, italic serif meta (syndication), actions (404) and the ruled figure ledger as children. It sits under the sticky nav (`margin-top: -64px`), so the nav is already in ink mode at page top.
- `components/CasePrimitives.tsx` — `CaseStat` / `CaseStatGrid` (ruled `dl`, figure → label), `CaseSection` (margin note + display title + body, own `Atmos grid lamp` and optional `ruler`), `CaseBand` (untitled band), `CaseFigure` / `CaseFigureGrid` (framed image + serif caption, 2px corners), `CaseQuote` (raised `--surface` band, accent quote mark in the margin), `CaseScreenshot` (drafting-sheet placeholder).
- `components/CaseFooter.tsx` — prev/next as display-serif links on an ink band with aurora, vignette, grid and lamp; default back link is All work.
- `components/home/styles/doc.css` — `.d-*` styles: hero, ruled stats, sections, figures, quote, writing ledger (`.d-posts`/`.d-post`), article margin/tags (`.d-article`/`.d-side`/`.d-tags`) and `.d-prose` for authored HTML (Newsreader headings, Atkinson body, system mono only for code), footer, 404, entrance motion (`d-rise`/`d-fade`) and reduced-motion overrides. No new dependencies; no fade-in on scroll sections.
- `components/home/HomeNav.tsx` — ink detection also treats `.d-foot` as an ink region.

**Pages.**
- Four case studies (`case/pro-archery`, `opencode`, `campaign-forge`, `myarchery`) are now server components with `generateStaticParams` + per-locale `generateMetadata` (canonical, hreflang, x-default, OpenGraph) instead of inheriting the layout's root metadata. All copy, facts, stats, links, images, alts/captions and prev/next order preserved. Page-scoped CSS: `doc-pro-archery.css` (four-phase ruled ledger), `doc-opencode.css` (install ledger, comparison panels, review ledger; live installs via `components/doc/OpencodeLive.tsx` client island + `CaseStat`), `doc-myarchery.css` (`ma-*` ruled ledgers, two-column key/value lists, metrics, logo strip, store badges, contact band).
- `writing/page.tsx` — ink hero + ruled `.d-posts` ledger; rows carry category, date · reading time, syndicated badge, Newsreader title, description and an arrow; hover shifts the title 8px and the arrow 4px. Links use `@/i18n/navigation`.
- `writing/[slug]/page.tsx` — ink hero with category · date · reading time as margin note and syndication note as hero meta; optional cover in a `CaseBand`; body in `.d-prose` with tags in the sticky margin column; JSON-LD and canonical logic unchanged. Both writing pages also have their own `generateMetadata`, including syndicated-canonical handling.
- `not-found.tsx` — `DocShell` + ink 404 (`d-404`), bilingual via `T` and localized `Link`. `app/[locale]/[...rest]/page.tsx` is a dynamic `notFound()` catch-all for unmatched locale paths; `app/not-found.tsx` covers paths with no locale prefix with the same visual language. The root fallback is English-only and has no `HomeNav`, because it renders outside the `[locale]` layout and its next-intl provider; `proxy.ts` still redirects most unprefixed paths before it is reached.
- `work-with-me` was already on Redline; unchanged.

**Boundaries worth knowing.**
- `CaseFooter`'s default "All work" / "Semua karya" link points to `/` (the locale home), not to a work anchor or index. A caller can override it with `prev`.
- `components/doc/OpencodeLive.tsx` has three small client islands (`OpencodeInstallStat`, `OpencodeInstallNumber`, `OpencodeInstallsText`) around one hook: the page itself stays server-rendered, and the install count falls back to 5,734 when `/api/installs` fails.
- Internal navigation in document pages uses `Link` from `@/i18n/navigation`; external sources stay plain `<a target="_blank" rel="noopener noreferrer">`. `CaseFigure` uses a plain `<img>` and chooses the localized alt through `useLocale()`.
- `DocShell` imports `tokens.css` and `doc.css`; page-scoped `doc-*.css` is imported by the individual case pages. Root `app/globals.css` and the three legacy fonts are still loaded on every route, but only `/jual-tanah-bogor` consumes their variables.

**Removed.** `components/CaseNav.tsx` and `components/LangToggle.tsx` (no remaining consumers). `Reveal.tsx` stays for `/jual-tanah-bogor`, which is outside this redesign. `app/globals.css` and root layout fonts stay for that page; legacy locale pages no longer read root tokens.

**Verification (16 Dec 2026, this working session).** `npx tsc --noEmit` exit 0; isolated `next build --webpack` exit 0 (23 routes, case/writing pages prerendered as SSG). Headless Chromium at 1440×900 and 390×844 across EN/ID: all case studies, writing index, writing post and work-with-me render 200 with no console or page errors, 0px horizontal overflow, one `h1`, ink hero background, Newsreader loaded, all lazy images loaded after scroll, live installs fetched (44,921 at check time). Overflow also checked at 320/768/1024; 404 verified for unmatched locale paths, missing post slugs and root-level paths, EN and ID. No new dependency. These results come from the session's command/browser output; no test artifact is committed in the repository, and the install figure is a point-in-time value.

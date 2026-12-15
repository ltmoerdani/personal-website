# 🧠 WORKLOG — ltmoerdani.com

**Project:** ltmoerdani.com — Personal portfolio (Laksmana Tri Moerdani, Fractional CPO)
**Updated:** 2026-12-15 | **Status:** In development

---

## ⚡ Session Handoff

| Field | Value |
|-------|-------|
| **Last Session** | 2026-12-15 — Committed and merged the landing work (`06393ad` atmosphere, `df50e5b` light stage and desk scene, `6c4609a` hero working system; merged into `main` as `6bf09b6`), deployed to production through GitHub Actions (run `49445703030`, success; `/en` and `/id` return HTTP 200). Then the complete documentation pass (DOC-14 and DOC-15, uncommitted): README, getting-started, project-context, documentation-standards, release-guide, landing design doc, audit and this worklog brought to the code on `main`. Hero 3D iteration 3: "from paperwork to one working system". `hero3d/scene.ts` rewritten, `hero3d/screens.ts` added, paper brightened on the hero stage only, layout per width. Pointer layer (grid, lamp, crosshair canvas) restored on the light stage (FIX-11). Design doc section "Hero 3D, iteration 3" has the implementation notes. |
| **Worked On** | **HERO 3D ITERATION 3.** Five phases on one timeline: emergence (grid, slips and notes), construction (blue plots, parts built in place), connection (wires to the core), activation (screens and bars switch on), operation (an order about every 2.9 s moves through shop, phone or laptop, core, stock, dashboard, and every other order through gears to the printer). Centre piece is a blue app icon with a white tick, replacing a database stack that a lay reader did not understand. Shop, shelves, phone, laptop, dashboard, gears and printer are all new. Paper on the hero stage is brighter (`#F8F9FB`); global `--bg` unchanged. Tablet scene moved right of the headline (it overlapped the portrait caption). Hero pointer layer restored: grid, lamp and canvas (construction lines, crosshair with grid coordinates) were dropped by the light-stage commit; `Atmos` is `aurora paper grid lamp canvas` again. Entry roads shortened so no packet touches the text column. Fixes from Haiku subagent review: shop roof floated after build, printer stack overrode its pop, reduced-motion phone showed one bubble, swapped screen materials not disposed. |
| **Stopped At** | Code, design doc and docs pass written. Checks run: `tsc` clean; production build passes (`next build --webpack` in an isolated copy, Turbopack failed there only because `node_modules` is a symlink); chunk 23.4 KB raw, 9.7 KB gzip; 120 fps at DPR 1.75 on a 120 Hz Mac; no console warnings; scroll sink works. Hero 3D code committed, merged and deployed. The hero height fix in `components/home/styles/hero.css` (FIX-13) is committed; documentation edits (DOC-14 to DOC-17) are committed too. Both reach production only on a merge into `main`. |
| **Next Action** | → (a) Owner reviews live at `https://ltmoerdani.com`: desktop EN and ID, 768px, 390px, reduced motion, cursor and scroll. (b) Check the blue app icon sits under "need." at 1200px and up, and the scene at 900–1199px does not crowd the headline. (c) Check the reduced-motion still frame in a real browser. (d) FIX-13 and the documentation changes (DOC-14 to DOC-17) are committed; only a merge into `main` deploys FIX-13. (e) Owner decision: whether case study pages move from the July typography to the homepage fonts. |
| **Open Issues** | (1) Resolved: landing work merged into `main` (`6bf09b6`) and deployed on 2026-12-15 (run `49445703030`). (2) Not yet checked on real tablet or phone devices; only 768 px and 390 px iframes and a 490 px window. (3) Reduced-motion still frame not checked in a real browser. (4) Help section spill comes from the paper stage above; check it still reads. (5) `DraftCanvas.tsx` comment says reduced motion draws one stroke; code draws seven (still open). (6) Resolved in DOC-14: the Tokens motion note in `landing-redesign.md` matches the scroll-driven titles. (7) Favicon: `app/icon.png` exists in the repo, so the old "404" note is stale. The live URL was not re-checked after deploy. (8) `middleware.ts` warning: obsolete. The repo uses `proxy.ts`; `middleware.ts` is gone. (9) Resolved: `feat/landing-redline` merged into `main` (`6bf09b6`). (10) Resolved in DOC-15: `project-context.md`, `getting-started.md`, `documentation-standards.md` and `release-guide.md` describe the current state; the July facts are kept as history. (11) The 5-second test in `docs/landing-audience-audit.md` was not re-run after the visual changes. (12) Historical records (`docs/architecture/`, `docs/bug-fixes/`, `docs/case-studies/`, `docs/design/01-2026-07-05-…`) name old paths such as `middleware.ts`, `components/Hero.tsx` and `CaseStudies.tsx`. They are kept as records, not rewritten. (13) `docs/design/landing-redesign.md` does not follow the `NN-YYYY-MM-DD-` naming rule. It is kept under its name because other documents link to it. (14) Live homepage not re-checked by a browser after the production deploy (HTTP 200 and page markers only). (15) Commit `df50e5b` has the message "light hero stage with a 3D desk scene", but its tree holds the plan-on-paper scene, and no document describes a desk. Commit messages are not rewritten on `main`; the design doc describes the code, not the message. (16) Resolved in DOC-17: README, getting-started, project-context, release-guide and documentation-standards were re-read in full and corrected. (17) FIX-13 is committed but not deployed; production still has the old hero heights until a merge into `main`. (18) MyArchery case study record (`docs/case-studies/02-…`) names image paths that the DOC-17 scan did not find under `public/`; not investigated. |

---

## ⚡ Previous Session (2026-12-15, light stage and plan-on-paper scene, superseded)

| Field | Value |
|-------|-------|
| **Last Session** | 2026-12-15 — Hero back to a light stage, and the 3D scene rewritten (`app/[locale]/page.tsx`, `styles/tokens.css`, `ledger.css`, `atmos.css`, `hero.css`, `hero3d/scene.ts` rewritten in full; design doc section "Hero 3D scene" and the light-stage notes). Owner rejected the dark glass-tower hero. No commit made. |
| **Worked On** | LIGHT HERO STAGE + PLAN-ON-PAPER SCENE. Hero and Ledger on paper (`h-stage--light`). Town grows from a seed, plots are planned, modules are wired, packets travel the wires. Superseded the same day by "from paperwork to one working system" (see Session Handoff). |
| **Stopped At** | Code written. Browser review not recorded. Not committed. |
| **Next Action** | None for this version. Code replaced by iteration 3. |
| **Open Issues** | See Session Handoff. |

---

## ⚡ Previous Session (2026-12-15, Hero 3D glass tower, superseded)

| Field | Value |
|-------|-------|
| **Last Session** | 2026-12-15 — Hero 3D glass tower (`Hero3D.tsx`, `hero3d/scene.ts`, `hero3d/tier.ts`). Superseded the same day; see Session Handoff above. No commit made. |
| **Worked On** | Dark glass tower on the navy stage: 12 glass plates with blueprint outlines, helical corner connectors, plan drawn on the floor, one blue "need" plate. PBR glass, bloom, studio HDRI. Rejected by the owner as too dark, heavy and passive. The tier, lazy-load and fallback code was kept for the new scene. |
| **Stopped At** | Browser-checked at desktop EN and ID, 768px and 390px. Replaced before commit. |
| **Next Action** | None for this version. Code replaced by the plan-on-paper scene. |
| **Open Issues** | See Session Handoff. |

---

## 🔥 ACTIVE TASKS

### CONTENT-02 Real Case Study Data
**Status:** 🟡 Partially Complete
**Priority:** P0 | **Est. remaining:** ~2-3 days
**Started:** 2026-07-05
**Last touched:** 2026-07-06
**Next Action:** → Enrich Pro Archery case study to match MyArchery/OpenCode depth (dynamic data, charts, reviews).
**Blocked by:** -

### SEO-01 Favicon + OG Image
**Status:** 🟡 Not Started
**Priority:** P1 | **Est. remaining:** ~1-2 hours
**Next Action:** → Create favicon set + OG image (1200×630). Add to `app/` and metadata.
**Blocked by:** -

### SEO-02 SEO Polish
**Status:** 🟡 Not Started
**Priority:** P1 | **Est. remaining:** ~3-4 hours
**Next Action:** → Verify sitemap.ts includes all locale variants. Check structured data (JSON-LD Person). Refine metadata.
**Blocked by:** -

### INFRA-01 Deploy to Production
**Status:** ✅ Done (2026-12-15, see INFRA-02). Earlier notes about Vercel were wrong: production deploys through `.github/workflows/deploy.yml` over SSH.
**Priority:** P1
**Next Action:** → Owner live review (see Session Handoff). Confirm `NEXT_PUBLIC_SITE_URL` is set in the server's deploy environment (not verified from this repository).
**Blocked by:** -

---

## ✅ COMPLETED (Recent)

### 📅 2026-12-15 — Full documentation verification (DOC-17)
| ID | Tag | Task — Impact | Time |
|----|-----|---------------|------|
| DOC-17 | `docs` | Re-read README, getting-started, project-context, documentation-standards, release-guide, the landing design doc and this worklog, checked against the working tree (three Haiku subagents: impact scan of 28 files, two fact checks). Fixed: homepage section order, case study count and tree, language switch and locale cookie wording, loading and rendering behaviour of the hero scene, core icon behaviour, `?tier=none`, token file path, a server path with a user name, hero height rule ranges, iteration 3 layout numbers, release guide header. FIX-13 moved out of the `06393ad` table because it is not in that commit. Historical records not rewritten. Not committed | — |

### 📅 2026-12-15 — Hero sits too low under the nav (FIX-13)
| ID | Tag | Task — Impact | Time |
|----|-----|---------------|------|
| FIX-13 | `fix` | Hero sat too low on laptop screens: ~64px of empty space sat between the nav and the headline. Cause: `.h-nav + main > .h-stage:first-child` in `tokens.css` paired `margin-top: -64px` (the stage runs up behind the sticky nav) with `padding-top: 64px`, so the stage background reached the top of the bar while an extra 64px of blank paper was added under it, on top of the hero's own top pad. The `padding-top: 64px` is removed; the `-64px` margin stays, so the stage still starts behind the nav and the hero's own pad keeps the content clear of the bar. Below 900px `.h-hero` drops its top pad to `var(--s-7)` (48px), which is less than the 64px bar, so a `@media (max-width: 899px)` block puts `padding-top: 64px` back on the stage for that range only; phones and tablets keep their original spacing. No layout or type change: the foot keeps its two columns from 1200px up, the headline keeps `--t-display`, and the portrait, lead and buttons keep their places. Checked in a real browser at 390-1920 x 700-1080 (EN and ID) and on `/work-with-me`: no content sits under the nav, no horizontal overflow, the nav-to-headline gap is unchanged from the old build below 900px (48px); on laptops the gap drops from 149px to 85px at 1485x811 and the buttons move from 805px to 741px, clearing the fold | — |

### 📅 2026-12-15 — Documentation check against HEAD `6c4609a` (DOC-16)
| ID | Tag | Task — Impact | Time |
|----|-----|---------------|------|
| DOC-16 | `docs` | Checked the claims in `landing-redesign.md` "Hero 3D, iteration 3" against `hero3d/scene.ts` and `screens.ts` at HEAD: grid radius 13, plot step 0.8 s, order interval 2.9 s (2.3 to 3.5 s), `PCFShadowMap`, `Atmos aurora paper grid lamp canvas`, `.h-stage--light` paper, paper tints, DraftCanvas DPR 1.5, the tablet and phone layout. All match. Corrected the iteration 2 Performance bullet, which gave a 111 fps figure as if it applied to the current scene. Not re-run in this pass: the production build, chunk size, the frame rate, and the reduced-motion still frame. Those figures are recorded from the earlier session and stay unverified here. Also noted: `DraftCanvas.tsx` line 11 still says "one still drawing", while the code spawns seven (open issue 5) | — |

### 📅 2026-12-15 — Production deploy and full documentation pass (INFRA-02, DOC-15)
| ID | Tag | Task — Impact | Time |
|----|-----|---------------|------|
| INFRA-02 | `infra` | Merged `feat/landing-redline` into `main` with `--no-ff` (`6bf09b6`) and pushed. GitHub Actions "Deploy to Production" (`deploy.yml`, SSH to the server, runs the server deploy script) completed successfully (run `49445703030`). `https://ltmoerdani.com/en` and `/id` return HTTP 200; the HTML contains the hero GL and atmosphere canvas classes. Hosting is not Vercel | — |
| DOC-15 | `docs` | Full pass with the universal documentation protocol. `docs/project-context.md` rewritten to the current state (audience, stack, `proxy.ts`, `components/home/`, routes, deployment, known issues, roadmap); July facts kept as section 10. `docs/getting-started.md` rewritten (Node 20.9+, current structure, deploy section, hero troubleshooting). `docs/documentation-standards.md` v1.1: folder structure matches the repository; server details rule added; historical-record rule added. `docs/release-guide.md`: deploy mechanism section (merge to `main` deploys; check run and smoke test). `README.md`: four case studies (CampaignForge added), no database and no auth, prerendered pages, `/api/installs`, `docs/prototype` path, deployment section without secret values. `docs/design/landing-redesign.md`: header, hero thesis and notes, shadow and halo values, DPR ceiling corrected. This worklog: handoff, open issues, INFRA-01 corrected. Not committed | — |

### 📅 2026-12-15 — Landing documentation pass (DOC-14)
| ID | Tag | Task — Impact | Time |
|----|-----|---------------|------|
| DOC-14 | `docs` | Reconciled the landing docs with the code on `main` (`6bf09b6`). `landing-redesign.md`: lamp mounted on two pages, off-screen pause rule corrected, `/work-with-me` section added, `three` dependency and order interval (2.3 to 3.5 s) corrected. `README.md`: five runtime dependencies, Node 20.9+, nav, fonts, tokens, structure, `work-with-me/`. `landing-audience-audit.md`: branch merged, section 9 on the visual iteration. `design/01-2026-07-05` marked deprecated and linked to the new design doc. This worklog: status, handoff, open issues; the duplicate ID is fixed (the 15 Dec atmosphere docs entry is now DOC-13, because DOC-10 was already used on 2026-07-12) | — |

### 📅 2026-12-15 — Hero 3D iteration 3: from paperwork to one working system
| ID | Tag | Task — Impact | Time |
|----|-----|---------------|------|
| UI-13 | `ui` | 3D scene rewritten (`hero3d/scene.ts`) as a business moving from paperwork to one system: shop, stock shelves, phone chat, laptop shop, dashboard, gears and printer around a blue app-icon core; five phases on one timeline, no rebuild loop. New `hero3d/screens.ts` with cached screen textures. Matte materials, `RoundedBoxGeometry`, `PCFShadowMap`, grid fades out from the centre | — |
| UI-14 | `ui` | Hero stage paper brighter (`--bg` `#F8F9FB` on `.h-stage--light` only, gradient into `#EEF1F4`); aurora tints and text halo matched; global `--bg` unchanged. Scene layout per width: desktop under "need", tablet right of the headline, phone small at the short first lines | — |
| FIX-11 | `fix` | Hero pointer layer back on the light stage: `page.tsx` `<Atmos aurora paper grid lamp canvas />` (vignette off), restored after commit df50e5b dropped grid, lamp and DraftCanvas. `hero.css`: `.h-stage.has-3d .h-atmos__canvas` opacity 0.35 to 0.75 (crosshair and coordinates were near-invisible on paper); `.h-atmos__grid` masked to upper left so it does not cross the 3D grid. `scene.ts`: entry roads shortened (shop from z 7, phone from z 5.3, laptop from x 7.5, exit to z -7.5) so no packet crosses the text. Checked in browser at 1446px: crosshair, coordinates, construction lines and lamp visible, no console warnings; touch keeps lamp and crosshair off | — |
| FIX-10 | `fix` | Scene review fixes: shop roof floated after build (resting transform captured too early), printer stack overrode its pop, reduced-motion phone showed one bubble, swapped screen materials not disposed. `PCFSoftShadowMap` replaced (removed in three r187) | — |
| DOC-12 | `docs` | `docs/design/landing-redesign.md`: "Hero 3D, iteration 3" implementation notes (files, objects, phases, materials, paper, composition, checks, not verified); this worklog | — |

### 📅 2026-12-15 — Light hero stage and plan-on-paper scene
| ID | Tag | Task — Impact | Time |
|----|-----|---------------|------|
| UI-11 | `ui` | Hero and Ledger moved from the navy stage to paper: `h-stage--light` in `page.tsx`, `.h-stage--light` token in `tokens.css`, ink overrides removed from `ledger.css`, hero canvas draws in `--accent` on paper, portrait on a `--surface` plate with a blue-slate shadow and accent crop marks, paper-coloured text halo | — |
| UI-12 | `ui` | 3D scene rewritten as "a plan on paper grows into a working system": transparent canvas, isometric camera, 7×6 lot, modules wired and packets travelling, seeded town, blue-slate shadow only (no bloom, composer, PMREM or dust); layout per width. Glass tower rejected by owner as too dark, heavy and passive | — |
| DOC-11 | `docs` | `docs/design/landing-redesign.md` — "Hero 3D scene" rewritten with the rejected version recorded; Structure (Ledger), Atmosphere (canvas, spill, stage row) and Hero notes corrected for the light stage; this worklog | — |

### 📅 2026-12-15 — Landing atmosphere and nav (commit `06393ad`)
| ID | Tag | Task — Impact | Time |
|----|-----|---------------|------|
| UI-15 | `ui` | Atmosphere system: `components/home/Atmos.tsx`, `styles/atmos.css`, `Lamp.tsx` (the lamp's pointer listener), `DraftCanvas.tsx` (hero construction lines). Drafting grid, cursor lamp, aurora, ruler, spill, vignette, fixed grain. Applied to every homepage section and to the `/work-with-me` intro and sections. Off-screen loops pause; reduced motion freezes them | — |
| UI-16 | `ui` | Section rhythm: ink and paper alternate; Method is a blueprint-blue section (`#2238B8`); compass ornament in Practice; Journey progress rail and glow behind the sticky year; Closing horizon glow and email button ring; Proof card translucent | — |
| UI-17 | `ui` | Nav: "Work with me" is a filled button at the right end of the bar, out of the text links (owner request); the bar turns ink over dark sections; under 560px the language switch moves into the menu sheet | — |
| FIX-12 | `fix` | Journey employer logos and the hero portrait back to full colour (owner request, grayscale removed). `DraftCanvas` no longer spawns strokes at (0,0) before the pointer has moved | — |

### 📅 2026-12-15 — Landing Atmosphere: docs for the lifted bans
| ID | Tag | Task — Impact | Time |
|----|-----|---------------|------|
| DOC-13 | `docs` | `docs/design/landing-redesign.md` — Bans updated (gradients and infinite animations lifted on owner decision, rules pointing to Atmosphere); new "Atmosphere (15 Dec 2026)" section (art direction, layers, reduced-motion and touch rules, section rhythm table, `<Atmos>` props); Hero, Journey (tiles no longer greyscale), Nav (Work with me button, ink bar), Ledger and Closing (WhatsApp) notes corrected against the code | ~30min |

### 📅 2026-07-12 — Session 7: CampaignForge Case Study
| ID | Tag | Task — Impact | Time |
|----|-----|---------------|------|
| CASE-01 | `case-study` | New case study page — `app/[locale]/case/campaign-forge/page.tsx`. 9 narrative sections (invitation, gap, message match, pipeline, deploy hub, operator data, what happened next, decisions, stack). Bilingual EN/ID via `<T>`. Header dark theme with CampaignForge blue accent `#3B82F6`. Stats grid: 5hrs→min, 3 platforms, 96% consistency, 2 wks | ~45min |
| CASE-02 | `screenshot` | 7 screenshots from live CampaignForge dev server — captured at 1440×900 viewport: landing hero, problem section, solution showcase, app form, impact metrics, how-it-works, stack transparency. Saved to `public/campaignforge-*.png` | ~20min |
| CASE-03 | `ui` | Homepage card — `CampaignForgeCard()` in `CaseStudies.tsx`. Normal card style (same as OpenCode/MyArchery). Visual box: dark `#0a0a0a` bg with SVG lightning bolt logo. Tags: AI tool, Affiliate, Next.js. Counter updated `(06)`→`(07)` | ~15min |
| CASE-04 | `ui` | Card positioning iterations — 4 attempts: (1) featured full-width outside grid, (2) featured span 2 inside grid, (3) normal span 2 with aspectRatio override, (4) FINAL: normal 1-column card, 3 per row, 405px height matching all others | ~25min |
| CASE-05 | `ui` | Card order swap — swapped OpenCode and MyArchery positions. Final: CampaignForge, OpenCode, MyArchery (row 1) / Blazz, JAKI, Validasi (row 2) | ~2min |
| CASE-06 | `nav` | OpenCode footer nav — added `next` prop to `CaseFooter` in opencode page → CampaignForge | ~2min |
| DOC-09 | `docs` | Case study documentation — `docs/case-studies/04-2026-07-11-campaignforge-case-study.md` (narrative framing, file structure, screenshot list, card iterations, technical details, regression watch) | ~20min |
| DOC-10 | `docs` | Worklog update — Session 7 handoff + completed tasks table | ~10min |

### 📅 2026-07-07 — Session 6: Responsive Fixes + Root Layout HTML Tags
| ID | Tag | Task — Impact | Time |
|----|-----|---------------|------|
| FIX-07 | `fix` | Responsive hero layout — hero grid stack 1-col on mobile/tablet via `land-hero-shell` CSS class + media queries. Heading resize `clamp(28px,10vw,44px)`, facts grid 2-col, detail rows stack vertical | ~20min |
| FIX-08 | `fix` | Root layout HTML tags — Next.js 16 runtime error "Missing `<html>` and `<body>` tags". Added `<html>`+`<body>`+fonts+globals.css to `app/layout.tsx`. Stripped `<html>`/`<body>` from `app/[locale]/layout.tsx`, `app/jual-tanah-bogor/layout.tsx`, `app/[locale]/not-found.tsx` (4 files) | ~15min |
| FIX-09 | `fix` | Social proof notification — restored visibility on mobile/tablet (was hidden via `display:none` over-correction). Restructured card-above-count via `flexDirection: column-reverse`. Animation enter from top (`translateY(-16px)` instead of `translateY(20px)`) | ~15min |
| DOC-08 | `docs` | Bug fix documentation — `docs/bug-fixes/03-2026-07-07-jual-tanah-responsive-and-root-layout.md` (3 bugs, timeline, key insights, verification matrix) | ~20min |

### 📅 2026-07-07 — Session 5: Jual Tanah Bogor Landing Page
| ID | Tag | Task — Impact | Time |
|----|-----|---------------|------|
| ADS-01 | `content` | Standalone landing page — `app/jual-tanah-bogor/` route with own layout, metadata, outside i18n. Excluded from locale middleware | ~30min |
| ADS-02 | `ui` | Hero with photo background — panoramic image as full-bleed background, dual gradient overlay, 2-column grid (title+stats / summary aside), glassmorphism cards | ~25min |
| ADS-03 | `ui` | Photo gallery — 6 field photos renamed to descriptive kebab-case, first photo full-width (21/9), remaining 4 in grid (4/3), all click-to-zoom with shared lightbox modal | ~30min |
| ADS-04 | `content` | Narrative sections — Bismillah (personal story), Detail Properti (spec table), Kontur (descriptive imagery), Lokasi & Akses (Google Maps embed), Mengapa Langsung, Kenapa Cepat, CTA | ~30min |
| ADS-05 | `ui` | Concept visualization section — 4 growth scenarios (Villa, Airbnb, Studio, Taman), 1 card per row, before/after images stacked vertically, both zoomable | ~30min |
| ADS-06 | `content` | Copywriting audit (Writing Framework V4) — rewrote all scenario descriptions for voice consistency with personal narrative tone. Removed marketing buzzwords, added source attributions | ~20min |
| ADS-07 | `content` | Diction normalization — 9 mixed EN/ID terms normalized (short-stay→sewa harian, host→pemilik, resort-style→bergaya resor, landscape→lanskap, natural→alami, etc.) | ~10min |
| ADS-08 | `fix` | Layout consistency — unified all section maxWidth to 1180px, removed per-paragraph maxWidth constraints | ~10min |
| FIX-06 | `fix` | Image cache issue — replaced `01-hero-panoramic-overview.jpg` not updating. Cleared `.next/` + `.next/cache/images`, restarted dev server | ~10min |
| GIT-01 | `infra` | Git commit + push — committed 9 files to `feat/ads` branch (8fa0ee8), pushed to GitHub | ~5min |
| DOC-06 | `docs` | Landing page doc — `docs/case-studies/03-2026-07-07-tanah-bogor-landing-page.md` (full timeline, technical decisions, copywriting framework, lessons) | ~20min |
| DOC-07 | `docs` | Image cache bugfix doc — `docs/bug-fixes/02-2026-07-07-nextjs-image-cache-replacement.md` (root cause, resolution, key insight) | ~10min |

### 📅 2026-07-06 — Session 4: MyArchery Visual Polish
| ID | Tag | Task — Impact | Time |
|----|-----|---------------|------|
| UI-04 | `ui` | Asset renaming — renamed all MyArchery images to descriptive kebab-case filenames (7 files), updated all code references | ~15min |
| UI-05 | `ui` | Header branding — changed to #0d47a3, white metadata text, logo in white block, left-aligned, scaled up | ~15min |
| UI-06 | `ui` | Inside-sport gallery — added 6 on-site photos to "Built from inside the sport" section with responsive grid (220px min) | ~20min |
| UI-07 | `ui` | Feature cards restructure — merged card 01 (Live Scoring) + card 06 (Jakarta Series Ranking) with images into full-width cards. Added `emphasize` prop. Reordered 06-07. Removed duplicate leaderboard image from release timeline | ~25min |
| UI-08 | `ui` | Store badges — downloaded official Google Play + App Store badges, added below mobile scoring flow, 150×46px each, centered | ~15min |
| UI-09 | `ui` | Theme consistency — contact card border/bg → #0d47a3, CTA button → #0d47a3, CaseQuote border → #0d47a3 (added `accentColor` prop to CasePrimitives.tsx) | ~10min |
| UI-10 | `ui` | Logo strip cleanup — removed MyArchery logo from partner/vendor logo strip | ~5min |
| FIX-04 | `fix` | Hydration error fix — moved gallery grid from CaseSection child to standalone `<section>` to avoid `<div>` inside `<p>` wrapper | ~5min |
| FIX-05 | `fix` | Cache busting — dashboard image: versioned filename (-v2.png) instead of query string. Google Play badge: versioned copy + cleared .next/cache | ~10min |
| DOC-05 | `docs` | Case study doc — `docs/case-studies/02-2026-07-06-myarchery-visual-polish.md` (full timeline, files, lessons learned) | ~20min |

### 📅 2026-07-06 — Session 3: ID Localization Naturalization
| ID | Tag | Task — Impact | Time |
|----|-----|---------------|------|
| I18N-01 | `i18n` | ID copy naturalization — audited 10 files, restructured EN→ID translations from word-for-word to semantic equivalence (Writing Framework V4 applied: register calibration, idiom substitution, sentence restructuring) | ~40min |
| I18N-02 | `i18n` | Register calibration — founder-voice ("nggak", "ngasih", "beneran") in narrative sections, professional-neutral in labels/metadata. Section-specific: Hero (professional), Timeline (reflective), Case studies (confessional), Contact (warm-direct) | ~15min |
| I18N-03 | `i18n` | EN idiom → ID equivalent mapping — "drifted apart"→"meleset", "hit a nerve"→"pas sasaran", "numbers tell the story"→"Angkanya yang menjawab", "equally capable"→"tak kalah canggih", "learning curve"→"perlu belajar dari nol" | ~10min |
| CONTENT-07 | `content` | Em dash cleanup (ID) — removed all em dashes in user-facing ID copy across messages/id.json + pro-archery phase 04. Replaced with koma, titik dua, "tapi/melainkan" | ~5min |
| FIX-03 | `fix` | JSX syntax fix — 3 files had `id:` (object syntax) used in JSX prop context after bulk replacement. Fixed: opencode (2 instances), pro-archery (3 instances), myarchery (2 instances) | ~10min |
| DOC-04 | `docs` | ID localization doc — `docs/architecture/04-2026-07-06-id-localization-naturalization.md` (3-layer approach, anti-patterns, lessons for future localization) | ~15min |

### 📅 2026-07-05 — Session 2: Full Site Polish + OpenCode Case Study
| ID | Tag | Task — Impact | Time |
|----|-----|---------------|------|
| UI-01 | `ui` | Hero heading fix — font `clamp(44px,6.4vw,96px)` → `clamp(32px,5vw,64px)`, forced 3-line block display, reduced hero height ~33% | ~15min |
| CONTENT-03 | `content` | Em dash cleanup — 74 em dashes across 16 files → 0 in visible copy (koma, titik dua, titik baru, titik tengah, en dash) | ~30min |
| CONTENT-04 | `content` | Writing Framework V4 copywriting — applied retrospective, friction, rhythm, author presence to all sections (EN/ID) | ~25min |
| CONTENT-05 | `content` | OpenCode case study rewrite — 7 → 11 sections: billing context, 3-tier model, dynamic stats, comparison charts (OpenCode vs z.ai), user reviews | ~60min |
| CONTENT-06 | `content` | Dynamic install count — API route + hook fetching from VS Code Marketplace API, 1hr cache, fallback 5,734 | ~20min |
| UI-02 | `ui` | OpenCode logo integration — homepage card (70%, max 220px) + case study header (20vw, max 260px) with 2-column grid layout | ~15min |
| UI-03 | `ui` | LinkedIn button icons — SVG icon + LinkedIn blue hover (#0A66C2) on hero + footer buttons | ~10min |
| FIX-02 | `fix` | Middleware API exclusion — excluded `/api/` from locale prefix to fix 404 on `/api/installs` | ~5min |
| DOC-02 | `docs` | OpenCode case study doc — `docs/case-studies/01-2026-07-05-opencode-case-study-rewrite.md` | ~10min |
| DOC-03 | `docs` | Hero/em dash design doc — `docs/design/01-2026-07-05-hero-text-size-em-dash-cleanup.md` | ~10min |

### 📅 2026-07-05 — Session 1: Docs + Server Fix
| ID | Tag | Task — Impact | Time |
|----|-----|---------------|------|
| DOC-01 | `docs` | Docs cleanup — rewrote all 7 docs, removed Zertifico residue, aligned to ltmoerdani.com with next-intl architecture | ~45min |
| FIX-01 | `fix` | Turbopack cache corruption fix — cleared `.next/` to resolve `Internal Server Error` from missing SST files | ~10min |

---

## 📋 COMPLETED HISTORY

### 📅 2026-07-05 — Project Foundation
- Next.js 16 + React 19 + TypeScript project initialized
- next-intl 4.13 i18n integration with `[locale]` routing (en/id)
- `i18n/config.ts` as single source of truth (locales, defaultLocale, siteBaseUrl)
- `middleware.ts` locale negotiation (Accept-Language + NEXT_LOCALE cookie)
- Design tokens in `globals.css` (warm paper bg, forest green accent)
- Fonts via `next/font` (Archivo, Instrument Serif, JetBrains Mono)
- Homepage: 11 sections (Nav → Hero → StatsMarquee → Positioning → CaseStudies → Approach → Timeline → Rating → Testimonials → Credentials → Contact)
- Case study routing: `/[locale]/case/{myarchery, opencode, pro-archery}`
- Shared primitives: `CasePrimitives.tsx`, `CaseNav.tsx`, `CaseFooter.tsx`
- `<T>` inline i18n helper (renders only active locale)
- `<Reveal>` scroll animation wrapper
- SEO scaffolding: `sitemap.ts`, `robots.ts`, hreflang alternates, OG metadata
- Prototype lineage: v1 → v2 → v3 → v4 (current source of truth)

---

*Last updated: 2026-12-15*
*Project: **ltmoerdani.com** — Personal portfolio*

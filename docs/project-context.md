**Status:** 🟢 Active

# ltmoerdani.com: Project Context

**Topic:** setup / architecture
**Created:** 2026-07-05
**Updated:** 2026-12-16
**Tags:** #nextjs #react #portfolio #design #i18n
**Supersedes:** — (the July 2026 version of this file is preserved as section 10)

---

## Overview

This document describes the current state of ltmoerdani.com for AI assistants, contributors and the owner. It is written so a reader can understand the site without opening other files. Where a detail is in code, the path is given so it can be checked.

Stated facts are checked against the repository on 2026-12-16. Anything planned rather than built is marked as planned.

---

## 1. What the site is

**ltmoerdani.com** is the personal site of Laksmana (Oci) Tri Moerdani, a fractional product leader based in Indonesia. It presents his work to business owners and decision makers who are not technical: founders, owners of small and medium businesses, and people who must approve a software project.

The site has four parts:

- **Homepage** (`/en`, `/id`): a single long page. The hero says, in one line, that he helps businesses build the software they need. It then explains the practice, shows selected work, the method, a timeline of proof, and a closing invitation.
- **Case studies** (`/[locale]/case/...`): long-form write-ups of four projects.
- **Work with me** (`/[locale]/work-with-me`): the offer page, with a WhatsApp contact.
- **Writing** (`/[locale]/writing`, `/[locale]/writing/[slug]`): articles, read from `lib/blog.ts`.

The site also shows a live count of installs from an API route (`app/api/installs/route.ts`). It is read-only and cached for an hour, with a fallback figure.

The canonical design reference is [design/landing-redesign.md](design/landing-redesign.md): it covers the homepage rationale and the 16 Dec 2026 extension of Redline to case studies, writing and 404. [landing-audience-audit.md](landing-audience-audit.md) holds the audience audit (sections 1 to 7) and notes on later iterations (sections 8 and 9).

---

## 2. Status

| Aspect | Detail |
|--------|--------|
| **Version** | `1.0.0` (`package.json`) |
| **Branch** | `main` is production. Visual work is done on `feat/landing-*` branches and merged with `--no-ff`. |
| **Production** | `https://ltmoerdani.com`, deployed by GitHub Actions over SSH (see section 7). |
| **Repository** | Local workspace at `/Users/ltmoerdani/Startup/ltmoerdani` |
| **Owner** | Laksmana (Oci) Tri Moerdani |
| **Working tree** | The document-page migration (case studies, writing, 404) sits uncommitted on `feat/landing-section-polish` as of 2026-12-16. Hero 3D iteration 5 was merged to `main` in `c503ad1`; production deployment of either change was not verified in this session. |

---

## 3. Tech stack

| Layer | What is used | Where to look |
|-------|--------------|---------------|
| Framework | Next.js 16 (App Router), React 19, TypeScript (strict) | `package.json`, `tsconfig.json` |
| Build | Pages prerendered at build time. Turbopack is the default dev bundler. `next build --webpack` is the verified production build path. | `package.json` scripts |
| i18n | `next-intl` 4.13. URL-driven locale (`/en/...`, `/id/...`). | `i18n/config.ts`, `i18n/request.ts`, `i18n/navigation.ts`, `messages/en.json`, `messages/id.json` |
| Request proxy | `proxy.ts` (Next.js 16 replaces `middleware.ts` with this file). It handles locale negotiation and prefix enforcement. | `proxy.ts` |
| 3D | `three` 0.187 for the hero scene. Loaded lazily. | `components/home/hero3d/` |
| Styling | Plain CSS with custom properties. No CSS framework. | `components/home/styles/` (`app/globals.css` is loaded globally but consumed only by `/jual-tanah-bogor`) |
| Fonts | All locale pages: Newsreader (display, quotes) and Atkinson Hyperlegible Next (text and UI), declared in `components/home/fonts.ts` and applied on the `[locale]` layout wrapper. `/jual-tanah-bogor` (outside i18n) keeps Archivo, Instrument Serif and JetBrains Mono from the root layout. | `components/home/fonts.ts`, `app/[locale]/layout.tsx`, `app/layout.tsx` |

The project has five runtime dependencies: `next`, `react`, `react-dom`, `next-intl` and `three`.

---

## 4. Architecture and structure

### Routing

```
app/
├── layout.tsx                    Root layout (legacy fonts for /jual-tanah-bogor only)
├── globals.css                   Legacy global styles and tokens (for /jual-tanah-bogor)
├── [locale]/
│   ├── layout.tsx                <html lang>, metadata, providers, Redline fonts
│   ├── page.tsx                  Homepage (see section 5)
│   ├── not-found.tsx             Locale-aware 404 (Redline)
│   ├── [...rest]/page.tsx        Catch-all → locale 404
│   ├── case/
│   │   ├── campaign-forge/
│   │   ├── myarchery/
│   │   ├── opencode/
│   │   └── pro-archery/
│   ├── work-with-me/page.tsx
│   └── writing/
│       ├── page.tsx
│       └── [slug]/
├── not-found.tsx                 Root-level 404 fallback
├── api/installs/route.ts         Install count (read-only, cached)
├── jual-tanah-bogor/             Standalone landing page, outside i18n
├── icon.png                      Favicon
├── robots.ts, sitemap.ts         Crawl and sitemap
proxy.ts                          Locale negotiation and prefix enforcement
```

### Components

```
components/
├── home/                         Homepage sections and shared pieces
│   ├── Atmos.tsx                 Background layers (aurora, paper, grid, lamp, canvas and more)
│   ├── Lamp.tsx                  Pointer light
│   ├── DraftCanvas.tsx           2D canvas: construction lines, crosshair and coordinate labels
│   ├── Hero.tsx, Hero3D.tsx      Hero text, and the lazy-loaded 3D scene
│   ├── HomeNav.tsx               Navigation, including the Work with me button
│   ├── Ledger.tsx, Help.tsx, Practice.tsx, Work.tsx, Method.tsx,
│   │   Journey.tsx, Proof.tsx, Record.tsx, Closing.tsx, Offers.tsx,
│   │   Exhibit.tsx, Redline.tsx
│   ├── fonts.ts                  Newsreader + Atkinson, applied on the [locale] layout
│   ├── useInView.tsx             Viewport hook
│   ├── hero3d/                   scene.ts, stage.ts, kit.ts, modules/, merge.ts, wires.ts, base.ts, assemble.ts, screens.ts, documents.ts, paperwork.ts, tier.ts
│   └── styles/                   One CSS file per section, plus tokens.css and doc*.css
├── doc/                          Shared Redline document layer
│   ├── DocShell.tsx              .home wrapper, skip link, HomeNav, Lamp, grain
│   ├── DocHero.tsx               Ink hero for case studies, writing and 404
│   └── OpencodeLive.tsx          Live install count island for OpenCode
├── T.tsx                         Inline bilingual copy: <T en="..." id="..." />
├── HtmlLang.tsx                  <html lang>
├── Reveal.tsx                    Scroll reveal (only /jual-tanah-bogor)
└── CasePrimitives.tsx, CaseFooter.tsx   Shared case study primitives and prev/next footer
```

### Other folders

| Folder | Content |
|--------|---------|
| `i18n/` | Locale config (source of truth for locales), navigation helpers, message loader |
| `messages/` | Framework-level strings in `en.json` and `id.json` |
| `lib/` | `blog.ts` (writing), `contact.ts` (WhatsApp), `useInstallCount.ts` |
| `public/logos/` | Logos for the record and timeline sections |
| `video/` | Remotion project for video exhibits, with its own `package.json` and briefs |
| `docs/` | Documentation (see [documentation-standards.md](documentation-standards.md)) |
| `docs/prototype/v1`–`v3` | Earlier HTML prototypes, kept as design reference |

### Homepage section order

`app/[locale]/page.tsx` renders the sections in this order. The order is part of the argument.

1. Nav
2. Hero (headline, 3D scene)
3. Ledger
4. Help
5. Work
6. Practice
7. Method
8. Journey
9. Proof
10. Record
11. Closing

The hero and Ledger share a stage with `<Atmos aurora paper grid lamp canvas />` behind them; other sections mount their own `<Atmos>` layers. `<Lamp />` is mounted on the homepage and the offer page.

### i18n data flow

```
Visitor opens "/"
   │
   ▼
proxy.ts          Accept-Language and NEXT_LOCALE cookie → redirect to /en or /id
   │
   ▼
app/[locale]/    setRequestLocale() for static rendering; NextIntlClientProvider
   │
   ▼
Components        <T en="Work" id="Karya" /> renders only the active language
```

---

## 5. Design system

The homepage and the document pages (case studies, writing and 404) use the "Redline" design language. The full rationale, the iteration history, the 16 Dec 2026 document-pages decision and the rules are in [design/landing-redesign.md](design/landing-redesign.md). This section is a pointer, not a copy.

| Item | Where |
|------|-------|
| Homepage tokens (`--bg`, ink, accent, motion) | `components/home/styles/tokens.css`, scoped to `.home` |
| Light hero stage | `.h-stage--light` in `components/home/styles/tokens.css` (`--bg` #F8F9FB) |
| Document pages (case studies, writing, 404) | `.d-*` styles in `components/home/styles/doc.css`, plus page-scoped `doc-*.css` |
| Legacy styles and tokens consumed only by `/jual-tanah-bogor` | `app/globals.css` (loaded globally; locale pages use `.home` tokens in `tokens.css`) |
| Atmosphere (aurora, paper, grid) | `components/home/styles/atmos.css` |

Principles in use:

1. **Plain language first.** The reader is a business decision maker, not an engineer. Copy avoids jargon.
2. **Argument, then evidence.** Each section earns its place by answering the one before.
3. **Motion has a reason.** The hero scene shows paperwork becoming one working system. Reduced motion shows a still frame.
4. **Works without WebGL.** If the 3D scene cannot run, the CSS stage stands alone.

---

## 6. Features

### 6.1 Internationalization

- Locales: `en` (default) and `id`, set in `i18n/config.ts`.
- URL pattern: `/en/...` and `/id/...`. The prefix is always present.
- Copy lives mostly inline with `<T en="..." id="..." />`. Framework strings live in `messages/`.
- `hreflang` alternates are generated in metadata.

To add a locale: add it to `locales` in `i18n/config.ts`, create `messages/{code}.json`, and add it to `localeHtmlLang` and `localeLabels`.

### 6.2 Hero 3D scene

- Built with `three` in `components/home/hero3d/scene.ts`. It is a story: a shop, stock, a phone chat, a laptop shop, dashboard bars, gears and a printer send orders to a blue app-icon core. The core is an app icon with a white tick and a title bar; it hops when an order reaches it.
- Each module is its own file in `hero3d/modules/`; `stage.ts` holds the lighting, soft VSM shadows, ambient occlusion (high tier), tone mapping and canvas output; `kit.ts` the shared materials (including `doc` and `docRim`) and geometry; `wires.ts` the connection ribbons and pulses. Once a module is built, `merge.ts` merges its still meshes per material.
- The opening paperwork is in `hero3d/paperwork.ts`: eleven hand-placed sheets fall 0.9 world units into a collision-free scatter and are swept into their target plots 0.1 s after each plot's plan time; the largest product brief (1.37x1.0 world units, accent-blue rim) anchors the lower-right, and the supporting sheets use the periwinkle `docRim`. Their five printed faces are cached in `hero3d/documents.ts` (brief, wireframe, dashboard, spec, roadmap). `screens.ts` now holds shared `CanvasTexture` helpers, `roundRect`/`fillRound` and the `C` palette; it no longer makes the old shop/chat/paper/note/blank screen images.
- `Hero3D.tsx` loads the scene during browser idle time. It renders only while the hero is on screen and the tab is visible.
- `tier.ts` picks a quality tier from the GPU and WebGL2 support. The URL parameter `?tier=none`, `low`, `mid` or `high` overrides it for testing.
- Reduced motion shows a still frame.

### 6.3 Install count

`app/api/installs/route.ts` is a read-only route. It is cached for an hour and falls back to a fixed figure if the source fails.

### 6.4 Case studies

Four case studies: MyArchery, OpenCode, PRO Archery and CampaignForge. Each is a route under `app/[locale]/case/`, a server component with per-locale `generateMetadata`. The writing index/posts and the locale 404 use the same shared Redline document layer: `components/doc/` (`DocShell`, `DocHero`, `OpencodeLive`), `components/CasePrimitives.tsx` and `components/CaseFooter.tsx`, styled by `components/home/styles/doc.css` and the `doc-*.css` files. See [design/landing-redesign.md](design/landing-redesign.md).

### 6.5 Metadata and search

`app/sitemap.ts`, `app/robots.ts`, `hreflang` and Open Graph metadata. A favicon exists at `app/icon.png`.

---

## 7. Environment and deployment

### Prerequisites

- Node.js 20.9 or later (Next.js 16 requirement)
- npm

### Commands

```bash
npm install
npm run dev      # local development (Turbopack)
npm run build    # production build
npm run start    # serve the production build
```

For a production-equivalent build in an isolated copy, `next build --webpack` was used on 2026-12-15 and again on 2026-12-16 because Turbopack refuses a `node_modules` that is a symlink.

### Environment variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_SITE_URL` | Public site URL for SEO, sitemap and Open Graph | `http://localhost:3000` |

Production builds need `NEXT_PUBLIC_SITE_URL` set to the public domain. The deploy script on the server must provide it. This document does not record where it is set.

### Deployment

Production is deployed by `.github/workflows/deploy.yml`:

1. A push to `main` (or a manual run of the workflow) starts the job "Deploy to Production".
2. The job connects to the server over SSH with the `appleboy/ssh-action` action, using repository secrets.
3. On the server it runs the deploy script. Its path is in the workflow file.

The site is not hosted on Vercel. Hosting and the deploy script's contents are on the server and are not described here. Secret values are held only in GitHub repository secrets.

---

## 8. Known issues

- **Turbopack and symlinked `node_modules`:** Turbopack fails in a copied build directory when `node_modules` is a symlink. Use `next build --webpack` there.
- **Turbopack cache corruption:** if the dev server shows "Internal Server Error" with SST file errors, delete `.next/` and restart.
- **DraftCanvas comment:** the comment in `components/home/DraftCanvas.tsx` says reduced motion shows "one still drawing". The code draws seven static strokes. The code is the reference until the comment is fixed.
- **Hero height fix:** the rules that keep the hero on one screen on short laptop displays (`components/home/styles/hero.css`) were committed to `main` (`f42376b`, plus `9db20f2`); no longer an open working-tree issue.
- **Real devices not yet checked:** the hero was checked in headless Chromium (Playwright) at 1440, 1920, 1280, 1024, 768 and 390 px with `?tier=low`/`?tier=mid` where applicable, not on a physical tablet or phone, Safari or Firefox.
- **Reduced motion:** the still frame was checked with emulated `prefers-reduced-motion` in headless Chromium, not with a real OS setting.
- **Iteration 5 merged:** the hero paperwork rebuild was merged to `main` in `c503ad1`; production deployment was not verified here.
- **Build warnings:** an isolated-copy production build (`next build --webpack`) exits 0 with 23/23 static pages but emits two non-fatal Next font override warnings for Atkinson Hyperlegible Next.
- **`/jual-tanah-bogor` remains on the legacy system:** Archivo, Instrument Serif and JetBrains Mono from the root layout, `app/globals.css` and `Reveal.tsx`. It is outside the Redline migration by design.

---

## 9. Roadmap

### Done

- [x] Next.js 16, React 19, TypeScript strict
- [x] next-intl with `[locale]` routing (en, id)
- [x] Homepage redesign ("Redline") with light hero stage, atmosphere and pointer layer
- [x] Hero 3D scene: from paperwork to one working system
- [x] Case studies: MyArchery, OpenCode, PRO Archery, CampaignForge
- [x] Work with me page with WhatsApp contact
- [x] Writing section
- [x] Install count API route
- [x] Deploy to production via GitHub Actions and SSH (`main` → `ltmoerdani.com`), HTTP 200 on `/en` and `/id` on 2026-12-15
- [x] Favicon (`app/icon.png`)
- [x] Decide whether the case-page typography changes to the homepage fonts — yes, 16 Dec 2026: case studies, writing and 404 moved to Redline with Newsreader + Atkinson Hyperlegible Next; the legacy trio stays only for `/jual-tanah-bogor` ([design/landing-redesign.md](design/landing-redesign.md))

### Next

- [ ] Owner review of the live homepage (desktop, tablet, phone, both languages, reduced motion)
- [ ] Re-run the 5-second test from [landing-audience-audit.md](landing-audience-audit.md) after the visual changes
- [ ] Real case study data and screenshots (CONTENT-02 in [worklog.md](worklog.md))
- [ ] OG image and SEO polish (SEO-01, SEO-02 in [worklog.md](worklog.md))

---

## 10. History: July 2026 baseline

This section keeps the July 2026 description of the project, which was accurate then. It is historical. Do not use it as current guidance.

| Topic | July 2026 (historical) |
|-------|------------------------|
| Audience | "Founders or CEOs of Indonesian digital companies whose product is running but whose direction has started to blur." |
| Concept | "This website is not a portfolio — it is an argument." A question-led single page: problem, thesis, evidence, conclusion. |
| Homepage flow | Nav → Hero → StatsMarquee → Positioning → CaseStudies → Approach → Timeline → Rating → Testimonials → Credentials → Contact |
| Fonts | Archivo (display and body), Instrument Serif (editorial), JetBrains Mono (numbers) |
| Colour | Deep muted green accent (forest), warm paper background |
| Routing | `middleware.ts` for locale negotiation |
| Deploy | "TBD (likely Vercel)". Not the case: deployment uses GitHub Actions and SSH. |
| Known issues | Favicon 404 (since fixed); `middleware.ts` deprecation warning (since replaced by `proxy.ts`) |
| Structure | `components/Hero.tsx`, `StatsMarquee.tsx`, `CaseStudies.tsx`, `Timeline.tsx` and others, all replaced by `components/home/` |

The full July text is in the git history of this file, before 2026-12-15.

---

*This document reflects the state of ltmoerdani.com on 2026-12-16. Update it when a significant change lands.*

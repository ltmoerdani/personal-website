# ltmoerdani.com

> This website is not a portfolio. It is a plain-language page that anyone can understand, and it helps the right visitor find their own problem.

Most consultant sites work like a brochure: big name, service list, client logos, a button that says "Contact Me." This one is written so anyone can follow it. It opens with business problems a visitor might recognise, shows what Oci does about them and the proof behind it, and ends with one clear next step. Problem. Help. Proof. Conversation.

The site belongs to **Laksmana (Oci) Tri Moerdani**, a part-time head of product (fractional CPO) based in Jakarta. Oci helps businesses work out what software they need, plan it in the right order, and lead the team until it runs.

---

## Why this repo exists

The website's single job is not clicks. Not anonymous form submissions. Not newsletter signups. The job is one qualified conversation: someone with a business problem who can say what is not working, even if they do not know what the solution is called.

Every decision in this codebase serves that job. The hero is written so anyone can understand it, with no jargon to decode. It says what Oci does and sends visitors to the problems section, where they can find their own situation. The case studies do not list features. They show how a specific product failure was traced back to a sentence that nobody had written down. The timeline does not brag about titles. It shows twenty years of the same pattern, repeated under different job descriptions.

**Who the homepage is for:** business owners, founders and decision makers, including people who are not technical and may not know the technical solution to their problem. They only need a business problem to start. Peers still find depth in Method, Journey, Record and the case studies.

If you came here looking for a tech stack to copy, the stack is deliberately boring. The interesting part is the editorial logic underneath.

---

## What is actually inside

A single homepage written for non-technical readers first, with four case study deep-dives behind it. The evaluation behind the current structure (heuristic scores, a persona walk-through and the questions for testing with real people) is in [`docs/landing-audience-audit.md`](docs/landing-audience-audit.md). Those scores are heuristic, not user test results.

```
Homepage flow (in order, no accident):
  Nav → Hero → Ledger → Help → Work → Practice → Method
       → Journey → Proof → Record → Closing
```

Each section does one thing and gets out of the way.

| Section | What it is really doing |
|---|---|
| `Hero` | Says in plain words who Oci is and what Oci can help with. The headline names the business problem, not the method. Two buttons: tell me your problem, or see what I can help with. |
| `Ledger` | Numbers, each with a label that explains itself. |
| `Help` | "Does any of this sound like your business?" Five problems in the client's own words, what I do about each, and proof from past work with links to case studies. |
| `Work` | Projects. Each opens with who it is for and what problem it solved. |
| `Practice` | "Ways to work with me": part-time head of product (Fractional CPO), plan and build it, and founder sessions. Each starts with who it is for, and links to the full offer page. |
| `Method` | How I work, in plain language. Where peers find the depth. |
| `Journey` | Twenty years, one pattern. Credibility without resume-speak. |
| `Proof` | Reviews from clients, with context on who wrote them and for what service. |
| `Record` | Track record of programmes, competitions and awards, in plain language. |
| `Closing` | The ask. A direct headline, three numbered steps of what happens after you write in, then email, WhatsApp and LinkedIn. |

### Work with me (`/work-with-me`)

The offer page, kept separate so the homepage stays short. Four ways in, chosen by the reader's situation ("Which one fits?"): a diagnosis session (the suggested start), founder sessions, a part-time head of product (Fractional CPO), and plan-and-build. Each shows who it is for, what I do, what you get, the format and past work, with WhatsApp and email buttons. No prices or durations are published: scope and price are agreed after the first conversation. Copy lives in `components/home/Offers.tsx`; contact channels in `lib/contact.ts`.

Nav: How I help · Work · How I work · Writing · Contact, plus a filled "Work with me" button at the right end of the bar. Section links resolve to the homepage from other pages, and the language switch keeps the current page. The bar turns ink while a dark section is under it.

Technology is still on the page as evidence, in small meta lines under each project and case. Readers who want the stack find it; everyone else reads the benefit first.

### Case studies

Four deep-dive pages, each a separate argument:

- `/case/myarchery` — Booking platform for Indonesian archery events
- `/case/opencode` — VS Code extension that routes 30+ AI models into Copilot Chat
- `/case/pro-archery` — Retail inventory and consumer platform, led as fractional CPO
- `/case/campaign-forge` — AI campaign generator: one product brief, then ads, sales pages and welcome emails

These are not feature lists. They trace a product from the sentence that was missing to the decision that fixed it.

---

## Stack

Deliberately small. Five runtime dependencies. No UI framework. No database and no auth.

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router) | Locale-aware routing, pages prerendered at build time, `next/font`. |
| UI | React 19 | Server components, zero client overhead where possible. |
| i18n | next-intl 4.13 | URL-driven locale. `/en/...` and `/id/...`. The URL decides the language; one flag link in the shared nav switches to the other locale prefix. |
| Styling | Vanilla CSS + design tokens | No Tailwind, no CSS-in-JS. Site-wide tokens in `globals.css` (`:root`). The `.home` tokens in `components/home/styles/tokens.css` are shared by the homepage and, through `DocShell`, the case, writing and 404 pages. |
| Fonts | All `[locale]` pages: Newsreader and Atkinson Hyperlegible Next. `/jual-tanah-bogor`: Archivo, Instrument Serif, JetBrains Mono | Self-hosted via `next/font`. The first pair is declared in `components/home/fonts.ts` and applied on the `[locale]` layout wrapper; the root layout's older trio is consumed only by `/jual-tanah-bogor`. |
| Animation | CSS animation, Intersection Observer, one small canvas | Scroll reveals (only on `/jual-tanah-bogor`), the hero's construction-line canvas and the hero 3D scene. Document pages use CSS entrance motion (`d-rise`/`d-fade`). No Framer Motion. |
| 3D | three.js, loaded lazily | The hero scene. It loads when the browser is idle; without WebGL2 the page shows the CSS stage alone. |
| Backend | One read-only route | `app/api/installs` returns the VS Code Marketplace install count for the OpenCode card (cached for an hour, with a fallback figure). No database, no auth, no server actions. |
| Language | TypeScript 5 (strict) | |

The entire dependency list:

```
next, react, react-dom, next-intl, three
```

That is the whole story. Anything else that shows up is a dev dependency or a type definition.

---

## Getting started

Requires Node 20.9+ and npm (the minimum for Next.js 16).

```bash
# install
npm install

# develop
npm run dev      # http://localhost:3000

# build for production
npm run build
npm start
```

### Environment

One variable matters for production URLs:

```bash
NEXT_PUBLIC_SITE_URL=https://ltmoerdani.com
```

Without it, sitemap and OG tags fall back to localhost.

---

## Deployment

Pushing to `main` deploys the site. The GitHub Actions workflow `.github/workflows/deploy.yml` connects to the production server over SSH and runs the server's deploy script. Nothing is deployed from a feature branch: merge into `main` first. The workflow also runs on manual dispatch. The production URL comes from `NEXT_PUBLIC_SITE_URL`, which the server's deploy script must provide; this repository does not record where it is set. Secret values are held only in the repository's secret store.

---

## How i18n actually works

This part confuses people, so it gets its own section.

The locale lives in the URL. `/en/case/opencode` is English, `/id/case/opencode` is Bahasa Indonesia. The navbar has one icon-only flag link for EN↔ID, but it is only a link: it keeps the current page and changes the locale in the URL. The decision is architectural: URL-driven locale is better for SEO, better for link sharing, and produces a smaller payload because only the matching language ships to the browser.

```
proxy.ts            →  negotiates locale (cookie + Accept-Language)
app/[locale]/        →  renders the matching language
components/T.tsx     →  <T en="Work" id="Karya" />  renders only one
```

The `<T>` helper is inline and component-scoped. Framework-level strings (nav labels, meta) live in `messages/{en,id}.json`. Component-level copy lives next to the component that uses it. No single 2,000-line translation file.

---

## Project structure

```
ltmoerdani/
├── app/
│   ├── jual-tanah-bogor/   # standalone landing page, outside i18n
│   ├── [locale]/           # locale segment (en | id)
│   │   ├── layout.tsx      # html lang, fonts, NextIntlClientProvider
│   │   ├── page.tsx        # homepage (plain-language landing page)
│   │   ├── work-with-me/   # offer page (/work-with-me)
│   │   ├── writing/        # writing index and posts
│   │   ├── not-found.tsx   # locale-aware 404
│   │   └── case/
│   │       ├── myarchery/
│   │       ├── opencode/
│   │       ├── pro-archery/
│   │       └── campaign-forge/
│   ├── api/installs/       # read-only install count
│   ├── globals.css         # design tokens + global styles
│   ├── layout.tsx          # passthrough + legacy fonts for /jual-tanah-bogor (real layout in [locale])
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── home/               # homepage sections, one file each; hero3d/ holds the hero scene
│   ├── doc/                # DocShell, DocHero for case, writing and 404 pages
│   └── ...                 # shared pieces (T, case study primitives; Reveal only for /jual-tanah-bogor)
├── i18n/
│   ├── config.ts           # source of truth: locales, baseUrl
│   ├── navigation.ts
│   └── request.ts
├── messages/               # en.json, id.json
├── docs/                   # architecture, worklog, bug fixes, design, prototype/ (v1–v3 HTML references)
├── proxy.ts               # locale routing
├── next.config.js
└── tsconfig.json           # @/* path alias
```

### Where things live

- **Copy** lives next to the component that renders it, via `<T>`.
- **Design tokens** live in `app/globals.css` under `:root` (site-wide), and in `components/home/styles/tokens.css` (scoped to `.home`, shared with the document pages through `DocShell`).
- **Documentation** lives in `docs/`. Start with `docs/project-context.md`.
- **Prototypes** live in `docs/prototype/`. They are HTML reference, not production code.

---

## Design tokens

The visual language is intentionally narrow: two families across all `[locale]` pages, a small palette (paper, ink and one blue accent), and one grain layer over the whole page.

The `.home` tokens are in `components/home/styles/tokens.css`, scoped to `.home` and shared with the document pages through `DocShell`: `--bg` `#EEF1F4`, `--text` `#0C1722`, `--accent` `#2B45D4` for the pencil marks and the one primary action, `--ink-bg` `#0C1722` for dark sections, and `--accent-on-ink` `#9DB0FF`. The light hero stage overrides `--bg` to `#F8F9FB` (`.h-stage--light`). Site-wide tokens are in `app/globals.css`.

There is no theme switch. Dark sections alternate with paper sections on the same page, and the site keeps one voice across both.

---

## Case study authoring

Case studies are server components in the shared Redline document layout described in [`docs/design/landing-redesign.md`](docs/design/landing-redesign.md) (including its `Document pages on Redline` section). If you are adding a new one:

1. Create `app/[locale]/case/[slug]/page.tsx` as a server component
2. Export `generateStaticParams()` for both locales and an async per-locale `generateMetadata()` (title, description, canonical, alternates, Open Graph); call `setRequestLocale(locale)` in the page
3. Wrap the content in `<DocShell footer={<CaseFooter ... />}>` from `components/doc/DocShell.tsx`, with `<DocHero ...>` from `components/doc/DocHero.tsx` first
4. Compose the body from the primitives in `components/CasePrimitives.tsx` (`CaseSection`, `CaseBand`, `CaseFigure`, `CaseQuote` and friends); use `Link` from `@/i18n/navigation` for internal links. Add `components/home/styles/doc-[slug].css` only if the page needs its own rules — `DocShell` already loads the shared `.home` tokens and `doc.css`
5. Add an entry card in `components/home/Work.tsx` and mirror the copy across `en` and `id` using `<T>`

The voice across case studies is consistent: trace the missing sentence first, the product decision second, the outcome last. Not the other way around.

---

## Contributing

This is a personal site, not an open-source project. Pull requests are not expected. If you found a bug or a broken link, open an issue and describe what you saw versus what you expected.

If you are a developer evaluating Oci for work and you want to see how the codebase is organized, the `docs/` folder is the honest map. `worklog.md` tracks what actually happened, in order, with dates.

---

## Documentation

| Document | What it covers |
|---|---|
| `docs/project-context.md` | The full briefing: purpose, audience, architecture, stack rationale |
| `docs/worklog.md` | Session-by-session changelog. Read this to understand recent decisions. |
| `docs/architecture/` | Design decisions, indexed by date |
| `docs/bug-fixes/` | Problems and how they were traced |
| `docs/design/` | Visual and editorial decisions; `landing-redesign.md` covers the landing page and the 16 Dec 2026 document pages (case studies, writing, 404) |
| `docs/landing-audience-audit.md` | Homepage evaluation for non-technical readers: heuristic scores, persona walk-through, questions for testing with real people |

Start with `project-context.md`. It is the source of truth for why this site is shaped the way it is.

---

## License

All code in this repository is © Laksmana Tri Moerdani. The source is visible for transparency and for developers evaluating the work. It is not licensed for redistribution, rebranding, or competitive use. If you want to build something similar, open a conversation first.

---

## Contact

The site explains the problem and the help. The closing section is the next step.

If you run or lead a business that has a problem the software should solve, or should have solved, the closing section at [ltmoerdani.com](https://ltmoerdani.com) is the right door. You do not need the technical words. Write in by email or WhatsApp, or reach out on LinkedIn. Everything else, including this README, is preamble.

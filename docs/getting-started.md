**Status:** 🟢 Active

# Getting Started with ltmoerdani.com

**Topic:** setup
**Created:** 2026-07-05
**Updated:** 2026-12-16
**Tags:** #nextjs #react #typescript #setup #deploy
**Supersedes:** —

---

## Overview

How to run, edit, and deploy the site. The homepage was rebuilt in December 2026, and on 16 December 2026 the case, writing and 404 pages were brought onto the same Redline system. Both are described in `docs/design/landing-redesign.md`, including its `Document pages on Redline` section. The sections below describe the current `components/home/` and `components/doc/` layout. The July 2026 layout is recorded in `docs/project-context.md`, section 10.

> Personal site of Laksmana (Oci) Tri Moerdani, Fractional CPO, Jakarta.

---

## Quick Start

### Prerequisites

- **Node.js** 20.9 or newer (the minimum for Next.js 16)
- **npm**

### Install & Run

```bash
git clone <repo-url>
cd ltmoerdani
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). `proxy.ts` redirects `/` to `/en` or `/id` based on the saved locale cookie, then the browser's language.

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Dev server (localhost:3000) |
| `npm run build` | Production build |
| `npm run start` | Start production server |

If the dev server shows `Internal Server Error` after a Turbopack cache problem, see Troubleshooting.

### Environment

| Variable | Required | Default |
|----------|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Production only | `http://localhost:3000` |

It is the only environment variable the code reads (`i18n/config.ts`). It sets the production URL for the sitemap and OG tags.

---

## Project Structure

```
ltmoerdani/
├── app/
│   ├── [locale]/                  # All pages under the locale segment
│   │   ├── layout.tsx             # html lang, fonts, i18n provider, metadata
│   │   ├── page.tsx               # Homepage
│   │   ├── work-with-me/          # Offer page (/work-with-me)
│   │   ├── writing/               # Writing index and posts
│   │   ├── not-found.tsx          # Locale-aware 404
│   │   └── case/                  # Case studies: myarchery, opencode, pro-archery, campaign-forge
│   ├── api/installs/              # Read-only route: VS Code install count for OpenCode
│   ├── jual-tanah-bogor/          # Standalone landing page, outside i18n
│   ├── layout.tsx                 # Root layout, with the legacy fonts for /jual-tanah-bogor
│   ├── globals.css                # Site-wide tokens and global styles
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── home/                      # Homepage sections, one file each
│   │   ├── hero3d/                # Hero 3D scene (scene.ts, stage.ts, kit.ts, modules/, wires.ts, …)
│   │   └── styles/                # Per-section CSS, plus tokens.css, doc.css and doc-*.css
│   ├── doc/                       # DocShell, DocHero (and OpencodeLive) for case/writing/404
│   ├── T.tsx                      # Inline bilingual copy
│   ├── Reveal.tsx                 # Scroll reveal (only /jual-tanah-bogor)
│   ├── CasePrimitives.tsx, CaseFooter.tsx
│   └── HtmlLang.tsx               # <html lang>
├── i18n/
│   ├── config.ts                  # Locales, base URL (source of truth)
│   ├── navigation.ts
│   └── request.ts                 # Message loader
├── lib/                           # contact.ts (channels), blog.ts (posts)
├── messages/
│   ├── en.json
│   └── id.json
├── proxy.ts                       # Locale negotiation (Next.js 16 name for middleware)
├── public/                        # Static assets, logos, exhibits
├── video/                         # Standalone Remotion project for the exhibit clips
└── docs/                          # Documentation, including prototype/ (v1 to v3)
```

Homepage (`app/[locale]/page.tsx`) composes these sections, in order:

```
Nav → Hero (with Ledger) → Help → Work → Practice → Method
    → Journey → Proof → Record → Closing
```

The homepage also mounts the cursor lamp (`Lamp`) and the film grain layer.

---

## Working with i18n

### URL-Driven Locales

- `/en/...` — English (default)
- `/id/...` — Bahasa Indonesia
- `/` — redirects based on the `NEXT_LOCALE` cookie, then the `Accept-Language` header

### Inline Bilingual Copy

Use the `<T>` component for most copy:

```tsx
import { T } from '@/components/T';

<T en="Work" id="Karya" />
```

Only the matching language renders, so there is no hidden duplicate content.

### Framework-Level Strings

For navigation labels, metadata, and structural strings, edit:

- `messages/en.json`
- `messages/id.json`

### Adding a Locale

1. Add the code to `locales` in `i18n/config.ts`
2. Create `messages/{code}.json`
3. Add it to `localeHtmlLang` and `localeLabels`

---

## Editing a Homepage Section

Each section is a component in `components/home/`, with its styles in `components/home/styles/`:

```tsx
// components/home/Help.tsx
import { T } from '@/components/T';

export function Help() {
  return <T en="English copy" id="Teks Indonesia" />;
}
```

- Use `<T en="..." id="..." />` for any user-facing text.
- Homepage sections use the scroll-driven CSS in `components/home/styles/`. `Reveal` (`components/Reveal.tsx`) is used only by `/jual-tanah-bogor`. Document pages use the on-load entrance motion in `doc.css` (`d-rise`/`d-fade`) and `Atmos`.
- The design rules for each section (what it is for, which background layers it may use), and the 16 December 2026 extension to document pages, are in `docs/design/landing-redesign.md` — see its `Document pages on Redline` section.

---

## Adding a Case Study

Case pages are server components on the shared Redline document layout. Their metadata is generated per locale.

1. Create `app/[locale]/case/your-slug/page.tsx`.
2. Export `generateStaticParams()` for the locales and an async `generateMetadata({ params })` with the title, description, canonical, alternates and Open Graph for each locale; call `setRequestLocale(locale)` in the page.
3. Compose the page with `DocShell`, `DocHero` and the shared primitives:

```tsx
// app/[locale]/case/your-slug/page.tsx
import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { locales, defaultLocale } from '@/i18n/config';
import { CaseFooter } from '@/components/CaseFooter';
import { CaseSection, CaseStatGrid } from '@/components/CasePrimitives';
import { T } from '@/components/T';
import { DocShell } from '@/components/doc/DocShell';
import { DocHero } from '@/components/doc/DocHero';
import '@/components/home/styles/doc-your-slug.css'; // only if this page needs its own rules

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const active = hasLocale(locales, locale) ? locale : defaultLocale;
  return {
    title: active === 'id' ? 'Judul' : 'Title',
    description: active === 'id' ? 'Ringkasan' : 'Summary',
    // add metadataBase, alternates (canonical/languages/x-default) and openGraph
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <DocShell footer={<CaseFooter next={{ href: '/case/another-slug', en: 'Another case', id: 'Kasus lain' }} />}>
      <DocHero
        noteEn="Case study"
        noteId="Studi kasus"
        titleEn="What was missing"
        titleId="Yang tidak ditulis"
        ledeEn="The problem in plain words"
        ledeId="Masalah dalam bahasa sehari-hari"
      >
        <CaseStatGrid>...</CaseStatGrid>
      </DocHero>
      <CaseSection titleEn="The decision" titleId="Keputusan">
        <T en="English copy" id="Teks Indonesia" />
      </CaseSection>
    </DocShell>
  );
}
```

4. If the page needs page-only styles, add `components/home/styles/doc-your-slug.css` and import it as above. `DocShell` already loads `tokens.css` and `doc.css`.
5. Add an entry card in `components/home/Work.tsx`. Use `<T>` for bilingual copy and `Link` from `@/i18n/navigation` for links to other pages.

---

## Design Tokens

There are two token files and one shared document stylesheet:

- **`app/globals.css`** holds site-wide tokens (`:root`) loaded on every route, including `--accent` and the variables consumed by `/jual-tanah-bogor`.
- **`components/home/styles/tokens.css`** holds the tokens scoped to `.home`: `--bg`, `--text`, `--text-muted`, `--accent` (`#2B45D4`), `--ink-bg`, `--accent-on-ink`, and the spacing, type and motion scales. `DocShell` imports it, so the homepage and the case, writing and 404 pages share the same paper and ink colours.
- **`components/home/styles/doc.css`** holds the shared document styles and entrance motion (`d-rise`/`d-fade`); an individual case can add a scoped `doc-*.css`.

Use tokens in styles. Do not hardcode hex values, except where the design doc names one.

---

## Prototypes

Stored in `docs/prototype/` for reference. They are HTML design references, not production code:

- **v1/** — Initial concept
- **v2/** — Portfolio variants
- **v3/** — Case study pages

---

## Troubleshooting

### `Internal Server Error` with Turbopack

Delete the cache and restart:

```bash
rm -rf .next
npm run dev
```

### Page returns 500 with "No intl context found"

Make sure the page is under `app/[locale]/` and `NextIntlClientProvider` is in the layout. Client components that use `<T>` must be marked `'use client'`.

### Hero scene does not appear

The 3D scene needs WebGL2 and a non-software GPU. Without them the page shows the CSS stage alone, which is the intended fallback. To test a quality tier, add `?tier=low` (or `mid` or `high`) to the URL.

---

## Deployment

Pushing to `main` deploys the site. The GitHub Actions workflow `.github/workflows/deploy.yml` connects to the production server over SSH and runs the server's deploy script. The site is not hosted on Vercel.

1. Merge the change into `main` (feature branches do not deploy).
2. Watch the "Deploy to Production" run in GitHub Actions.
3. Check `/en` and `/id` on the production domain.

Production builds need `NEXT_PUBLIC_SITE_URL=https://ltmoerdani.com`. The deploy script on the server must provide it; this document does not record where it is set.

---

*Last updated: 2026-12-16*

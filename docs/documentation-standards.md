# 📋 Documentation Standards

**Project:** ltmoerdani.com — Personal portfolio website
**Version:** 1.1 | **Updated:** 2026-12-16

---

## 🎯 Core Principles

| # | Principle | Description |
|---|-----------|-------------|
| 1 | **One topic = one document** | Consolidate, don't fragment |
| 2 | **Self-contained** | Reader doesn't need to open other docs |
| 3 | **Codebase verification** | Cross-check against codebase before deprecating |
| 4 | **English default** | Bahasa Indonesia allowed for narrative/personal notes; technical terms stay English |
| 5 | **No hardcoded secrets** | Use placeholders or safe references |

### Codebase Verification
```bash
# ALWAYS verify before deprecating — check if pattern is still in use
grep -r "ComponentName" app/ components/
```
> ⚠️ **NEVER** deprecate just because it looks old. Verify first!

---

## 📁 File Naming & Header

### Naming Format
```
docs/{subfolder}/[seq]-[YYYY-MM-DD]-[kebab-case-description].md
```

**Example:** `docs/case-studies/01-2026-07-05-myarchery-founder-builder.md`

**Rules:**
- Lowercase • kebab-case
- Sequential 2-digit prefix per subfolder (reset per cluster)
- Date = **creation date** (immutable — never updated on edit; use header `Updated:` for last-modified)
- Group by topic in subfolders (architecture, case-studies, design, bug-fixes, etc.)
- Date is always present in filename (ISO 8601 format: `YYYY-MM-DD`)

> 💡 **Why creation date in filename?** Provides chronological context at a glance without opening the file, and stays stable across edits (unlike "last modified" which would force constant renames and break links). The header `Updated:` field tracks when the file was last edited.

> Files at the root of `docs/` (for example `project-context.md`, `getting-started.md`, `worklog.md`) are living reference documents. They are kept under stable names so links do not break, and they are not numbered.

### Header Template
```markdown
**Status:** 🟢 Active | ✅ Solved | ⚠️ Deprecated

# Document Title

**Topic:** architecture / design / case-study / bugfix / setup
**Created:** YYYY-MM-DD
**Updated:** YYYY-MM-DD
**Tags:** #nextjs #react #portfolio #design
**Supersedes:** [Link if deprecated]

---

## Overview
[Brief description of the document]
```

### Common Tags
```
#nextjs #react #typescript #portfolio #design #prototype #case-study #bugfix #seo
```

---

## 📊 Status & Lifecycle

| Status | When to Use |
|--------|-------------|
| 🟢 **Active** | Ongoing, not yet finished |
| ✅ **Solved** | Issue fixed, still relevant for reference |
| ⚠️ **Deprecated** | Newer document exists (kept in original folder) |

### Lifecycle Rules
- **DELETE** → If 100% absorbed in new document
- **DEPRECATED** → If historical reference is needed, issue may recur
- **SOLVED** → If permanent fix and still useful for reference

> Deprecated documents stay in their **original folder** with status marking.

---

## 🔐 Security Rules

**NEVER** include in documentation:
- Passwords, API keys, tokens
- Database URLs with credentials
- Production secrets
- Server addresses, SSH users or key locations for production hosts

### ✅ Safe Patterns
```bash
# Environment variable
ANALYTICS_ID=YOUR_ANALYTICS_ID

# Placeholder
API_KEY=YOUR_API_KEY
```

The site has no database or form backend (its only server code is the read-only install-count route), so there should be few secrets. The rule still applies to analytics IDs, form service tokens, deploy keys and server details. Describe deployment by workflow file and script path only; the secret values live in the repository's secret store.

---

## 📂 Folder Structure

Layout first recorded 2026-12-15, verified against the repository on 2026-12-16. Verify again before relying on it; this tree is a summary, not a generated index.

```
/
├── app/                              # Next.js App Router
│   ├── layout.tsx                    # Root layout (legacy fonts, only for /jual-tanah-bogor)
│   ├── globals.css                   # Legacy global styles and tokens (/jual-tanah-bogor)
│   ├── icon.png                      # Favicon
│   ├── robots.ts, sitemap.ts         # Crawl and sitemap
│   ├── [locale]/                     # All pages live under the locale segment
│   │   ├── layout.tsx                # <html lang>, metadata, providers; Redline fonts
│   │   ├── page.tsx                  # Homepage
│   │   ├── not-found.tsx             # Locale-aware 404
│   │   ├── case/                     # campaign-forge, myarchery, opencode, pro-archery
│   │   ├── work-with-me/page.tsx     # Offer page
│   │   └── writing/                  # Index and [slug]
│   ├── api/installs/route.ts         # Read-only install count (cached)
│   └── jual-tanah-bogor/             # Standalone landing page, outside i18n
│
├── proxy.ts                          # Locale negotiation and prefix enforcement (Next.js 16)
│
├── components/
│   ├── home/                         # Homepage sections, atmosphere, hero 3D
│   │   ├── hero3d/                   # scene.ts, stage.ts, kit.ts, modules/, wires.ts, base.ts, …
│   │   └── styles/                   # One CSS file per section, tokens.css and doc*.css
│   ├── doc/                          # Shared Redline document layer (DocShell, DocHero, OpencodeLive)
│   ├── T.tsx                         # Inline bilingual copy
│   ├── HtmlLang.tsx                  # <html lang>
│   ├── Reveal.tsx                    # Scroll reveal wrapper (only /jual-tanah-bogor)
│   └── CasePrimitives.tsx, CaseFooter.tsx  # Case study primitives and prev/next footer
│
├── i18n/                             # config.ts (source of truth), navigation.ts, request.ts
├── messages/                         # en.json, id.json (framework-level strings)
├── lib/                              # blog.ts, contact.ts, useInstallCount.ts
├── video/                            # Remotion project for video exhibits
├── public/                           # Static assets (logos/ for record and timeline)
│
├── docs/                             # This documentation
│   ├── documentation-standards.md    # This file
│   ├── project-context.md            # Current project state
│   ├── getting-started.md            # Setup and local development
│   ├── release-guide.md              # Releases and deployment
│   ├── changelog-guide.md            # Changelog conventions
│   ├── worklog-guide.md              # Worklog conventions
│   ├── worklog.md                    # Session log and open issues
│   ├── landing-audience-audit.md     # Audience test and audit of the landing
│   ├── architecture/                 # Numbered records (2026-07)
│   ├── bug-fixes/                    # Numbered records (2026-07)
│   ├── case-studies/                 # Numbered records (2026-07)
│   ├── design/                       # landing-redesign.md (current); numbered records
│   ├── github/                       # Repository workflow notes
│   └── prototype/                    # v1–v3 HTML prototypes (design reference)
│
├── .github/workflows/deploy.yml      # Deploy to production on push to main
│
├── package.json
├── tsconfig.json
├── next.config.js                    # Build configuration (next-intl plugin)
└── next-env.d.ts
```

Fonts: `app/layout.tsx` loads Archivo, Instrument Serif and JetBrains Mono only for `/jual-tanah-bogor`; all locale pages load Newsreader and Atkinson Hyperlegible Next from `app/[locale]/layout.tsx` (declared in `components/home/fonts.ts`). Canonical design reference: [design/landing-redesign.md](design/landing-redesign.md).

### Subfolder Clustering Guide (when docs grow)

| Subfolder | Content |
|-----------|---------|
| `architecture/` | Site architecture, routing, design system |
| `design/` | Prototypes, design tokens, copywriting decisions |
| `case-studies/` | Narrative + data for each featured project |
| `bug-fixes/` | Issue logs, root cause analysis, fixes |
| `releases/` | Public release notes for major site updates |

> When adding a new doc, pick the most relevant subfolder. Create a new subfolder only if the topic is genuinely distinct and has ≥3 documents.

---

## 🔄 Workflow

### Development Phase
Create separate documents during research/analysis/implementation → **OK**

### Consolidation Phase
```
User: "merge these, make compact"
├── Read all related documents
├── Write 1 main document
├── Preserve substance, remove redundancy
└── DELETE old documents that are absorbed
```

### ⏱️ Consolidation Rules: Timeline Order

**REQUIRED** when merging multiple documents/issues:

1. **Arrange chronologically** — Earliest issue on top, newest at bottom
2. **Include dates** — Each issue/event must have a date
3. **Create a clear timeline** — Reader must understand the order of events

### Historical Records

Numbered records (architecture, bug-fixes, case-studies, design) describe the state at their creation date. They are not rewritten to match later code. When the current behaviour changes, add a note or a successor link, and update the canonical current document.

---

## ✅ Final Checklist

Before committing documentation:

- [ ] Header complete (Status, Topic, Updated, Tags)
- [ ] Overview section present
- [ ] **No secrets/credentials**, and no production server details
- [ ] Not redundant with another document
- [ ] Root directory clean (no temp scripts)
- [ ] Codebase verified before deprecating

---

**This guide is for maintainability. Flexible, not rigid.**

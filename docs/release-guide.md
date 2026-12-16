**Status:** 🟢 Active

# Release Guide

**Topic:** setup
**Created:** 2026-07-05
**Updated:** 2026-12-16
**Tags:** #deploy #release
**Supersedes:** —

Workflow for shipping public releases of **ltmoerdani.com**.

---

## Core Principle

For a personal portfolio, releases are lightweight. No dual-track (internal changelog vs marketing release notes) — the audience is the site owner and future collaborators.

| Document | Audience | Tone |
|----------|----------|------|
| `docs/worklog.md` (there is no `CHANGELOG.md` yet) | Owner, AI, contributors | Technical, concise |
| Git tags | Public (if open repo) | Neutral |

---

## Versioning

```
v1.0.0  — Initial production launch
v1.1.0  — New case study
v1.0.1  — Copy fix, CSS tweak
v2.0.0  — Full redesign
```

### When to Bump

| Change | Bump | Announce? |
|--------|------|-----------|
| Typo / copy fix | Patch | No |
| CSS adjustment | Patch | No |
| New case study / section | Minor | Optional |
| Complete redesign | Major | Yes |
| Domain launch | Major | Yes |

---

## How a Deploy Happens

Production is not hosted on Vercel. A push to `main` runs `.github/workflows/deploy.yml` ("Deploy to Production"), which connects to the server over SSH and runs the server's deploy script. The workflow can also be started by hand (`workflow_dispatch`) from the Actions tab.

Consequences for releases:

- Merging to `main` is the deploy. Nothing else needs to be triggered for a routine release.
- Check the run in the Actions tab. A green run means the script finished, not that the page is right. Confirm the page afterwards (see the smoke test below).
- The deploy script, server address and secret values are not recorded in this repository. They are managed on the server and in the repository's secret store.

---

## Workflow

### A. Routine Patch

1. Code + test
2. Add changelog entry (if maintained)
3. Commit: `docs: changelog x.y.z`
4. Merge to `main` (this starts the deploy, see "How a Deploy Happens")
5. Check the Actions run, then the smoke test: `/en` and `/id` return 200 and show the change
6. Done

### B. Minor Release

1. Merge changes to `main`
2. Update changelog + `package.json` version
3. Tag:
   ```bash
   git tag -a vX.Y.Z -m "Release vX.Y.Z — [Name]"
   git push origin main --tags
   ```
4. Deploy (merging to `main` starts it)
5. Optional: share on social

### C. Major Release

1. Pre-flight:
   - All features merged + tested
   - Changelog updated
   - Version bumped
   - Mobile QA across breakpoints
   - SEO metadata present
2. Tag + push
3. Deploy to production
4. Smoke test:
   - Homepage loads at `/en` and `/id`
   - Case study links work
   - Language toggle works
   - Mobile responsive
5. Optional announcement

---

## Pre-Release Checklist

### Content
- [ ] All copy finalized (EN/ID)
- [ ] Case study data accurate
- [ ] Contact info current

### Technical
- [ ] `package.json` version matches
- [ ] `npm run build` succeeds
- [ ] Both `/en` and `/id` render correctly
- [ ] Fonts loading (all locale pages: Newsreader, Atkinson Hyperlegible Next; `/jual-tanah-bogor`: Archivo, Instrument Serif, JetBrains Mono — see [canonical design reference](design/landing-redesign.md))
- [ ] No console errors
- [ ] `NEXT_PUBLIC_SITE_URL` set for production
- [ ] SEO: metadata, hreflang, OG, sitemap

### Deployment
- [ ] Domain `ltmoerdani.com` resolves and serves over HTTPS
- [ ] Deploy workflow run is green
- [ ] `/en` and `/id` return HTTP 200 after the deploy

---

## References
- [Semantic Versioning](https://semver.org/)
- `docs/changelog-guide.md`
- `docs/worklog.md`

---

*Updated: 2026-12-16 • Project: ltmoerdani.com*

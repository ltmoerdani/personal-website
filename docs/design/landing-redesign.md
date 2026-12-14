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

All facts in the old components are carried over unchanged (12,000+ SKUs, Rp10M+ monthly transactions, 8,000+ MyArchery users, live OpenCode installs via `/api/installs`, 3 continents, 20 years, 5.0 rating, the timeline roles and dates, awards, credentials, email, LinkedIn). MyArchery is 8,000+ everywhere (owner decision, 14 Dec 2026).

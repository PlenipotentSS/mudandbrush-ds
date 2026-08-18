# Brand status

**Two sources, with a decided precedence.**

- `logo-source/*.svg` — the logo artwork, tracked in the repository.
  **Authoritative for the three leads (ink, clay, glaze)**, decided 2026-08-17.
- `brand/Mud & Brush Design V2.pdf` — 23 pages, marked *FOR REVIEW*.
  Authoritative for everything else: the greens, oat, the glaze accents, type,
  shape, voice, and the applied print and web kits.

  **The PDFs are not in the repository.** The guide is an unreleased internal
  document, and this repo is public so it can publish the showcase, so `brand/`
  is gitignored and kept locally. Anyone needing it should ask the studio.

  As of V2 the guide's colour page and the artwork agree exactly, so the
  precedence above no longer resolves any live conflict — it is recorded in case
  a future revision diverges again.

`src/styles/tokens.css` carries both, and the verification gate asserts every
value against whichever source owns it — naming that source when it fails.

## What the guide settled

| | |
| --- | --- |
| Leads *(from the artwork, superseding the guide's page)* | INK `#2A2C24`, CLAY `#B57351`, GLAZE `#3F7CA6` |
| Support | SAGE `#57654F`, MOSS `#363E30`, SOFT SAGE `#98A488` |
| Grounds | WHITE `#FFFFFF` (web), OAT `#F4EDE0` (print) |
| Accents, sparing | TEAL `#2C7C77`, CELADON `#93B3A1`, MARIGOLD `#E0A233`, CORAL `#D98A6A` |
| Type | Playfair Display (display), Newsreader (body, 17px/1.55), Mulish 700 (labels, +0.14em) |
| No mono | Ruled out: "it read too technical for a brand about ease and access" |
| Shape | Buttons and chips are pills; panels softly rounded |
| Voice | Warm, plainspoken. Short fragments, em-dash asides, "you" and "we", CTAs ending in →. No emoji, no hype. |

The two-sided studio is the core idea — Mud (wheels, wet clay) and Brush
(brushes, glaze, colour) — and it is encoded as `mud` / `brush` prop values
throughout the library rather than as raw colours.

## Superseded

Two earlier palettes exist. Neither is implemented; both are recorded so nobody
re-derives from them by accident.

| Source | Date | Palette |
| --- | --- | --- |
| `Repos/mudandbrush/src/index.css` (landing page) | 2026-07-16 | sage `#5A7150`, near-white `#FCFCFA`, Fraunces |
| `~/Downloads/mud-and-brush-marketing-kit.html` | 2026-07-18 | paper `#ECE5D6`, clay `#6E5A44`, cobalt `#274B86`, celadon, ember |

The live landing page at `Repos/mudandbrush` **still uses the July sage
palette** and does not match the brand guide. Bringing it onto this library is
outstanding work, tracked nowhere else.

## Open items needing a decision

### 1. Logo assets — complete, bar two small gaps

**Installed 2026-08-17:** eight supplied SVGs in `assets/`, published as
`@mudandbrush/design-system/assets/*.svg`. True vector, transparent, no embedded
raster. The interim PNGs are gone.

| | Positive | Reversed (white) |
| --- | --- | --- |
| stacked → `logo-primary` | ✓ | ✓ |
| inline → `logo-horizontal` | ✓ | ✓ |
| wordmark, wordmark+tagline, monogram, ampersand | ✓ | — |

Usage, per the studio: **stacked (`primary`) is the everyday default; inline
(`horizontal`) is for headers, nav bars, and signage** where vertical room is
tight. This matches the guide's own labels. On clay, glaze, or ink, use the
reversed file and set `reversed`.

Remaining gaps, both minor: no reversed variants of the wordmark, monogram, or
ampersand, and the vessel motifs are still a PNG derived from the logo PDF.

One handling note: every supplied SVG uses Illustrator's generic `.cls-1`,
`.cls-2` … class names in an internal `<defs><style>`. Inlining two of them into
the same document would make those rules collide and recolour each other. Placed
as `<img src>`, which is what `<Logo>` does, each is its own document and safe.

### 2. The error colour — settled

The palette contains no red. `--mb-danger` is `#9C3B26`, a deepened brick chosen
to stay in the earthy family while remaining distinguishable from CLAY `#BD714D`
(coral would read as clay at a glance and undermine an error state).
**Approved 2026-08-17.** It is an extension to the guide rather than a guide
value, so it is recorded here rather than treated as brand canon.

`--mb-warning-ink` (`#7A5510`) is likewise a darkened marigold: MARIGOLD
`#E0A233` on white is about 2.1:1, far short of the 4.5:1 needed for body text,
so marigold is used for fills and the darker tone for text.

### 3. Dark mode is an extension — and no longer the default

The guide says web backgrounds are white and is silent on dark mode.

`ThemeProvider` therefore **defaults to light** (changed 2026-08-17, on the
instruction that the background be white). It previously defaulted to
`'system'`, which on a machine set to dark mode rendered the whole studio on
`#1C1F18` — a ground the brand does not have. `'system'` is still available,
opt-in.

The dark theme itself is kept, derived from ink and moss so it stays in the
brand's colours. It is not guide-sanctioned. **If it should be removed entirely,
say so** — it is one block in `tokens.css` plus the `'dark'` preference, and the
gate's light/dark parity check would come out with it.

### 4. Artwork vs guide on the three leads — settled: the artwork wins

Decided 2026-08-17. `src/styles/tokens.css` and the gate now hold the artwork's
values, so UI colour matches the logo exactly.

| | Artwork — adopted | Guide's colour page — superseded |
| --- | --- | --- |
| CLAY | `#B57351` | `#BD714D` |
| GLAZE | `#3F7CA6` | `#3380AC` |
| INK | `#2A2C24` | `#262922` |

Two details worth recording:

- The positive artwork carries a **second ink**, `#231F20`, on a handful of
  paths. `#2A2C24` is dominant and is what the logo file's own swatch page
  names, so that is the token value. If the files are ever reissued, worth
  collapsing to one.
- The logo's swatch page lists glaze as `#3E7CA6`, one digit off the `#3F7CA6`
  its own paths use. The paths win.

The greens, oat, and the glaze accents were never in dispute and still come from
the guide.

**One consequence to accept or fix:** white on clay `#B57351` measures
**3.79:1** — enough for large text, short of the 4.5:1 a 13px button label
needs. It is the guide's own button treatment (white on clay, white on glaze),
so it has been kept rather than quietly altered, and the gate prints the measured
ratio on every run so it cannot fade from view. White on glaze is 4.52:1 and
passes. If the shortfall matters more than the exact match, `--mb-accent-hi`
(`#986144`) reaches 5.09:1 and is a one-line change.

### 5. The guide is still marked "FOR REVIEW"

It is the newest and most complete artifact, and its own footer says V2 while
the filename says V1. If a later revision lands, the gate in
`scripts/verify.mjs` will fail loudly on any colour that changed — which is the
intended behaviour, not a bug to route around.

## What re-basing cost, for reference

Colour, type, and shape all live in `src/styles/tokens.css`; every component
reads `--mb-*`, so the palette swap was one file. What needed real work:

- `Wordmark` was **deleted** — it typeset the wordmark in Fraunces, which the
  guide forbids. Replaced by `Logo`.
- Fraunces was removed entirely; Playfair Display, Newsreader, and Mulish added
  as self-hosted variable woff2.
- The monospace token and `Text font="mono"` were removed.
- Sharp 2px corners → pills and 12px panels.
- Label tracking 0.28em → the guide's 0.14em.
- `--mb-clay` had meant "danger"; it is now a brand lead, so the whole status
  layer was renamed and re-derived.
- New components the guide specifies: `Chip`, `Price`, `Roundel`, `ClassCard`,
  `Logo`.

## Notes

- The brand PDFs have no text layer and this machine has no `poppler`, `qpdf`,
  or ghostscript. Pages were read by splitting the PDF with a small pure-Python
  splitter and rendering each page through macOS `qlmanage`. If you need to do
  it again, `brew install poppler` then
  `pdftoppm -png -r 150 "brand/Mud & Brush Design V1.pdf" out`.
- The repo has a `.git` directory but **no commits yet**. Nothing is committed.

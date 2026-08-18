# Brand assets

The supplied vector lockups, copied from `brand/` and published as
`@mudandbrush/design-system/assets/<name>.svg`.

| File | Lockup | Ratio | Min width | Use it for |
| --- | --- | --- | --- | --- |
| `logo-primary.svg` | stacked | 1.55:1 | 120px | **the everyday default** |
| `logo-horizontal.svg` | inline | 3.88:1 | 180px | headers, nav bars, signage — anywhere vertical room is tight |
| `logo-wordmark-tagline.svg` | wordmark + POTTERY STUDIO | 4.54:1 | 180px | when the vessels are already present |
| `logo-wordmark.svg` | wordmark alone | 7.44:1 | 180px | tight horizontal bands |
| `logo-monogram.svg` | M&B | 2.77:1 | 24px | stickers, favicons |
| `logo-ampersand.svg` | the ampersand | 1.04:1 | 24px | stamps, avatars |
| `logo-primary-reversed.svg` | stacked, **white** | 1.55:1 | 120px | on clay, glaze, or ink |
| `logo-horizontal-reversed.svg` | inline, **white** | 3.88:1 | 180px | on clay, glaze, or ink |
| `motif-vessels.png` | vessel motifs | — | — | decoration (raster — no SVG supplied) |

Those ratios are the **artwork's** ratios, not the supplied files'. Every
supplied lockup carries empty canvas around the mark — see below.

```tsx
import logo from '@mudandbrush/design-system/assets/logo-horizontal.svg'

<Logo src={logo} lockup="horizontal" width={210} />
```

Pass the matching `lockup`: it applies the guide's minimum width and holds the
aspect ratio so the page does not shift while the file loads.

**Clear space is opt-in.** `clearSpace` pads the logo by ~8% of its rendered
width; it is off by default because in a laid-out page the surrounding gap
already provides that room. (It used to be on, and used a fixed `0.5em` that
resolved against the inherited font size — the same handful of pixels whether
the logo was 24px or 400px wide. Both are fixed.)

**Dark themes swap automatically.** Pass `reversedSrc` and the logo switches to
the white file whenever the resolved theme is dark, including `'system'` on a
machine set to dark:

```tsx
<Logo src={logoPrimary} reversedSrc={logoPrimaryReversed} lockup="primary" />
```

Use the `reversed` prop to force it either way — `true` for a logo on a clay,
glaze, or ink panel inside a light page, `false` for one on a light card inside
a dark page.

## Source of truth

[`logo-source/`](../logo-source) — the artwork exactly as supplied, tracked and
never modified — installed by `npm run assets`
(`scripts/normalize-logo-svgs.py`).

**Every supplied file has empty canvas around the mark**, and the amount differs
per file, so it is an artboard-export artifact rather than a clear-space spec:

| Lockup | Art fills its viewBox | So `width={300}` drew a mark |
| --- | --- | --- |
| primary | 69% x 59% | 208px wide |
| horizontal | 65% x 37% | 196px wide |
| wordmark + tagline | 69% x 41% | 208px wide |
| wordmark | 65% x 29% | 196px wide |
| monogram | 48% x 32% | 145px wide |
| ampersand | 33% x 32% | 100px wide |

The script crops each viewBox to the artwork's bounds, so `width` means what it
says. No artwork is altered and `brand/` is never touched — only the empty margin
goes. Reversed files inherit their counterpart's crop box exactly, so the mark
cannot change shape moving onto a dark ground.

Bounds are computed from the path data, flattened — not by rendering. Measuring
by render gave wrong answers twice here: Quick Look sizes a width/height-less SVG
to its content bounds, and pads thumbnails to a square with white.

The mapping, since the file names differ:

| In `logo-source/` | Installed as |
| --- | --- |
| `stacked.svg` | `logo-primary.svg` |
| `inline.svg` | `logo-horizontal.svg` |
| `wordmark-tagline.svg` | `logo-wordmark-tagline.svg` |
| `wordmark.svg` | `logo-wordmark.svg` |
| `lettermark.svg` | `logo-monogram.svg` |
| `ampersand.svg` | `logo-ampersand.svg` |
| `white-stacked.svg` | `logo-primary-reversed.svg` |
| `white-inline.svg` | `logo-horizontal-reversed.svg` |

The brand PDFs are **not** in the repository — the guide is marked FOR REVIEW,
so `brand/` is gitignored and kept locally.

The installed names follow the brand guide's own labels (PRIMARY, HORIZONTAL,
WORDMARK…) so the `lockup` prop reads the same as the guide.

## What these can and cannot do

- **True vector**, transparent, no background rect, no embedded raster. Scale
  freely, print freely.
- **Dark grounds take the reversed files.** The positive lockups are for white
  and oat; on clay, glaze, or ink use `logo-*-reversed.svg` and set `reversed`:

  ```tsx
  <Logo src={logoHorizontalReversed} lockup="horizontal" reversed width={210} />
  ```

  Reversed exists for the two lockups that need it — stacked and inline. The
  wordmark, monogram, and ampersand have no white variant yet.
- **Do not inline several into one document.** They all use Illustrator's
  generic `.cls-1`, `.cls-2` … class names inside `<defs><style>`, which would
  collide and recolour each other. As `<img src>` each is its own document, so
  the shipped usage is safe.

## Colour: the artwork is the authority

Resolved 2026-08-17. Where the artwork and the guide's colour page disagreed,
**the artwork wins**, so UI colour now matches the logo exactly:

| | Artwork — now in the tokens | Guide's colour page |
| --- | --- | --- |
| Clay | `#B57351` | ~~`#BD714D`~~ |
| Glaze | `#3F7CA6` | ~~`#3380AC`~~ |
| Ink | `#2A2C24` | ~~`#262922`~~ |

The greens, oat, and glaze accents are unchanged — the guide is their only
source. The positive artwork also carries a second ink, `#231F20`, on a few
paths; `#2A2C24` is the dominant value and the one the logo's own swatch page
names, so that is what the token holds.

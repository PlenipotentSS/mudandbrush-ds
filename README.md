# Mud &amp; Brush · Design System

The component library for Mud &amp; Brush Pottery Studio, built to **Brand Guide V2**.

**[Live showcase →](http://www.stevenstevenson.com/mudandbrush-ds/)** — every
component and variant, in both themes.

The studio has two sides and the palette says so: **clay** is the Mud side,
**glaze** blue is the Brush side, **ink** carries type. Greens support as studio
environment. Web backgrounds are white; oat is the print paper.

## Install

```bash
npm install
npm run build
```

## Use

Two things are required: import the stylesheet once, and wrap your tree in
`ThemeProvider`.

```tsx
import '@mudandbrush/design-system/styles.css'
import { ThemeProvider, ClassCard, Button, Stack } from '@mudandbrush/design-system'

export default function App() {
  return (
    <ThemeProvider applyToDocument>
      <Stack gap={4}>
        <ClassCard
          side="mud"
          title="First Throws"
          price="$65"
          description="Your first two hours at the wheel — center, open, and pull a bowl to keep."
          meta={['2 hrs', 'No experience']}
          action={<Button variant="mud" arrow>Claim a wheel</Button>}
        />
      </Stack>
    </ThemeProvider>
  )
}
```

**`ThemeProvider` is not optional.** Every token lives on its root element, so
components rendered outside one lose the entire palette. Set `applyToDocument`
when you render modals or tooltips through a portal.

**Consuming from source** (a monorepo, or this repo's own demo): import
`src/styles/all.css` explicitly. The bare CSS import inside `src/index.ts` is
side-effect-free to bundlers, which drop it and silently produce an unstyled
page. Published consumers are unaffected — they import `styles.css` above.

## Theming

**The default is light, and the ground is `#FFFFFF`.** The guide specifies a
white web background, so `ThemeProvider` does *not* follow the operating system
by default — on a machine set to dark mode it would otherwise put the studio on
a ground the brand does not have.

Three preferences: `'light'` (default), `'dark'`, and `'system'`, which follows
the OS and keeps following it. Opt into the last one explicitly:

```tsx
<ThemeProvider defaultPreference="system">
```

```tsx
const { theme, preference, setPreference, toggle } = useTheme()
```

Each theme also declares `color-scheme`, so scrollbars and native controls
follow the page rather than the OS — without it, a white page under OS dark
mode gets dark scrollbars.

The dark theme is an **extension**: the guide is silent on dark mode, so it is
derived from ink and moss to stay in the brand's own colours. See
[`BRAND-STATUS.md`](BRAND-STATUS.md).

## Tokens

Prefixed `--mb-` so the library never collides with a host application. Three
layers: brand constants (the guide's own values, theme-invariant), structural
(type, space, radius, motion), and semantic (what components consume, themed).

### Brand constants

The three leads are the **logo artwork's own fill values** — where the artwork
and the guide's colour page disagreed, the artwork won, so UI colour matches the
logo exactly. Everything below them comes from the guide.

| Role | Token | Value |
| --- | --- | --- |
| Wordmark & body | `--mb-ink` | `#2A2C24` |
| The Mud side | `--mb-clay` | `#B57351` |
| The Brush side | `--mb-glaze` | `#3F7CA6` |
| Support | `--mb-sage` | `#57654F` |
| Support | `--mb-moss` | `#363E30` |
| Support | `--mb-soft-sage` | `#98A488` |
| Print paper | `--mb-oat` | `#F4EDE0` |
| Accent (sparing) | `--mb-teal` | `#2C7C77` |
| Accent (sparing) | `--mb-celadon` | `#93B3A1` |
| Accent (sparing) | `--mb-marigold` | `#E0A233` |
| Accent (sparing) | `--mb-coral` | `#D98A6A` |

`--mb-mud` and `--mb-brush` alias clay and glaze, so code can name the side
rather than the colour. The verification gate asserts every value above against
the guide.

### Semantic — use these in components

| Group | Tokens |
| --- | --- |
| Surfaces | `--mb-surface`, `--mb-surface-2`, `--mb-surface-sunken`, `--mb-surface-ink`, `--mb-on-ink` |
| Type | `--mb-text`, `--mb-text-soft`, `--mb-text-faint` |
| Primary (ink) | `--mb-primary`, `--mb-primary-hi`, `--mb-primary-soft`, `--mb-on-primary` |
| Mud (clay) | `--mb-accent`, `--mb-accent-hi`, `--mb-accent-soft`, `--mb-on-accent` |
| Brush (glaze) | `--mb-accent-alt`, `--mb-accent-alt-hi`, `--mb-accent-alt-soft`, `--mb-on-accent-alt` |
| Lines | `--mb-line`, `--mb-line-strong` |
| Status | `--mb-success`, `--mb-warning`, `--mb-danger` (each `+ -ink`, `-bg`) |
| Elevation | `--mb-shadow-sm`, `--mb-shadow`, `--mb-shadow-lg` |

### Structural

| Group | Tokens |
| --- | --- |
| Type | `--mb-font-display`, `--mb-font-body`, `--mb-font-label` |
| Sizes | `--mb-text-xs` … `--mb-text-4xl`, with `--mb-text-body` at 17px |
| Tracking | `--mb-track-label` (**0.14em**), `-tight`, `-normal`, `-wide` |
| Space | `--mb-space-1` (0.25rem) … `--mb-space-8` (4rem) |
| Corners | `--mb-radius-sm` 6px, `-md` 12px, `-lg` 18px, `-pill`, `-round` |
| Measure | `--mb-measure` (34rem), `--mb-measure-wide` (52rem) |
| Motion | `--mb-ease`, `--mb-dur-fast`, `--mb-dur`, `--mb-dur-slow` |

Source of truth: [`src/styles/tokens.css`](src/styles/tokens.css).

## Type

Three faces, self-hosted as variable woff2 — no CDN, so the library works
offline and under a strict CSP.

| Face | Used for |
| --- | --- |
| **Playfair Display** | headlines, prices — the closest web match to the logo's serif |
| **Newsreader** | body copy, 17px / 1.55 |
| **Mulish** 700 | uppercase labels, chips, buttons, specs — at +0.14em |

**No monospace anywhere.** The guide rules it out as reading too technical for a
brand about ease and access; the gate fails if it reappears.

## Components

| Group | Components |
| --- | --- |
| Theme | `ThemeProvider`, `useTheme` |
| Brand | `Logo`, `Roundel` |
| Typography | `Heading`, `Text`, `Eyebrow`, `Price` |
| Layout | `Stack`, `Container`, `Divider` |
| Surfaces | `Card`, `ClassCard` |
| Actions | `Button` |
| Forms | `Field`, `Input`, `PasswordInput`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch` |
| Feedback | `Chip`, `Badge`, `Alert` |

### Three things the brand insists on

- **Buttons and chips are pills.** `--mb-radius-pill`, always. Panels are
  softly rounded at 12px. (An earlier draft of this library used sharp 2px
  corners, taken from the old landing page — that was wrong for this brand.)
- **Calls to action end in an arrow.** `<Button arrow>` appends it. The guide's
  voice section is explicit: warm, plainspoken, CTAs that end in →, no emoji,
  no hype.
- **The logo is placed, never typeset.** `<Logo src={…}>` takes the supplied
  asset. There is no font that reproduces the two-tone swash ampersand, and the
  guide says never to re-set the wordmark. Never recolour or split the
  clay/glaze pairing.

```tsx
import logo from '@mudandbrush/design-system/assets/logo-horizontal.png'

<Logo src={logo} lockup="horizontal" width={240} />
```

The supplied **SVG** lockups ship in [`assets/`](assets/README.md). Reach for
`primary` (stacked) by default and `horizontal` (inline) for headers, nav bars,
and signage — plus wordmark, wordmark+tagline, monogram, and ampersand. `lockup`
applies the guide's minimum width, reserves the clear space, and holds the aspect
ratio so nothing shifts as the file loads.

Pass `reversedSrc` and the logo swaps to the white file on its own whenever the
theme is dark — including `'system'` on a machine set to dark:

```tsx
<Logo src={logoPrimary} reversedSrc={logoPrimaryReversed} lockup="primary" />
```

Force it with `reversed` when the theme cannot tell: `true` for a logo on a
clay, glaze, or ink panel inside a light page, `false` for the reverse. Reversed
files exist for the stacked and inline lockups.

### Naming the two sides

`mud` and `brush` appear as prop values throughout — `<Eyebrow tone="mud">`,
`<Button variant="brush">`, `<ClassCard side="both">` — so application code
names the side of the studio rather than picking a colour.

## Scripts

| Script | Does |
| --- | --- |
| `npm run build` | ESM, CJS, types, `dist/index.css`, woff2, and `dist/assets/`. |
| `npm run assets` | Installs the logo SVGs from `brand/`, cropping any with wasted canvas. |
| `npm run assets:png` | Re-derives PNG lockups from the logo PDF. Fallback only. |
| `npm run typecheck` | `tsc --noEmit`. |
| `npm run verify` | The verification gate. Needs a build first. |
| `npm run check` | typecheck → build → verify. |
| `npm run demo` | Serves the showcase at <http://localhost:5273>. |

### The verification gate

`npm run verify` catches the failures that ship silently:

1. **Rendering and ARIA** — 38 cases render without throwing, and `Field`'s
   label / description / invalid wiring reaches its control in both directions.
2. **Unstyled output** — every `mb-*` class a component emits exists in the
   built stylesheet. A typo'd class name renders valid, entirely unstyled HTML,
   which no type checker will ever catch.
3. **Dead tokens** — every `var(--mb-*)` resolves, and every token themed for
   light has a dark counterpart.
4. **Brand drift** — each brand colour is checked against the guide's hex *on
   the token that must hold it*; the light ground is white and `ThemeProvider`
   defaults to light; each theme declares `color-scheme`; the three faces are
   present; monospace is absent; buttons and chips are pills; label tracking is
   0.14em.
5. **Orphan stylesheets** — every CSS file in `src/` is reachable from
   `src/styles/all.css`, and nothing imported is missing.
6. **Brand assets** — every lockup exists, is real vector (an SVG wrapping a
   bitmap fails), carries a usable `viewBox`, matches the aspect ratio
   `Logo.css` reserves for it, got copied into `dist/assets/`, and is exported
   from `package.json`. Any PNG still present must have a real alpha channel.

Every check is negative-tested: breaking each one makes it fail.

## Review

The showcase is published at
<http://www.stevenstevenson.com/mudandbrush-ds/> on every push to `main`, by
`.github/workflows/pages.yml` — which runs `npm run check` first, so a failing
gate blocks the deploy.

Locally:

```bash
npm run demo          # dev server on :5273
npm run demo:build    # production build into demo/dist
```

Every component and variant in both themes, with the guide's own class list and
copy, plus a theme switcher.

## Not done yet

- **White text on clay is 3.79:1** — AA for large text only, short of the 4.5:1
  a 13px button label needs. It is the guide's own button treatment, so it is
  kept and reported by the gate on every run rather than silently changed. A
  darker clay (`#986144`) would reach 5.09:1 if you want it.
- Reversed lockups exist for stacked and inline only — not wordmark, monogram,
  or ampersand.
- An SVG for the vessel motifs (still a PNG).
- No unit tests beyond the verification gate, and no visual regression tests.
- Not yet synced to claude.ai/design.
- No `Modal`, `Tooltip`, `Table`, `Tabs`, or navigation components.

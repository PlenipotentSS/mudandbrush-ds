# Building with Mud & Brush

## Wrap everything in ThemeProvider

Every token lives on `ThemeProvider`'s root element. Outside it, components lose
the entire palette and fall back to browser defaults — this is the single most
common way to get silently unstyled output.

```jsx
<ThemeProvider>
  <Container width="wide">…</Container>
</ThemeProvider>
```

It defaults to **light**, and that is deliberate: the brand specifies a white web
background. Pass `defaultPreference="dark"` or `"system"` only when explicitly
asked. A nested `ThemeProvider` overrides its parent, which is how you keep a
light panel inside a dark page.

## Style with CSS custom properties — there are no utility classes

This is **not** a utility-class system. Do not write `bg-clay`, `p-4`, or
`text-lg`; nothing resolves them. Two mechanisms only:

1. **Component props** carry the design language — `variant`, `tone`, `size`,
   `side`, `padding`, `gap`.
2. **`var(--mb-*)` tokens** for your own layout glue, in `style` or your CSS.

The `mb-*` classes you see in rendered output are internal. Never author new
ones; they have no styles behind them.

### Tokens

| Group | Names |
| --- | --- |
| Brand leads | `--mb-ink` `#2A2C24`, `--mb-clay` `#B57351`, `--mb-glaze` `#3F7CA6` |
| Side aliases | `--mb-mud` (clay), `--mb-brush` (glaze) |
| Support | `--mb-sage`, `--mb-moss`, `--mb-soft-sage`, `--mb-oat` |
| Accents, sparing | `--mb-teal`, `--mb-celadon`, `--mb-marigold`, `--mb-coral` |
| Surfaces | `--mb-surface`, `--mb-surface-2`, `--mb-surface-sunken`, `--mb-surface-ink`, `--mb-on-ink` |
| Text | `--mb-text`, `--mb-text-soft`, `--mb-text-faint` |
| Interactive | `--mb-primary` (ink), `--mb-accent` (clay), `--mb-accent-alt` (glaze), each `+ -hi`, `-soft`, and `--mb-on-*` |
| Lines | `--mb-line`, `--mb-line-strong` |
| Status | `--mb-success`, `--mb-warning`, `--mb-danger`, each `+ -ink`, `-bg` |
| Space | `--mb-space-1` … `--mb-space-8` |
| Corners | `--mb-radius-sm` 6px, `-md` 12px, `-lg` 18px, `-pill`, `-round` |
| Type | `--mb-font-display`, `--mb-font-body`, `--mb-font-label`; `--mb-text-xs` … `--mb-text-4xl` |
| Tracking | `--mb-track-label` (0.14em), `-tight`, `-normal`, `-wide` |
| Measure | `--mb-measure` 34rem, `--mb-measure-wide` 52rem |

## The studio has two sides — say which

Mud is the wheel and wet clay; Brush is glaze and colour. Name the side rather
than picking a colour: `<Eyebrow tone="mud">`, `<Button variant="brush">`,
`<ClassCard side="both">`. `Heading` and `Text` take `tone="mud" | "brush"` too.

## Rules that make output look right

- **Buttons and chips are pills.** Never square them off.
- **Calls to action end in an arrow**: `<Button arrow>Reserve</Button>`.
- **`Button variant="primary"`** (ink) is the default CTA; `mud` and `brush`
  belong to actions owned by one side of the studio.
- **Prices are display type** — use `<Price amount="$65" />`, not body text.
- **Labels, chips and buttons are uppercase Mulish**; `Eyebrow` is the label
  component. Body copy is Newsreader, headings are Playfair Display.
- **There is no monospace** in this brand. Never reach for it.
- **`Logo` takes an asset**: `<Logo src={url} lockup="primary" />`. It never
  typesets the wordmark, and no font reproduces the swash ampersand. Supply
  `reversedSrc` and it swaps to white automatically in a dark theme; on a clay,
  glaze, or ink panel inside a light page, set `reversed` explicitly.
- **Wrap text inputs in `Field`** — it supplies the label and wires
  `htmlFor`/`aria-describedby`/`aria-invalid`. `Checkbox`, `Radio` and `Switch`
  take their own `label`/`hint` instead.

## Where the truth is

Read these before styling: `_ds/<folder>/styles.css` and its `@import` closure
(`_ds_bundle.css` holds every component rule; `fonts/fonts.css` the three faces).
Each component has `<Name>.d.ts` for its exact props and `<Name>.prompt.md` for
usage. The real files beat any summary here.

## A build that reads correctly

```jsx
<ThemeProvider>
  <Container width="wide">
    <Stack gap={6}>
      <Eyebrow tone="mud">Now enrolling</Eyebrow>
      <Heading level={1}>Start with mud, or start with a brush.</Heading>
      <Text measure tone="soft">
        Pick a starting point — no experience needed.
      </Text>

      <div style={{
        display: 'grid',
        gap: 'var(--mb-space-4)',
        gridTemplateColumns: 'repeat(auto-fill, minmax(20rem, 1fr))',
      }}>
        <ClassCard
          side="mud" title="First Throws" price="$65"
          description="Your first two hours at the wheel."
          meta={['2 hrs', 'No experience']}
          action={<Button variant="mud" size="sm" arrow>Claim a wheel</Button>}
        />
      </div>
    </Stack>
  </Container>
</ThemeProvider>
```

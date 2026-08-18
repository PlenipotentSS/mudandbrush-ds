import { Stack, Text } from '@mudandbrush/design-system'

/** Newsreader at 17px / 1.55 — the studio's body voice. */
export const BodyCopy = () => (
  <Text measure>
    One side of the studio is wheels and wet clay. The other is brushes, glaze, and
    color. Pick a starting point — no experience needed. Clay, tools, and firing
    always included.
  </Text>
)

export const WithItalicAside = () => (
  <Text measure>
    The wheel looks intimidating. It isn't —{' '}
    <Text as="span" italic tone="mud">not with someone sitting right beside you.</Text>{' '}
    We center the clay together, step by step.
  </Text>
)

export const Sizes = () => (
  <Stack gap={3}>
    <Text size="lg">Large — a lead paragraph.</Text>
    <Text size="body">Body — the default, 17px.</Text>
    <Text size="base">Base — denser UI text.</Text>
    <Text size="sm">Small — captions and meta.</Text>
    <Text size="xs">Extra small — the finest print.</Text>
  </Stack>
)

export const Tones = () => (
  <Stack gap={2}>
    <Text tone="ink">Ink — primary copy</Text>
    <Text tone="soft">Soft — secondary copy, sage</Text>
    <Text tone="faint">Faint — placeholders and disabled</Text>
    <Text tone="mud">Mud — clay</Text>
    <Text tone="brush">Brush — glaze</Text>
  </Stack>
)

export const Fonts = () => (
  <Stack gap={3}>
    <Text font="body">Body — Newsreader, for prose.</Text>
    <Text font="display" size="lg">Display — Playfair, for prices and pull quotes.</Text>
    <Text font="label" size="sm" tone="soft">LABEL — MULISH, FOR META AND SPECS</Text>
  </Stack>
)

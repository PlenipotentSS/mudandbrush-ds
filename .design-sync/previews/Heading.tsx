import { Heading, Stack } from '@mudandbrush/design-system'

/** Playfair Display, the studio's display voice. */
export const Display = () => (
  <Stack gap={4}>
    <Heading level={1}>Start with mud, or start with a brush.</Heading>
    <Heading level={2}>Pick a starting point.</Heading>
    <Heading level={3}>Studio hours</Heading>
    <Heading level={4}>Throwing &amp; trimming</Heading>
  </Stack>
)

/** Display caps — the logo echo, uppercase at the brand's +0.14em tracking. */
export const DisplayCaps = () => (
  <Stack gap={4}>
    <Heading level={2} caps>The mud side</Heading>
    <Heading level={2} caps tone="brush">The brush side</Heading>
  </Stack>
)

export const Italic = () => (
  <Stack gap={3}>
    <Heading level={2} size="xl">Start with mud.</Heading>
    <Heading level={2} size="xl" italic tone="mud">Add the color.</Heading>
  </Stack>
)

export const Tones = () => (
  <Stack gap={3}>
    <Heading level={3} tone="ink">Ink — the default</Heading>
    <Heading level={3} tone="mud">Mud — clay</Heading>
    <Heading level={3} tone="brush">Brush — glaze</Heading>
    <Heading level={3} tone="soft">Soft — sage</Heading>
  </Stack>
)

export const Sizes = () => (
  <Stack gap={3}>
    <Heading size="2xl">Never touched clay?</Heading>
    <Heading size="xl">Never touched clay?</Heading>
    <Heading size="lg">Never touched clay?</Heading>
    <Heading size="md">Never touched clay?</Heading>
    <Heading size="sm">Never touched clay?</Heading>
  </Stack>
)

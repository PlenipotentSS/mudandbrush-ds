import { Eyebrow, Heading, Stack } from '@mudandbrush/design-system'

/** Marks which side of the studio something belongs to. */
export const StudioSides = () => (
  <Stack gap={3}>
    <Eyebrow tone="mud">Mud</Eyebrow>
    <Eyebrow tone="brush">Brush</Eyebrow>
    <Eyebrow tone="sage">Now enrolling</Eyebrow>
    <Eyebrow tone="ink">Foundations</Eyebrow>
  </Stack>
)

export const AboveAHeading = () => (
  <Stack gap={2}>
    <Eyebrow tone="mud">For first-timers</Eyebrow>
    <Heading level={2}>Never touched clay? Perfect.</Heading>
  </Stack>
)

export const Sizes = () => (
  <Stack gap={3}>
    <Eyebrow size="md">Medium — the default</Eyebrow>
    <Eyebrow size="sm">Small — inside cards</Eyebrow>
  </Stack>
)

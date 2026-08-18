import { Chip, Stack } from '@mudandbrush/design-system'

/** The spec pills that sit beneath a class title. */
export const ClassSpecs = () => (
  <Stack direction="row" gap={2} wrap>
    <Chip>2 hrs</Chip>
    <Chip>No experience</Chip>
    <Chip>Drop-in</Chip>
    <Chip>For two</Chip>
  </Stack>
)

export const Tones = () => (
  <Stack direction="row" gap={2} wrap>
    <Chip tone="ink">Ink</Chip>
    <Chip tone="sage">Sage</Chip>
    <Chip tone="mud">Mud</Chip>
    <Chip tone="brush">Brush</Chip>
  </Stack>
)

export const Soft = () => (
  <Stack direction="row" gap={2} wrap>
    <Chip variant="soft" tone="ink">Ink</Chip>
    <Chip variant="soft" tone="sage">Sage</Chip>
    <Chip variant="soft" tone="mud">Mud</Chip>
    <Chip variant="soft" tone="brush">Brush</Chip>
  </Stack>
)

export const Sizes = () => (
  <Stack direction="row" gap={2} align="center" wrap>
    <Chip size="sm">2 hrs</Chip>
    <Chip size="md">2 hrs</Chip>
  </Stack>
)

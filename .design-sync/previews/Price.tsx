import { Price, Stack } from '@mudandbrush/design-system'

/** Prices are display type in this brand, never UI text. */
export const Amounts = () => (
  <Stack direction="row" gap={6} align="baseline" wrap>
    <Price amount="$65" />
    <Price amount="$130" />
    <Price amount="$240" />
  </Stack>
)

export const FromAndWas = () => (
  <Stack direction="row" gap={6} align="baseline" wrap>
    <Price amount="$28" from />
    <Price amount="$45" was="$65" />
  </Stack>
)

export const Sizes = () => (
  <Stack direction="row" gap={6} align="baseline" wrap>
    <Price amount="$65" size="sm" />
    <Price amount="$65" size="md" />
    <Price amount="$65" size="lg" />
  </Stack>
)

export const Tones = () => (
  <Stack direction="row" gap={6} align="baseline" wrap>
    <Price amount="$65" tone="ink" />
    <Price amount="$65" tone="mud" />
    <Price amount="$65" tone="brush" />
  </Stack>
)

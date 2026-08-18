import { Roundel, Stack } from '@mudandbrush/design-system'

/** The circular sticker from the brand's label sheet. */
export const Variants = () => (
  <Stack direction="row" gap={4} align="center" wrap>
    <Roundel variant="outline">&amp;</Roundel>
    <Roundel variant="mud">&amp;</Roundel>
    <Roundel variant="brush">&amp;</Roundel>
    <Roundel variant="ink">&amp;</Roundel>
  </Stack>
)

export const Monogram = () => (
  <Stack direction="row" gap={4} align="center" wrap>
    <Roundel variant="mud" size="lg" label="Mud and Brush Pottery Studio">M&amp;B</Roundel>
    <Roundel variant="ink" size="lg" label="Mud and Brush Pottery Studio">M&amp;B</Roundel>
  </Stack>
)

export const Sizes = () => (
  <Stack direction="row" gap={4} align="center" wrap>
    <Roundel variant="mud" size="sm">&amp;</Roundel>
    <Roundel variant="mud" size="md">&amp;</Roundel>
    <Roundel variant="mud" size="lg">&amp;</Roundel>
  </Stack>
)

import { Card, Container, Eyebrow, Stack, Text } from '@mudandbrush/design-system'

/** The reading column — 34rem. */
export const Measure = () => (
  <Container width="measure" padded={false}>
    <Card variant="oat">
      <Stack gap={2}>
        <Eyebrow size="sm">width=measure</Eyebrow>
        <Text size="base">
          One side of the studio is wheels and wet clay. The other is brushes, glaze,
          and color. Pick a starting point — no experience needed.
        </Text>
      </Stack>
    </Card>
  </Container>
)

/** The layout column — 52rem. */
export const Wide = () => (
  <Container width="wide" padded={false}>
    <Card variant="oat">
      <Stack gap={2}>
        <Eyebrow size="sm">width=wide</Eyebrow>
        <Text size="base">Wider, for page layouts rather than prose.</Text>
      </Stack>
    </Card>
  </Container>
)

export const Full = () => (
  <Container width="full" padded={false}>
    <Card variant="oat">
      <Stack gap={2}>
        <Eyebrow size="sm">width=full</Eyebrow>
        <Text size="base">Unconstrained — the parent decides.</Text>
      </Stack>
    </Card>
  </Container>
)

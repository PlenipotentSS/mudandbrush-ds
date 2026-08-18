import { Card, Eyebrow, Heading, Stack, Text } from '@mudandbrush/design-system'

export const Variants = () => (
  <Stack gap={4}>
    <Card variant="plain">
      <Stack gap={2}>
        <Eyebrow size="sm">Plain</Eyebrow>
        <Text size="base" tone="soft">White with a hairline — the brand's default panel.</Text>
      </Stack>
    </Card>
    <Card variant="oat">
      <Stack gap={2}>
        <Eyebrow size="sm">Oat</Eyebrow>
        <Text size="base" tone="soft">The warm paper surface.</Text>
      </Stack>
    </Card>
    <Card variant="raised">
      <Stack gap={2}>
        <Eyebrow size="sm">Raised</Eyebrow>
        <Text size="base" tone="soft">For genuinely floating UI.</Text>
      </Stack>
    </Card>
    <Card variant="ink">
      <Stack gap={2}>
        <Eyebrow size="sm" tone="on-ink">Ink</Eyebrow>
        <Text size="base" tone="on-ink">The dark bar, for footers and vouchers.</Text>
      </Stack>
    </Card>
  </Stack>
)

/** The ink footer from the guide's marketing folder. */
export const InkFooter = () => (
  <Card variant="ink" padding={6}>
    <Stack direction="row" gap={7} wrap justify="between">
      <Stack gap={2}>
        <Eyebrow tone="on-ink" size="sm">Find us</Eyebrow>
        <Text size="base" tone="on-ink">123 Kiln Street</Text>
        <Text size="base" tone="on-ink">Your City, ST 00000</Text>
      </Stack>
      <Stack gap={2}>
        <Eyebrow tone="on-ink" size="sm">Hours</Eyebrow>
        <Text size="base" tone="on-ink">Tue–Sun · 10–8</Text>
        <Text size="base" tone="on-ink">Closed Monday</Text>
      </Stack>
      <Stack gap={2}>
        <Eyebrow tone="on-ink" size="sm">Book</Eyebrow>
        <Text size="base" tone="on-ink">mudandbrush.com</Text>
      </Stack>
    </Stack>
  </Card>
)

export const Padding = () => (
  <Stack gap={3}>
    <Card padding={2}><Text size="sm">padding 2</Text></Card>
    <Card padding={5}><Text size="sm">padding 5 — the default</Text></Card>
    <Card padding={7}><Text size="sm">padding 7</Text></Card>
  </Stack>
)

export const Interactive = () => (
  <Card variant="plain" interactive>
    <Stack gap={2}>
      <Heading level={4}>A card that is itself a link</Heading>
      <Text size="base" tone="soft">Hover lifts the border and adds the studio shadow.</Text>
    </Stack>
  </Card>
)

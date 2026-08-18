import {
  Button, Card, Eyebrow, Heading, Stack, Text, ThemeProvider,
} from '@mudandbrush/design-system'

const Sample = ({ label }: { label: string }) => (
  <Card variant="plain" padding={5}>
    <Stack gap={3}>
      <Eyebrow size="sm">{label}</Eyebrow>
      <Heading level={3}>Start with mud.</Heading>
      <Text size="base" tone="soft">
        Every token lives on the provider's root element.
      </Text>
      <Stack direction="row" gap={2} wrap>
        <Button size="sm" arrow>Reserve</Button>
        <Button size="sm" variant="outline">See all classes</Button>
      </Stack>
    </Stack>
  </Card>
)

/** The default: light, because the guide specifies a white web ground. */
export const Light = () => (
  <ThemeProvider defaultPreference="light">
    <Sample label="data-mb-theme=light" />
  </ThemeProvider>
)

/** Dark is an extension, derived from ink and moss. Opt in explicitly. */
export const Dark = () => (
  <ThemeProvider defaultPreference="dark">
    <Sample label="data-mb-theme=dark" />
  </ThemeProvider>
)

/** A nested provider overrides its parent — a light island inside a dark page. */
export const NestedIsland = () => (
  <ThemeProvider defaultPreference="dark">
    <Stack gap={4}>
      <Sample label="outer — dark" />
      <ThemeProvider defaultPreference="light">
        <Sample label="nested — light island" />
      </ThemeProvider>
    </Stack>
  </ThemeProvider>
)

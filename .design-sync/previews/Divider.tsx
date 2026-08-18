import { Divider, Stack, Text } from '@mudandbrush/design-system'

export const Rule = () => (
  <Stack gap={4}>
    <Text size="base" tone="soft">Above the rule</Text>
    <Divider />
    <Text size="base" tone="soft">Below the rule</Text>
  </Stack>
)

export const Ornament = () => (
  <Stack gap={4}>
    <Text size="base" tone="soft">A clay-tinted rule, for a lighter break</Text>
    <Divider variant="ornament" />
  </Stack>
)

/** The flanked label, as used either side of "Now enrolling". */
export const Labelled = () => (
  <Stack gap={5}>
    <Divider label="Now enrolling" />
    <Divider label="Coming soon" variant="ornament" />
  </Stack>
)

export const Vertical = () => (
  <Stack direction="row" gap={4} align="center">
    <Text size="base" tone="soft">Mud</Text>
    <Divider orientation="vertical" />
    <Text size="base" tone="soft">Brush</Text>
  </Stack>
)

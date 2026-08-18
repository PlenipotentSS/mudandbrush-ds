import { Card, Stack, Text } from '@mudandbrush/design-system'

const Box = ({ children }: { children?: React.ReactNode }) => (
  <Card variant="oat" padding={3} radius="sm"><Text size="sm">{children}</Text></Card>
)

export const Column = () => (
  <Stack gap={3}>
    <Box>First</Box>
    <Box>Second</Box>
    <Box>Third</Box>
  </Stack>
)

export const Row = () => (
  <Stack direction="row" gap={3}>
    <Box>First</Box>
    <Box>Second</Box>
    <Box>Third</Box>
  </Stack>
)

/** The gap scale, 1 through 8. */
export const GapScale = () => (
  <Stack gap={5}>
    {([1, 3, 5, 7] as const).map((g) => (
      <Stack key={g} gap={2}>
        <Text size="sm" tone="faint" font="label">GAP {g}</Text>
        <Stack direction="row" gap={g}>
          <Box>A</Box><Box>B</Box><Box>C</Box>
        </Stack>
      </Stack>
    ))}
  </Stack>
)

export const Justify = () => (
  <Stack gap={3}>
    <Stack direction="row" gap={2} justify="between"><Box>Left</Box><Box>Right</Box></Stack>
    <Stack direction="row" gap={2} justify="center"><Box>Centred</Box></Stack>
    <Stack direction="row" gap={2} justify="end"><Box>End</Box></Stack>
  </Stack>
)

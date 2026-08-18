import { Badge, Stack } from '@mudandbrush/design-system'

const TONES = ['mud', 'brush', 'ink', 'sage', 'success', 'warning', 'danger'] as const
const LABEL: Record<(typeof TONES)[number], string> = {
  mud: 'Mud', brush: 'Brush', ink: 'Ink', sage: 'Sage',
  success: 'Fired', warning: 'Drying', danger: 'Cracked',
}

const Row = ({ variant }: { variant: 'soft' | 'solid' | 'outline' }) => (
  <Stack direction="row" gap={2} wrap>
    {TONES.map((t) => (
      <Badge key={t} tone={t} variant={variant}>{LABEL[t]}</Badge>
    ))}
  </Stack>
)

export const Soft = () => <Row variant="soft" />
export const Solid = () => <Row variant="solid" />
export const Outline = () => <Row variant="outline" />

export const Sizes = () => (
  <Stack direction="row" gap={2} align="center" wrap>
    <Badge size="sm">Small</Badge>
    <Badge size="md">Medium</Badge>
  </Stack>
)

import { Button, Stack } from '@mudandbrush/design-system'

/** The guide's own three calls to action. Every CTA ends in an arrow. */
export const CallsToAction = () => (
  <Stack direction="row" gap={3} wrap align="center">
    <Button arrow>Reserve</Button>
    <Button variant="mud" arrow>Claim a wheel</Button>
    <Button variant="brush" arrow>Book the glaze bench</Button>
  </Stack>
)

export const Variants = () => (
  <Stack direction="row" gap={3} wrap align="center">
    <Button variant="primary">Primary</Button>
    <Button variant="mud">Mud</Button>
    <Button variant="brush">Brush</Button>
    <Button variant="outline">See all classes</Button>
    <Button variant="ghost">Maybe later</Button>
    <Button variant="danger">Cancel booking</Button>
  </Stack>
)

export const Sizes = () => (
  <Stack direction="row" gap={3} wrap align="center">
    <Button size="sm">Small</Button>
    <Button size="md">Medium</Button>
    <Button size="lg" arrow>Large</Button>
  </Stack>
)

export const States = () => (
  <Stack gap={3}>
    <Stack direction="row" gap={3} wrap align="center">
      <Button loading>Saving</Button>
      <Button disabled>Disabled</Button>
      <Button variant="outline" disabled>Disabled outline</Button>
    </Stack>
    <Button fullWidth variant="mud" arrow>Full width</Button>
  </Stack>
)

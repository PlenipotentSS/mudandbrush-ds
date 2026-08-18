import { Stack, Textarea } from '@mudandbrush/design-system'

export const Default = () => <Textarea placeholder="Tell us what you'd like to make…" />

export const Filled = () => (
  <Textarea defaultValue="I'd like to make a set of four mugs for my sister's wedding — nothing fancy, just something we made ourselves." />
)

export const States = () => (
  <Stack gap={3}>
    <Textarea placeholder="Resting" rows={3} />
    <Textarea invalid defaultValue="Too short" rows={3} />
    <Textarea disabled defaultValue="Disabled" rows={3} />
  </Stack>
)

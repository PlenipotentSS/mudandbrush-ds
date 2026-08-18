import { Stack, Switch } from '@mudandbrush/design-system'

export const WithLabelAndHint = () => (
  <Switch
    label="Kiln notifications"
    hint="Tells you when a firing finishes."
    defaultChecked
  />
)

export const States = () => (
  <Stack gap={3}>
    <Switch label="On" defaultChecked />
    <Switch label="Off" />
    <Switch label="Disabled" disabled />
    <Switch label="Disabled and on" disabled defaultChecked />
  </Stack>
)

export const Sizes = () => (
  <Stack gap={3}>
    <Switch size="md" label="Medium — the default" defaultChecked />
    <Switch size="sm" label="Small" defaultChecked />
  </Stack>
)

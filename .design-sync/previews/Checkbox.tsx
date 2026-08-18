import { Checkbox, Stack } from '@mudandbrush/design-system'

export const WithLabelAndHint = () => (
  <Checkbox
    label="Send me the studio newsletter"
    hint="Once a month, never more."
    defaultChecked
  />
)

export const States = () => (
  <Stack gap={3}>
    <Checkbox label="Checked" defaultChecked />
    <Checkbox label="Unchecked" />
    <Checkbox label="Indeterminate" indeterminate />
    <Checkbox label="Disabled" disabled />
    <Checkbox label="Disabled and checked" disabled defaultChecked />
  </Stack>
)

export const AGroup = () => (
  <Stack gap={3}>
    <Checkbox label="Wheel throwing" defaultChecked />
    <Checkbox label="Hand building" />
    <Checkbox label="Glazing" defaultChecked />
  </Stack>
)

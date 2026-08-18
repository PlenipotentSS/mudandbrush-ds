import { Field, Radio, Stack } from '@mudandbrush/design-system'

export const AGroup = () => (
  <Stack gap={3}>
    <Radio name="discipline" value="wheel" label="Wheel throwing" defaultChecked />
    <Radio name="discipline" value="hand" label="Hand building" />
    <Radio name="discipline" value="glaze" label="Glazing" />
  </Stack>
)

export const WithHints = () => (
  <Stack gap={3}>
    <Radio name="side" value="mud" label="Start with mud" hint="Wheels and wet clay." defaultChecked />
    <Radio name="side" value="brush" label="Start with a brush" hint="Brushes, glaze, and color." />
  </Stack>
)

/** A Field supplies the group label. */
export const LabelledGroup = () => (
  <Field label="Pick a starting point" hint="No experience needed either way.">
    <Stack gap={3}>
      <Radio name="start" value="throws" label="First Throws" defaultChecked />
      <Radio name="start" value="glaze" label="Glaze Lab" />
    </Stack>
  </Field>
)

export const States = () => (
  <Stack gap={3}>
    <Radio name="s" label="Selected" defaultChecked />
    <Radio name="s" label="Unselected" />
    <Radio name="t" label="Disabled" disabled />
  </Stack>
)

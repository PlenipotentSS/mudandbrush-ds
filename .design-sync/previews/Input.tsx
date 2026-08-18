import { Field, Input, Stack } from '@mudandbrush/design-system'

export const Default = () => <Input placeholder="Ana Ruiz" />

export const Filled = () => <Input defaultValue="ana@mudandbrush.com" />

export const Sizes = () => (
  <Stack gap={3}>
    <Input size="sm" placeholder="Small" />
    <Input size="md" placeholder="Medium — the default" />
    <Input size="lg" placeholder="Large" />
  </Stack>
)

export const States = () => (
  <Stack gap={3}>
    <Input placeholder="Resting" />
    <Input invalid defaultValue="Not a valid entry" />
    <Input disabled defaultValue="Disabled" />
  </Stack>
)

export const Types = () => (
  <Stack gap={5}>
    <Field label="Email"><Input type="email" autoComplete="email" placeholder="ana@mudandbrush.com" /></Field>
    <Field label="Phone" hint="So we can text you if a class moves.">
      <Input type="tel" inputMode="tel" autoComplete="tel" placeholder="(555) 014-2278" />
    </Field>
  </Stack>
)

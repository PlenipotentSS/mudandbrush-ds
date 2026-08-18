import { Field, PasswordInput, Stack } from '@mudandbrush/design-system'

/** Masked by default, with a worded reveal — the brand ships no icon set. */
export const Default = () => <PasswordInput defaultValue="wheelthrown" />

export const InAField = () => (
  <Field label="Password" hint="At least 8 characters.">
    <PasswordInput autoComplete="new-password" defaultValue="wheelthrown" />
  </Field>
)

export const Confirmation = () => (
  <Field label="Confirm password" error="These don't match.">
    <PasswordInput autoComplete="new-password" revealable={false} defaultValue="wheelthrow" />
  </Field>
)

export const Sizes = () => (
  <Stack gap={3}>
    <PasswordInput size="sm" defaultValue="wheelthrown" />
    <PasswordInput size="md" defaultValue="wheelthrown" />
    <PasswordInput size="lg" defaultValue="wheelthrown" />
  </Stack>
)

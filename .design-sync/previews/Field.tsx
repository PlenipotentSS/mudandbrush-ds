import { Field, Input, Select, Stack, Textarea } from '@mudandbrush/design-system'

/** Field wires the label, description and invalid state to whatever control it wraps. */
export const WithHint = () => (
  <Field label="Your name" hint="However you'd like to be known." required>
    <Input placeholder="Ana Ruiz" />
  </Field>
)

export const WithError = () => (
  <Field label="Email" error="That doesn't look like an email address.">
    <Input type="email" defaultValue="ana@" />
  </Field>
)

export const Disabled = () => (
  <Field label="Studio credit" hint="Not available yet." disabled>
    <Input defaultValue="Locked" />
  </Field>
)

export const AroundEveryControl = () => (
  <Stack gap={5}>
    <Field label="Which class?" hint="Pick a starting point.">
      <Select placeholder="Choose a class" defaultValue="">
        <option value="throws">First Throws</option>
        <option value="glaze">Glaze Lab</option>
      </Select>
    </Field>
    <Field label="Anything else?" hint="Optional.">
      <Textarea placeholder="Tell us what you'd like to make…" />
    </Field>
  </Stack>
)

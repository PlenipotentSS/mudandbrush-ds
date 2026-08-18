import { Alert, Stack } from '@mudandbrush/design-system'

export const Tones = () => (
  <Stack gap={3}>
    <Alert title="Studio closed Monday">
      We're re-lining the kiln. Back Tuesday as usual.
    </Alert>
    <Alert tone="success" title="Your pieces are ready">
      Collect them any time this week.
    </Alert>
    <Alert tone="warning" title="Still drying">
      Another two days before these can be fired.
    </Alert>
    <Alert tone="danger" title="Firing failed">
      The kiln didn't reach temperature. We'll be in touch.
    </Alert>
  </Stack>
)

export const WithoutTitle = () => (
  <Alert>A quiet note with no title — the spine still carries the tone.</Alert>
)

export const Dismissible = () => (
  <Alert tone="success" title="Booking confirmed" onDismiss={() => {}}>
    First Throws, Friday at 3pm. We'll email the details.
  </Alert>
)

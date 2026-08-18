import { Select, Stack } from '@mudandbrush/design-system'

const CLASSES = [
  ['throws', 'First Throws'],
  ['coil', 'Handbuilding: Coil & Pinch'],
  ['glaze', 'Glaze Lab'],
  ['paint', 'Paint-a-Pot — walk-in'],
]

export const WithPlaceholder = () => (
  <Select placeholder="Choose a class" defaultValue="">
    {CLASSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
  </Select>
)

export const Chosen = () => (
  <Select defaultValue="glaze">
    {CLASSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
  </Select>
)

export const Sizes = () => (
  <Stack gap={3}>
    {(['sm', 'md', 'lg'] as const).map((s) => (
      <Select key={s} size={s} defaultValue="throws">
        {CLASSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </Select>
    ))}
  </Stack>
)

export const States = () => (
  <Stack gap={3}>
    <Select invalid defaultValue="throws"><option value="throws">First Throws</option></Select>
    <Select disabled defaultValue="throws"><option value="throws">First Throws</option></Select>
  </Stack>
)

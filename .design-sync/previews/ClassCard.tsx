import { Button, ClassCard, Stack } from '@mudandbrush/design-system'

/** The class listing exactly as the brand guide's marketing folder sets it. */
export const MudSide = () => (
  <ClassCard
    side="mud"
    title="First Throws"
    price="$65"
    description="Your first two hours at the wheel — center, open, and pull a bowl to keep."
    meta={['2 hrs', 'No experience']}
  />
)

export const BrushSide = () => (
  <ClassCard
    side="brush"
    title="Paint-a-Pot — walk-in"
    price="$28"
    priceFrom
    description="Pick a ready-made piece and glaze it your way. Drop in anytime."
    meta={['~1 hr', 'Drop-in']}
  />
)

export const BothSides = () => (
  <ClassCard
    side="both"
    title="The Full Journey"
    price="$240"
    description="Four weeks: throw your own pieces, then glaze them. Leave with a set."
    meta={['4 weeks', 'Course']}
  />
)

export const WithAction = () => (
  <ClassCard
    side="mud"
    title="Date Night at the Wheel"
    price="$130"
    description="Two wheels, two glasses, one messy evening for two."
    meta={['2 hrs', 'For two']}
    action={<Button variant="mud" size="sm" arrow>Claim a wheel</Button>}
  />
)

export const Listing = () => (
  <Stack gap={4}>
    <ClassCard
      side="mud"
      title="Handbuilding: Coil & Pinch"
      price="$55"
      description="Build a mug or little planter by hand. No wheel, no pressure."
      meta={['2 hrs', 'No experience']}
    />
    <ClassCard
      side="brush"
      title="Glaze Lab"
      price="$45"
      description="Learn to brush, layer, and dip glazes on a bisque piece."
      meta={['2 hrs', 'No experience']}
    />
  </Stack>
)

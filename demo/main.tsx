import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Chip,
  ClassCard,
  Container,
  Divider,
  Eyebrow,
  Field,
  Heading,
  Input,
  Logo,
  PasswordInput,
  Price,
  Radio,
  Roundel,
  Select,
  Stack,
  Switch,
  Text,
  Textarea,
  ThemeProvider,
  useTheme,
  type ThemePreference,
} from '../src/index'

// Imported explicitly: the bare CSS import inside src/index.ts is
// side-effect-free to bundlers and gets dropped. See src/styles/all.css.
import '../src/styles/all.css'
import './demo.css'
import logoPrimary from '../assets/logo-primary.svg'
import logoHorizontal from '../assets/logo-horizontal.svg'
import logoWordmarkTagline from '../assets/logo-wordmark-tagline.svg'
import logoWordmark from '../assets/logo-wordmark.svg'
import logoMonogram from '../assets/logo-monogram.svg'
import logoAmpersand from '../assets/logo-ampersand.svg'
import logoPrimaryReversed from '../assets/logo-primary-reversed.svg'
import logoHorizontalReversed from '../assets/logo-horizontal-reversed.svg'
import motifVessels from '../assets/motif-vessels.png'

function ThemeBar() {
  const { preference, theme, setPreference } = useTheme()
  const options: ThemePreference[] = ['light', 'dark', 'system']
  return (
    <Stack direction="row" gap={3} align="center" justify="between" wrap>
      <Eyebrow size="sm">
        Rendering {theme} · preference {preference}
      </Eyebrow>
      <Stack direction="row" gap={2}>
        {options.map((option) => (
          <Button
            key={option}
            size="sm"
            variant={preference === option ? 'primary' : 'outline'}
            onClick={() => setPreference(option)}
          >
            {option}
          </Button>
        ))}
      </Stack>
    </Stack>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Eyebrow>{title}</Eyebrow>
        <Divider />
      </Stack>
      {children}
    </Stack>
  )
}

/** The class list from the guide's marketing folder. */
const CLASSES = [
  {
    title: 'First Throws',
    side: 'mud' as const,
    price: '$65',
    description: 'Your first two hours at the wheel — center, open, and pull a bowl to keep.',
    meta: ['2 hrs', 'No experience'],
  },
  {
    title: 'Handbuilding: Coil & Pinch',
    side: 'mud' as const,
    price: '$55',
    description: 'Build a mug or little planter by hand. No wheel, no pressure.',
    meta: ['2 hrs', 'No experience'],
  },
  {
    title: 'Glaze Lab',
    side: 'brush' as const,
    price: '$45',
    description: 'Learn to brush, layer, and dip glazes on a bisque piece.',
    meta: ['2 hrs', 'No experience'],
  },
  {
    title: 'Paint-a-Pot — walk-in',
    side: 'brush' as const,
    price: '$28',
    priceFrom: true,
    description: 'Pick a ready-made piece and glaze it your way. Drop in anytime.',
    meta: ['~1 hr', 'Drop-in'],
  },
  {
    title: 'The Full Journey',
    side: 'both' as const,
    price: '$240',
    description: 'Four weeks: throw your own pieces, then glaze them. Leave with a set.',
    meta: ['4 weeks', 'Course'],
  },
  {
    title: 'Date Night at the Wheel',
    side: 'mud' as const,
    price: '$130',
    description: 'Two wheels, two glasses, one messy evening for two.',
    meta: ['2 hrs', 'For two'],
  },
]

function Showcase() {
  const [checked, setChecked] = useState(true)
  const [on, setOn] = useState(true)
  const [picked, setPicked] = useState('wheel')
  const [dismissed, setDismissed] = useState(false)

  return (
    <Container width="wide">
      <Stack gap={8}>
        {/* ── Header: the inline lockup, where vertical room is tight ── */}
        <Stack
          direction="row"
          gap={4}
          align="center"
          justify="between"
          wrap
          as="header"
          className="demo-header"
        >
          {/* The inline lockup needs horizontal room it does not have on a
              phone, so below the breakpoint the ampersand stands in. Both are
              rendered and one is hidden in CSS — no JS, no swap on resize, and
              nothing shifts while a media query resolves. */}
          <span className="demo-mark">
            <Logo
              className="demo-mark__wide"
              src={logoHorizontal}
              reversedSrc={logoHorizontalReversed}
              lockup="horizontal"
              width={200}
            />
            <Logo
              className="demo-mark__compact"
              src={logoAmpersand}
              lockup="ampersand"
              width={40}
              alt="Mud &amp; Brush Pottery Studio"
            />
          </span>
          <Stack direction="row" gap={4} align="center" wrap>
            <Text as="span" size="base" font="label" tone="soft">Classes</Text>
            <Text as="span" size="base" font="label" tone="soft">The studio</Text>
            <Text as="span" size="base" font="label" tone="soft">Visit</Text>
            <Button size="sm" arrow>Reserve</Button>
          </Stack>
        </Stack>

        {/* ── Masthead: the stacked lockup, the everyday default ── */}
        <Stack gap={5} align="center">
          <Logo src={logoPrimary} reversedSrc={logoPrimaryReversed} lockup="primary" width={300} />
          <Eyebrow tone="mud">Now enrolling</Eyebrow>
          <Heading level={1} size="2xl" align="center">
            Start with mud, or start with a brush.
          </Heading>
          <Text measure align="center" tone="soft">
            One side of the studio is wheels and wet clay. The other is brushes, glaze,
            and color. Pick a starting point — no experience needed.
          </Text>
          <Stack direction="row" gap={3} wrap justify="center">
            <Button arrow>Reserve</Button>
            <Button variant="outline">See all classes</Button>
          </Stack>
        </Stack>

        <Card variant="oat">
          <ThemeBar />
        </Card>

        <Section title="Classes">
          <div className="demo-grid">
            {CLASSES.map((c) => (
              <ClassCard key={c.title} {...c} />
            ))}
          </div>
        </Section>

        <Section title="Logo lockups">
          <Stack gap={4}>
            {/* Pinned light in both themes. These are the positive lockups, so a
                dark ground would swallow the ink strokes — and because a nested
                ThemeProvider sets the React theme too, Logo's auto-swap correctly
                resolves to the positive files here rather than the white ones. */}
            <ThemeProvider defaultPreference="light" className="demo-island">
            <Card variant="plain">
              <Stack gap={6}>
                {/* The two leads, given the room they deserve. */}
                <div className="demo-lockups demo-lockups--lead">
                  <Stack gap={2} align="center">
                    <Logo src={logoPrimary} reversedSrc={logoPrimaryReversed} lockup="primary" width={210} />
                    <Eyebrow size="sm" tone="sage">Primary · stacked</Eyebrow>
                    <Text size="sm" tone="faint" align="center">The everyday default</Text>
                  </Stack>
                  <Stack gap={2} align="center">
                    <Logo src={logoHorizontal} reversedSrc={logoHorizontalReversed} lockup="horizontal" width={280} />
                    <Eyebrow size="sm" tone="sage">Horizontal · inline</Eyebrow>
                    <Text size="sm" tone="faint" align="center">Headers, nav, signage</Text>
                  </Stack>
                </div>
                <Divider />
                <div className="demo-lockups">
                  <Stack gap={2} align="center">
                    <Logo src={logoWordmarkTagline} lockup="wordmark-tagline" width={230} />
                    <Eyebrow size="sm" tone="sage">Wordmark + tagline</Eyebrow>
                  </Stack>
                  <Stack gap={2} align="center">
                    <Logo src={logoWordmark} lockup="wordmark" width={230} />
                    <Eyebrow size="sm" tone="sage">Wordmark</Eyebrow>
                  </Stack>
                  <Stack gap={2} align="center">
                    <Logo src={logoMonogram} lockup="monogram" width={140} />
                    <Eyebrow size="sm" tone="sage">Monogram</Eyebrow>
                  </Stack>
                  <Stack gap={2} align="center">
                    <Logo src={logoAmpersand} lockup="ampersand" width={60} />
                    <Eyebrow size="sm" tone="sage">Ampersand</Eyebrow>
                  </Stack>
                  <Stack gap={2} align="center">
                    <Logo src={motifVessels} lockup="primary" width={170} alt="" />
                    <Eyebrow size="sm" tone="sage">Vessel motifs</Eyebrow>
                  </Stack>
                </div>
              </Stack>
            </Card>
            </ThemeProvider>

            {/* The oat ground the lockups are cleared for — also pinned light, so
                it stays oat rather than going to the dark sunken surface. */}
            <ThemeProvider defaultPreference="light" className="demo-island">
              <Card variant="oat" padding={6}>
                <Stack direction="row" gap={6} align="center" wrap justify="center">
                  <Logo src={logoHorizontal} lockup="horizontal" width={260} />
                  <Logo src={logoAmpersand} lockup="ampersand" width={52} />
                </Stack>
              </Card>
            </ThemeProvider>

            {/* Reversed: the white files, on the three dark grounds. */}
            <div className="demo-grounds">
              <div className="demo-ground demo-ground--clay">
                <Logo src={logoPrimaryReversed} lockup="primary" reversed width={190} />
                <Eyebrow size="sm" tone="on-ink">On clay · stacked</Eyebrow>
              </div>
              <div className="demo-ground demo-ground--glaze">
                <Logo src={logoHorizontalReversed} lockup="horizontal" reversed width={240} />
                <Eyebrow size="sm" tone="on-ink">On glaze · inline</Eyebrow>
              </div>
              <div className="demo-ground demo-ground--ink">
                <Logo src={logoPrimaryReversed} lockup="primary" reversed width={190} />
                <Eyebrow size="sm" tone="on-ink">On ink · stacked</Eyebrow>
              </div>
            </div>

            <Alert tone="success" title="Full lockup set">
              Positive and reversed, all supplied as vector. The two panels above are
              pinned light in both themes so the positive marks always read. The header
              and masthead at the top of the page pass <code>reversedSrc</code> and do
              swap to white on their own — switch the theme to see it. The clay, glaze,
              and ink panels force <code>reversed</code>, since the page around them is
              light and nothing would swap. Only the vessel motifs remain a PNG.
            </Alert>
          </Stack>
        </Section>

        <Section title="Type">
          <Stack gap={4}>
            <Heading level={2} size="md" caps>
              The mud side
            </Heading>
            <Heading level={2} size="xl">
              Start with mud.
            </Heading>
            <Heading level={2} size="xl" italic tone="mud">
              Add the color.
            </Heading>
            <Text measure>
              The wheel looks intimidating. It isn't —{' '}
              <Text as="span" italic tone="mud">
                not with someone sitting right beside you.
              </Text>{' '}
              We center the clay together, step by step.
            </Text>
            <Stack direction="row" gap={2} wrap>
              <Chip>2 hrs · $65</Chip>
              <Chip>No experience</Chip>
              <Chip>Drop-in</Chip>
            </Stack>
            <Stack direction="row" gap={5} wrap align="baseline">
              <Price amount="$65" />
              <Price amount="$28" from />
              <Price amount="$45" was="$65" tone="mud" />
              <Price amount="$240" size="lg" />
            </Stack>
          </Stack>
        </Section>

        <Section title="Buttons">
          <Stack gap={4}>
            <Stack direction="row" gap={3} wrap align="center">
              <Button arrow>Reserve</Button>
              <Button variant="mud" arrow>
                Claim a wheel
              </Button>
              <Button variant="brush" arrow>
                Book the glaze bench
              </Button>
              <Button variant="outline">See all classes</Button>
            </Stack>
            <Stack direction="row" gap={3} wrap align="center">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
              <Button variant="ghost">Ghost</Button>
              <Button loading>Saving</Button>
              <Button disabled>Disabled</Button>
              <Button variant="danger">Cancel booking</Button>
            </Stack>
            <Button fullWidth variant="mud" arrow>
              Full width
            </Button>
          </Stack>
        </Section>

        <Section title="Surfaces">
          <Stack direction="row" gap={4} wrap align="stretch">
            {(['plain', 'oat', 'raised'] as const).map((variant) => (
              <Card key={variant} variant={variant} className="demo-card">
                <Stack gap={2}>
                  <Eyebrow size="sm">{variant}</Eyebrow>
                  <Text size="base" tone="soft">
                    A panel on the {variant} surface.
                  </Text>
                </Stack>
              </Card>
            ))}
            <Card variant="ink" className="demo-card">
              <Stack gap={2}>
                <Eyebrow size="sm" tone="on-ink">
                  ink
                </Eyebrow>
                <Text size="base" tone="on-ink">
                  The dark bar, for footers and vouchers.
                </Text>
              </Stack>
            </Card>
          </Stack>
        </Section>

        <Section title="Forms">
          <Stack direction="row" gap={6} wrap align="start">
            <Stack gap={5} style={{ flex: '1 1 20rem' }}>
              <Field label="Your name" hint="However you'd like to be known." required>
                <Input placeholder="Ana Ruiz" />
              </Field>

              <Field label="Email" error="That doesn't look like an email address.">
                <Input type="email" autoComplete="email" defaultValue="ana@" />
              </Field>

              <Field label="Phone" hint="So we can text you if a class moves.">
                <Input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="(555) 014-2278"
                />
              </Field>

              <Field label="Password" hint="At least 8 characters.">
                <PasswordInput autoComplete="new-password" defaultValue="wheelthrown" />
              </Field>

              <Field label="Confirm password" error="These don't match.">
                <PasswordInput autoComplete="new-password" revealable={false} defaultValue="wheelthrow" />
              </Field>

              <Field label="Which class?" hint="Pick a starting point.">
                <Select placeholder="Choose a class" defaultValue="">
                  {CLASSES.map((c) => (
                    <option key={c.title} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </Select>
              </Field>

              <Field label="Anything else?" hint="Optional.">
                <Textarea placeholder="Tell us what you'd like to make…" />
              </Field>

              <Field label="Disabled" disabled hint="Not available yet.">
                <Input defaultValue="Locked" />
              </Field>
            </Stack>

            <Stack gap={5} style={{ flex: '1 1 20rem' }}>
              <Stack gap={3}>
                <Checkbox
                  label="Send me the studio newsletter"
                  hint="Once a month, never more."
                  checked={checked}
                  onChange={(e) => setChecked(e.target.checked)}
                />
                <Checkbox label="Indeterminate" indeterminate />
                <Checkbox label="Unchecked" />
                <Checkbox label="Disabled" disabled />
              </Stack>

              <Divider />

              <Stack gap={3}>
                {(
                  [
                    ['wheel', 'Wheel throwing'],
                    ['handbuilding', 'Hand building'],
                    ['glazing', 'Glazing'],
                  ] as const
                ).map(([value, label]) => (
                  <Radio
                    key={value}
                    name="discipline"
                    value={value}
                    label={label}
                    checked={picked === value}
                    onChange={() => setPicked(value)}
                  />
                ))}
              </Stack>

              <Divider />

              <Stack gap={3}>
                <Switch
                  label="Kiln notifications"
                  hint="Tells you when a firing finishes."
                  checked={on}
                  onChange={(e) => setOn(e.target.checked)}
                />
                <Switch label="Small switch" size="sm" />
                <Switch label="Disabled" disabled />
              </Stack>
            </Stack>
          </Stack>
        </Section>

        <Section title="Badges & chips">
          <Stack gap={3}>
            {(['soft', 'solid', 'outline'] as const).map((variant) => (
              <Stack key={variant} direction="row" gap={2} wrap align="center">
                {(['mud', 'brush', 'ink', 'sage', 'success', 'warning', 'danger'] as const).map(
                  (tone) => (
                    <Badge key={tone} tone={tone} variant={variant}>
                      {tone}
                    </Badge>
                  ),
                )}
              </Stack>
            ))}
            <Stack direction="row" gap={2} wrap>
              <Chip tone="ink">Ink</Chip>
              <Chip tone="sage">Sage</Chip>
              <Chip tone="mud">Mud</Chip>
              <Chip tone="brush">Brush</Chip>
              <Chip tone="mud" variant="soft">
                Soft mud
              </Chip>
              <Chip tone="brush" variant="soft">
                Soft brush
              </Chip>
            </Stack>
          </Stack>
        </Section>

        <Section title="Alerts">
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
            {!dismissed && (
              <Alert onDismiss={() => setDismissed(true)}>
                A dismissible note, with no title.
              </Alert>
            )}
          </Stack>
        </Section>

        {/* ── The ink footer from the marketing folder ── */}
        <Card variant="ink" padding={6}>
          <Stack direction="row" gap={7} wrap justify="between">
            <Roundel variant="ink" size="sm">
              M&amp;B
            </Roundel>
            <Stack gap={2}>
              <Eyebrow tone="on-ink" size="sm">
                Find us
              </Eyebrow>
              <Text size="base" tone="on-ink">
                123 Kiln Street
              </Text>
              <Text size="base" tone="on-ink">
                Your City, ST 00000
              </Text>
            </Stack>
            <Stack gap={2}>
              <Eyebrow tone="on-ink" size="sm">
                Hours
              </Eyebrow>
              <Text size="base" tone="on-ink">
                Tue–Sun · 10–8
              </Text>
              <Text size="base" tone="on-ink">
                Closed Monday
              </Text>
            </Stack>
            <Stack gap={2}>
              <Eyebrow tone="on-ink" size="sm">
                Book
              </Eyebrow>
              <Text size="base" tone="on-ink">
                mudandbrush.com
              </Text>
              <Text size="base" tone="on-ink">
                hello@mudandbrush.com
              </Text>
            </Stack>
          </Stack>
        </Card>
      </Stack>
    </Container>
  )
}

createRoot(document.getElementById('root')!).render(
  <ThemeProvider applyToDocument>
    <Showcase />
  </ThemeProvider>,
)

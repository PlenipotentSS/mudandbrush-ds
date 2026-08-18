/**
 * Verification gate for the Mud & Brush design system.
 *
 * Three checks, in order of how quietly each failure would otherwise ship:
 *
 *   1. Every component renders without throwing, and emits the markup and
 *      ARIA wiring it promises.
 *   2. Every class name the components emit exists in the built stylesheet.
 *      This is the check that catches silently-unstyled output — a typo in a
 *      className renders perfectly valid, entirely unstyled HTML.
 *   3. Every custom property the stylesheet *uses* is also *defined* in it,
 *      in both themes. A var() pointing at nothing falls back to nothing.
 */
import { readFileSync, readdirSync, statSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const fail = []
const note = []

function check(condition, message) {
  if (!condition) fail.push(message)
}

/* ─── 1. Render every component ──────────────────────────────────────────── */

const harness = `
import { renderToStaticMarkup } from 'react-dom/server'
import * as DS from '${join(root, 'src/index.ts').replace(/\\/g, '/')}'

const el = (Tag, props, ...kids) => ({ Tag, props, kids })

export function renderAll() {
  const out = {}
  const r = (name, node) => { out[name] = renderToStaticMarkup(node) }
  const {
    ThemeProvider, Logo, Heading, Text, Eyebrow, Price, Stack, Container,
    Divider, Card, ClassCard, Roundel, Button, Chip, Field, Input, Textarea,
    Select, Checkbox, Radio, Switch, Badge, Alert, PasswordInput,
  } = DS

  r('Logo',      <Logo src="/logo.svg" lockup="horizontal" />)
  r('LogoRev',   <Logo src="/logo-white.svg" lockup="monogram" reversed alt="" />)
  // The logo must follow the theme: white file on dark, positive on light,
  // and an explicit reversed prop must beat both.
  r('LogoDark',  <ThemeProvider defaultPreference="dark">
                   <Logo src="/pos.svg" reversedSrc="/rev.svg" lockup="primary" />
                 </ThemeProvider>)
  r('LogoLight', <ThemeProvider defaultPreference="light">
                   <Logo src="/pos.svg" reversedSrc="/rev.svg" lockup="primary" />
                 </ThemeProvider>)
  r('LogoForced',<ThemeProvider defaultPreference="light">
                   <Logo src="/pos.svg" reversedSrc="/rev.svg" lockup="primary" reversed />
                 </ThemeProvider>)
  r('LogoHeld',  <ThemeProvider defaultPreference="dark">
                   <Logo src="/pos.svg" reversedSrc="/rev.svg" lockup="primary" reversed={false} />
                 </ThemeProvider>)
  r('LogoBare',  <Logo src="/pos.svg" reversedSrc="/rev.svg" lockup="primary" />)
  // A nested provider must override its parent, for both the CSS tokens and the
  // React theme — that is how a light island inside a dark page keeps the
  // positive lockup instead of swapping to white on a light ground.
  r('NestedLight', <ThemeProvider defaultPreference="dark">
                     <ThemeProvider defaultPreference="light">
                       <Logo src="/pos.svg" reversedSrc="/rev.svg" lockup="primary" />
                     </ThemeProvider>
                   </ThemeProvider>)
  r('Heading',   <Heading level={1} caps italic tone="mud" align="center">H</Heading>)
  r('Text',      <Text measure align="center" font="label" italic tone="brush">T</Text>)
  r('Eyebrow',   <Eyebrow tone="mud">Mud</Eyebrow>)
  r('EyebrowB',  <Eyebrow tone="brush" size="sm">Brush</Eyebrow>)
  r('Price',     <Price amount="$65" />)
  r('PriceFrom', <Price amount="$28" from was="$45" size="lg" tone="mud" />)
  r('Stack',     <Stack direction="row" gap={6} align="center" justify="between" wrap><i/></Stack>)
  r('Container', <Container width="measure" padded center><i/></Container>)
  r('Divider',   <Divider />)
  r('DividerOrn',<Divider variant="ornament" label="Now enrolling" />)
  r('Card',      <Card variant="ink" padding={7} radius="lg" interactive>C</Card>)
  r('ClassCard', <ClassCard title="First Throws" side="mud" price="$65" description="D" meta={['2 hrs','No experience']} />)
  r('ClassCardB',<ClassCard title="Paint-a-Pot" side="brush" price="$28" priceFrom href="/x" />)
  r('ClassCardX',<ClassCard title="The Full Journey" side="both" price="$240" />)
  r('Roundel',   <Roundel variant="mud" size="lg" label="Mud and Brush">M&B</Roundel>)
  r('Button',    <Button variant="mud" size="lg" arrow fullWidth>Claim a wheel</Button>)
  r('ButtonBr',  <Button variant="brush" arrow>Book</Button>)
  r('ButtonOut', <Button variant="outline">See all classes</Button>)
  r('ButtonLoad',<Button loading arrow>B</Button>)
  r('Chip',      <Chip tone="brush" variant="soft" size="sm">2 hrs</Chip>)
  r('Badge',     <Badge tone="danger" variant="outline" size="sm">B</Badge>)
  r('Alert',     <Alert tone="danger" title="T" onDismiss={() => {}}>Body</Alert>)
  r('AlertInfo', <Alert>Body</Alert>)
  r('Checkbox',  <Checkbox label="L" hint="H" />)
  r('Radio',     <Radio label="L" name="n" />)
  r('Switch',    <Switch label="L" hint="H" size="sm" />)
  r('Select',    <Select placeholder="P"><option value="1">One</option></Select>)
  r('Textarea',  <Textarea placeholder="P" />)
  r('Input',     <Input placeholder="P" />)
  r('Password',  <PasswordInput />)
  r('PasswordNo',<PasswordInput revealable={false} autoComplete="new-password" />)
  r('Phone',     <Input type="tel" inputMode="tel" autoComplete="tel" />)

  // Field must wire the control it wraps.
  r('FieldOk',   <Field label="L" hint="H" required><Input /></Field>)
  r('FieldErr',  <Field label="L" hint="H" error="Bad"><Input /></Field>)
  r('FieldSel',  <Field label="L" error="Bad"><Select><option>x</option></Select></Field>)
  r('FieldTxt',  <Field label="L" hint="H"><Textarea /></Field>)
  r('FieldPwd',  <Field label="L" hint="H" error="Bad"><PasswordInput /></Field>)
  r('FieldDis',  <Field label="L" disabled><Input /></Field>)

  // Theme root, both explicit themes.
  r('ThemeDefault', <ThemeProvider><i/></ThemeProvider>)
  r('ThemeLight', <ThemeProvider defaultPreference="light"><i/></ThemeProvider>)
  r('ThemeDark',  <ThemeProvider defaultPreference="dark"><i/></ThemeProvider>)

  return out
}
`

// Built inside the project: the bundle keeps `react`/`react-dom` external, so
// it must sit where Node can resolve them from ./node_modules.
const tmp = join(root, 'node_modules/.cache/mb-verify')
let rendered
try {
  mkdirSync(tmp, { recursive: true })
  const entry = join(tmp, 'harness.jsx')
  const outfile = join(tmp, 'harness.cjs')
  writeFileSync(entry, harness)

  await build({
    entryPoints: [entry],
    outfile,
    bundle: true,
    platform: 'node',
    format: 'cjs',
    jsx: 'automatic',
    loader: { '.css': 'empty' },
    external: ['react', 'react-dom'],
    logLevel: 'silent',
  })

  const { createRequire } = await import('node:module')
  const require_ = createRequire(import.meta.url)
  rendered = require_(outfile).renderAll()
  note.push(`rendered ${Object.keys(rendered).length} component cases without throwing`)
} catch (error) {
  fail.push(`render harness failed: ${error.message}`)
  rendered = {}
} finally {
  rmSync(tmp, { recursive: true, force: true })
}

/* ── Markup assertions ── */
const has = (key, needle) =>
  check(rendered[key]?.includes(needle), `${key}: expected markup to contain \`${needle}\``)

/**
 * Attribute presence, case-insensitively. React's server renderer emits some
 * attributes camelCase (autoComplete, inputMode) and others lowercased; HTML
 * attribute names are case-insensitive, so asserting one exact spelling makes
 * the check brittle across React versions rather than more correct.
 */
const hasAttr = (key, attr, value) =>
  check(
    new RegExp(`${attr}="${value}"`, 'i').test(rendered[key] ?? ''),
    `${key}: expected attribute ${attr}="${value}"`,
  )

if (Object.keys(rendered).length) {
  has('Logo', 'mb-logo--horizontal')
  has('Logo', 'alt="Mud &amp; Brush Pottery Studio"')
  has('LogoRev', 'mb-logo--reversed')

  // Dark theme swaps to the white file; light keeps the positive one.
  has('LogoDark', 'src="/rev.svg"')
  has('LogoDark', 'mb-logo--reversed')
  has('LogoLight', 'src="/pos.svg"')
  check(
    !rendered.LogoLight?.includes('mb-logo--reversed'),
    'LogoLight: a light theme must not use the reversed lockup',
  )
  // Explicit props beat the theme in both directions.
  has('LogoForced', 'src="/rev.svg"')
  has('LogoHeld', 'src="/pos.svg"')
  check(
    !rendered.LogoHeld?.includes('mb-logo--reversed'),
    'LogoHeld: reversed={false} must hold the positive lockup even in a dark theme',
  )
  // Outside a provider it must degrade, not throw.
  has('LogoBare', 'src="/pos.svg"')

  // The inner provider wins: light attribute, and the positive file.
  check(
    (rendered.NestedLight?.match(/data-mb-theme="light"/g) ?? []).length === 1 &&
      rendered.NestedLight?.includes('data-mb-theme="dark"'),
    'NestedLight: a nested provider must stamp its own theme inside the outer one',
  )
  has('NestedLight', 'src="/pos.svg"')
  check(
    !rendered.NestedLight?.includes('src="/rev.svg"'),
    'NestedLight: a light island must keep the positive lockup, not swap to white',
  )
  has('Heading', '<h1')
  has('Heading', 'mb-heading--caps')
  has('Heading', 'mb-heading--mud')
  has('Text', 'mb-text--label')
  has('Eyebrow', 'mb-eyebrow--mud')
  has('EyebrowB', 'mb-eyebrow--sm')
  has('Price', 'mb-price__amount')
  has('PriceFrom', 'mb-price__from')
  has('PriceFrom', 'mb-price__was')
  has('Stack', 'mb-stack--gap-6')
  has('Container', 'mb-container--measure')
  has('DividerOrn', 'mb-divider__label')
  has('DividerOrn', 'role="separator"')
  has('Card', 'mb-card--ink')
  has('Card', 'mb-card--radius-lg')

  // The two-sided studio must reach the markup, per side.
  has('ClassCard', 'mb-eyebrow--mud')
  has('ClassCard', 'Mud')
  has('ClassCardB', 'mb-eyebrow--brush')
  has('ClassCardB', 'mb-price__from')
  has('ClassCardB', '<a')
  has('ClassCardX', 'Mud + Brush')
  has('ClassCardX', 'mb-eyebrow--sage')   // 'both' has no single colour
  has('ClassCard', 'mb-chip')

  has('Roundel', 'mb-roundel--mud')
  has('Roundel', 'aria-label="Mud and Brush"')
  has('Roundel', 'role="img"')
  has('Button', 'mb-button--mud')
  has('Button', 'mb-button--full')
  has('Button', 'mb-button__arrow')
  has('Button', '\u2192')                     // the brand's trailing arrow
  has('ButtonBr', 'mb-button--brush')
  has('ButtonOut', 'mb-button--outline')
  has('ButtonLoad', 'aria-busy="true"')
  has('ButtonLoad', 'mb-button__spinner')
  check(
    !rendered.ButtonLoad?.includes('mb-button__arrow'),
    'ButtonLoad: the arrow must give way to the spinner while loading',
  )
  has('Chip', 'mb-chip--brush')
  has('Badge', 'mb-badge--outline')
  has('Alert', 'role="alert"')          // danger announces assertively
  has('AlertInfo', 'role="status"')     // everything else, politely
  has('Alert', 'aria-label="Dismiss"')
  has('Checkbox', 'type="checkbox"')
  has('Radio', 'type="radio"')
  has('Switch', 'role="switch"')
  // Password field: starts masked, offers a labelled reveal, and reports state.
  has('Password', 'type="password"')
  has('Password', 'mb-password__toggle')
  has('Password', 'aria-pressed="false"')
  has('Password', '>Show<')
  hasAttr('Password', 'autocomplete', 'current-password')
  hasAttr('PasswordNo', 'autocomplete', 'new-password')
  check(
    !rendered.PasswordNo?.includes('mb-password__toggle'),
    'PasswordNo: revealable={false} must not render a reveal control',
  )
  check(
    !rendered.Password?.includes('type="text"'),
    'Password: must render masked, not as plain text',
  )
  has('Phone', 'type="tel"')
  hasAttr('Phone', 'inputmode', 'tel')
  hasAttr('Phone', 'autocomplete', 'tel')
  has('Select', 'mb-select__chevron')
  has('Select', 'disabled')             // the placeholder option
  // The guide specifies a white web background, so the default must be light —
  // never 'system', which would follow an OS into a ground the brand lacks.
  // Checked at the source, because a 'system' default also renders light in
  // static markup: it only resolves to dark after mount, so the rendered HTML
  // cannot tell the two apart.
  const themeSrc = readFileSync(
    join(root, 'src/components/ThemeProvider/ThemeProvider.tsx'),
    'utf8',
  )
  const defaultMatch = themeSrc.match(/defaultPreference\s*=\s*'(\w+)'\s*,/)
  check(
    defaultMatch?.[1] === 'light',
    `ThemeProvider defaults to '${defaultMatch?.[1] ?? 'unknown'}' — it must default to 'light', ` +
      'because the guide specifies a white web background',
  )
  has('ThemeDefault', 'data-mb-theme="light"')
  has('ThemeLight', 'data-mb-theme="light"')
  has('ThemeDark', 'data-mb-theme="dark"')
  has('ThemeLight', 'mb-root')

  // Field wiring: the label must point at the control, and the control must
  // point back at its description. Both directions, or the field is broken
  // for anyone using a screen reader.
  for (const key of ['FieldOk', 'FieldErr', 'FieldSel', 'FieldTxt', 'FieldPwd']) {
    const html = rendered[key] ?? ''
    const forMatch = html.match(/for="([^"]+)"/)
    const idMatch = html.match(/id="([^"]+-control)"/)
    check(forMatch, `${key}: label has no \`for\``)
    check(idMatch, `${key}: control has no \`id\``)
    if (forMatch && idMatch) {
      check(
        forMatch[1] === idMatch[1],
        `${key}: label \`for="${forMatch[1]}"\` does not match control \`id="${idMatch[1]}"\``,
      )
    }
    const describedBy = html.match(/aria-describedby="([^"]+)"/)
    check(describedBy, `${key}: control has no \`aria-describedby\``)
    if (describedBy) {
      for (const id of describedBy[1].split(' ')) {
        check(
          html.includes(`id="${id}"`),
          `${key}: \`aria-describedby\` points at "${id}", which is not in the markup`,
        )
      }
    }
  }

  check(
    rendered.FieldErr?.includes('aria-invalid="true"'),
    'FieldErr: error state did not reach the control as `aria-invalid`',
  )
  check(
    rendered.FieldSel?.includes('aria-invalid="true"'),
    'FieldSel: error state did not reach the <select> as `aria-invalid`',
  )
  check(
    !rendered.FieldOk?.includes('aria-invalid="true"'),
    'FieldOk: a valid field must not report `aria-invalid`',
  )
  check(
    rendered.FieldDis?.includes('disabled'),
    'FieldDis: disabled did not reach the control',
  )
  check(
    rendered.FieldOk?.includes('required'),
    'FieldOk: required did not reach the control',
  )
  check(
    rendered.FieldPwd?.includes('aria-invalid="true"'),
    'FieldPwd: error state did not reach the password input',
  )
}

/* ─── 2. Every emitted class exists in the stylesheet ────────────────────── */

const cssPath = join(root, 'dist/index.css')
let css = ''
try {
  css = readFileSync(cssPath, 'utf8')
} catch {
  fail.push('dist/index.css is missing — run `npm run build` first')
}

if (css) {
  const definedClasses = new Set(
    [...css.matchAll(/\.(mb-[a-zA-Z0-9_-]+)/g)].map((m) => m[1]),
  )

  // Collect every mb-* class literal the source emits.
  const emitted = new Set()
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry)
      if (statSync(full).isDirectory()) walk(full)
      else if (/\.tsx?$/.test(entry)) {
        const src = readFileSync(full, 'utf8')
        for (const m of src.matchAll(/'(mb-[a-zA-Z0-9_-]*)'/g)) emitted.add(m[1])
        // Template literals: `mb-button--${variant}` → prefix only, so expand
        // against the defined set rather than guessing the interpolation.
        for (const m of src.matchAll(/`(mb-[a-zA-Z0-9_-]*)\$\{/g)) {
          const prefix = m[1]
          const matches = [...definedClasses].filter((c) => c.startsWith(prefix))
          if (matches.length === 0) {
            fail.push(`no class in the stylesheet begins with \`${prefix}\` (from ${entry})`)
          }
        }
      }
    }
  }
  walk(join(root, 'src'))

  for (const cls of [...emitted].sort()) {
    // `mb-visually-hidden` and `mb-root` live in base.css; all fine.
    check(
      definedClasses.has(cls),
      `class \`${cls}\` is emitted by a component but never defined in the stylesheet`,
    )
  }
  note.push(`${emitted.size} literal classes checked against ${definedClasses.size} defined`)

  /* ─── 3. Every var() resolves to a definition ──────────────────────────── */

  const used = new Set([...css.matchAll(/var\((--mb-[a-zA-Z0-9_-]+)/g)].map((m) => m[1]))
  const defined = new Set([...css.matchAll(/(--mb-[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1]))
  for (const token of [...used].sort()) {
    check(defined.has(token), `\`var(${token})\` is used but never defined`)
  }
  note.push(`${used.size} tokens used, ${defined.size} defined`)

  // Both themes must define the same colour surface, or switching theme
  // leaves some tokens stuck at their light values.
  const darkBlocks = css.match(/\[data-mb-theme=['"]?dark['"]?\]\s*\{([^}]*)\}/g) ?? []
  const darkTokens = new Set(
    darkBlocks.flatMap((b) => [...b.matchAll(/(--mb-[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1])),
  )
  const lightBlocks = css.match(/\[data-mb-theme=['"]?light['"]?\]\s*\{([^}]*)\}/g) ?? []
  const lightTokens = new Set(
    lightBlocks.flatMap((b) => [...b.matchAll(/(--mb-[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1])),
  )
  for (const token of lightTokens) {
    check(
      darkTokens.has(token),
      `\`${token}\` is themed for light but has no dark value — it will not change with the theme`,
    )
  }
  note.push(`${lightTokens.size} light / ${darkTokens.size} dark themed tokens`)

  /* ─── 4. Brand fidelity ────────────────────────────────────────────────
     The palette and type are dictated by the brand guide. These checks fail
     if the built stylesheet drifts from the values the guide specifies. */

  // Exact hexes bound to the token that must hold them. Checking mere presence
  // is not enough: the value survives in the semantic layer even after the
  // brand constant drifts, so assert the declaration itself.
  //
  // The three leads come from the LOGO ARTWORK's fills, which win over the
  // guide's colour page where the two disagree (decided 2026-08-17). Everything
  // below them comes from the guide, its only source.
  const GUIDE_COLORS = {
    // The three leads come from the LOGO ARTWORK's own fills, which win over
    // the guide's colour page where they disagree (decided 2026-08-17).
    '--mb-ink': ['#2A2C24', 'the logo artwork'],
    '--mb-clay': ['#B57351', 'the logo artwork'],
    '--mb-glaze': ['#3F7CA6', 'the logo artwork'],
    // Everything below has no artwork counterpart; the guide is its only source.
    '--mb-sage': ['#57654F', 'the brand guide'],
    '--mb-moss': ['#363E30', 'the brand guide'],
    '--mb-soft-sage': ['#98A488', 'the brand guide'],
    '--mb-oat': ['#F4EDE0', 'the brand guide'],
    '--mb-teal': ['#2C7C77', 'the brand guide'],
    '--mb-celadon': ['#93B3A1', 'the brand guide'],
    '--mb-marigold': ['#E0A233', 'the brand guide'],
    '--mb-coral': ['#D98A6A', 'the brand guide'],
  }
  const lower = css.toLowerCase()
  for (const [token, [hex, source]] of Object.entries(GUIDE_COLORS)) {
    const declared = new RegExp(`\\${token}\\s*:\\s*${hex.toLowerCase()}\\b`).test(lower)
    if (!declared) {
      const actual = lower.match(new RegExp(`\\${token}\\s*:\\s*([^;}]+)`))
      fail.push(
        actual
          ? `${token} is ${actual[1].trim()} but ${source} says ${hex}`
          : `${token} (${hex}, per ${source}) is not declared at all`,
      )
    }
  }

  // Contrast of the brand's fixed pairings, reported every run so the one
  // known shortfall cannot quietly become invisible. Not a failure: white on
  // clay is the guide's own button treatment, so this is a brand decision to
  // revisit, not a bug for the gate to block.
  const srgb = (h) => {
    const v = h.replace('#', '').match(/../g).map((x) => parseInt(x, 16) / 255)
    return v.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  }
  const lum = (h) => {
    const [r, g, b] = srgb(h)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const contrast = (a, b) => {
    const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
    return (hi + 0.05) / (lo + 0.05)
  }
  for (const [label, fg, bg] of [
    ['white on clay', '#FFFFFF', '#B57351'],
    ['white on glaze', '#FFFFFF', '#3F7CA6'],
    ['oat on ink', '#F4EDE0', '#2A2C24'],
  ]) {
    const ratio = contrast(fg, bg)
    const grade = ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA-large only' : 'FAIL'
    note.push(`contrast ${label}: ${ratio.toFixed(2)}:1 (${grade})`)
  }

  // Every text control must take its inset from the same two tokens, so an
  // Input, a Textarea and a Select cannot drift apart. Adornment offsets must be
  // derived from those tokens too, or the gap beside a chevron or a reveal
  // control changes with the size variant while the text inset does not.
  const controlBlock = css.match(/\.mb-control \{([^}]*)\}/)?.[1] ?? ''
  check(
    /padding:\s*var\(--mb-control-pad-y\)\s+var\(--mb-control-pad-x\)/.test(controlBlock),
    '.mb-control must pad from --mb-control-pad-y / --mb-control-pad-x',
  )
  for (const variant of ['sm', 'lg']) {
    const block = css.match(new RegExp(`\\.mb-control--${variant} \\{([^}]*)\\}`))?.[1] ?? ''
    check(
      /--mb-control-pad-y:/.test(block) && /--mb-control-pad-x:/.test(block),
      `.mb-control--${variant} must override the padding tokens, not re-declare \`padding\``,
    )
    check(
      !/^\s*padding:/m.test(block),
      `.mb-control--${variant} re-declares \`padding\`, which breaks the derived adornment offsets`,
    )
  }
  for (const [sel, what] of [
    ['\\.mb-select__control', "the Select's chevron"],
    ['\\.mb-password--revealable \\.mb-control', "the password reveal control"],
  ]) {
    const block = css.match(new RegExp(`${sel} \\{([^}]*)\\}`))?.[1] ?? ''
    check(
      /padding-right:\s*calc\([^)]*--mb-control-pad-x/.test(block),
      `the space for ${what} must derive from --mb-control-pad-x, not a fixed value`,
    )
  }

  // :indeterminate must be scoped to checkboxes. A radio in a group with
  // nothing selected also matches it, and unscoped rules render every such
  // radio as filled with the mixed-state dash.
  for (const m of css.matchAll(/([^{}]*:indeterminate[^{}]*)\{/g)) {
    const sel = m[1].trim()
    check(
      /\[type=["']?checkbox["']?\]/.test(sel),
      `\`${sel}\` applies :indeterminate without scoping to [type=checkbox] — ` +
        'it will also hit radios whose group has no selection',
    )
  }

  // A checkbox, radio or switch must centre on the first line of its label by
  // deriving the offset from --mb-control-line. A hand-tuned margin-top drifts
  // the moment type or leading changes — which is how these ended up sitting
  // ~1.3px low against their labels.
  for (const [sel, what] of [
    ['\\.mb-choice__box', 'the checkbox/radio box'],
    ['\\.mb-switch__track', 'the switch track'],
  ]) {
    // Scan every rule for the selector: a split rule would otherwise let a
    // fixed margin-top hide in the block this check does not look at.
    const blocks = [...css.matchAll(new RegExp(`${sel} \\{([^}]*)\\}`, 'g'))].map((m) => m[1])
    const margins = blocks
      .map((b) => b.match(/margin-top:\s*([^;]+)/)?.[1]?.trim())
      .filter(Boolean)
    const margin = margins.at(-1)   // the last declaration is the one that wins
    check(
      margin && /calc\(.*--mb-control-line/.test(margin),
      `${what} must centre on the first label line via --mb-control-line, ` +
        `not a fixed margin-top (found: ${margin ?? 'none'})`,
    )
  }

  // "Web backgrounds are white" — the guide states it outright.
  const lightBlock = css.match(/\[data-mb-theme=['"]?light['"]?\]\s*\{([^}]*)\}/)?.[0] ?? ''
  check(
    /--mb-surface:\s*(#fff{1,2}|#ffffff|white)\b/i.test(lightBlock),
    'the light --mb-surface must be white — the guide specifies a white web background',
  )
  // Without color-scheme the browser paints scrollbars and native controls to
  // the OS preference, which looks broken on a white page under OS dark mode.
  check(
    /color-scheme:\s*light/.test(lightBlock),
    'the light theme does not declare `color-scheme: light`',
  )
  check(
    /\[data-mb-theme=['"]?dark['"]?\]\s*\{[^}]*color-scheme:\s*dark/.test(css),
    'the dark theme does not declare `color-scheme: dark`',
  )

  // The three faces, and no fourth.
  for (const family of ['Playfair Display', 'Newsreader', 'Mulish']) {
    check(css.includes(family), `the ${family} @font-face is missing`)
  }
  check(
    (css.match(/@font-face/g) ?? []).length >= 5,
    'expected at least 5 @font-face rules (Playfair roman+italic, Newsreader roman+italic, Mulish)',
  )

  // "No mono anywhere" is an explicit instruction in the guide.
  check(
    !/--mb-font-mono|monospace|ui-monospace/.test(css),
    'the guide rules out monospace, but the stylesheet still references it',
  )
  check(!/Fraunces/i.test(css), 'Fraunces is left over from the pre-guide palette')

  // Buttons and chips are pills; panels are softly rounded. The old 2px
  // sharp-corner treatment came from the landing page, not the brand.
  const buttonBlock = css.match(/\.mb-button\s*\{[^}]*\}/)?.[0] ?? ''
  check(
    buttonBlock.includes('--mb-radius-pill'),
    'buttons must be pills — .mb-button does not use --mb-radius-pill',
  )
  const chipBlock = css.match(/\.mb-chip\s*\{[^}]*\}/)?.[0] ?? ''
  check(
    chipBlock.includes('--mb-radius-pill'),
    'chips must be pills — .mb-chip does not use --mb-radius-pill',
  )

  // The brand's label tracking, used by every uppercase label.
  check(
    css.includes('--mb-track-label') && /--mb-track-label:\s*0?\.14em/.test(css),
    "the label tracking token must be the guide's +0.14em",
  )
}

/* ─── 5. Every stylesheet is reachable from the CSS entry ────────────────────
   A component CSS file that nobody imports ships as unstyled markup. The class
   check above catches it only if the class is also missing; this catches the
   orphan directly, and catches dead stylesheets too. */

const entryPath = join(root, 'src/styles/all.css')
let entry = ''
try {
  entry = readFileSync(entryPath, 'utf8')
} catch {
  fail.push('src/styles/all.css is missing — it is the CSS load-order entry')
}

if (entry) {
  const imported = new Set(
    [...entry.matchAll(/@import\s+['"]([^'"]+)['"]/g)].map((m) => m[1].split('/').pop()),
  )
  const onDisk = []
  const walkCss = (dir) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name)
      if (statSync(full).isDirectory()) walkCss(full)
      else if (name.endsWith('.css') && name !== 'all.css') onDisk.push(name)
    }
  }
  walkCss(join(root, 'src'))

  for (const name of onDisk.sort()) {
    check(
      imported.has(name),
      `${name} exists but is not @imported by src/styles/all.css — it will ship unstyled`,
    )
  }
  for (const name of imported) {
    check(
      onDisk.includes(name),
      `src/styles/all.css imports ${name}, which does not exist`,
    )
  }
  note.push(`${onDisk.length} stylesheets, all reachable from all.css`)
}

/* ─── 6. Brand assets ────────────────────────────────────────────────────────
   Interim PNGs stand in for the SVGs the guide requires. They must at least
   exist, be published, carry real transparency, and keep their aspect ratios —
   a logo that ships as an opaque white box, or squashed, is a brand failure. */

const EXPECTED_ASSETS = [
  'logo-primary.svg',        // stacked — the everyday default
  'logo-horizontal.svg',     // inline — headers, nav, signage
  'logo-wordmark-tagline.svg',
  'logo-wordmark.svg',
  'logo-monogram.svg',
  'logo-ampersand.svg',
  'logo-primary-reversed.svg',     // white, for clay / glaze / ink grounds
  'logo-horizontal-reversed.svg',
  'motif-vessels.png',             // no SVG supplied for the motifs
]

// The ratios are declared in Logo.tsx (its RATIO map) and applied inline. Read
// them from the source so the check tracks the single source of truth rather
// than a copy that can drift.
const logoSrc = readFileSync(join(root, 'src/components/Logo/Logo.tsx'), 'utf8')
const ratioBlock = logoSrc.match(/const RATIO: Record<Lockup, number> = \{([^}]*)\}/)?.[1] ?? ''
const LOCKUP_RATIO = {}
for (const m of ratioBlock.matchAll(/'?([\w-]+)'?:\s*([\d.]+)\s*\/\s*([\d.]+)/g)) {
  LOCKUP_RATIO[m[1]] = Number(m[2]) / Number(m[3])
}
check(
  Object.keys(LOCKUP_RATIO).length === 6,
  `expected 6 lockup ratios in Logo.tsx, parsed ${Object.keys(LOCKUP_RATIO).length}`,
)

// Asset file -> the lockup whose ratio it must match. Reversed files share the
// ratio of their positive counterpart, or the mark changes shape on dark.
const ASSET_LOCKUP = {
  'logo-primary.svg': 'primary',
  'logo-horizontal.svg': 'horizontal',
  'logo-wordmark-tagline.svg': 'wordmark-tagline',
  'logo-wordmark.svg': 'wordmark',
  'logo-monogram.svg': 'monogram',
  'logo-ampersand.svg': 'ampersand',
  'logo-primary-reversed.svg': 'primary',
  'logo-horizontal-reversed.svg': 'horizontal',
}
const EXPECTED_RATIOS = Object.fromEntries(
  Object.entries(ASSET_LOCKUP).map(([file, lockup]) => [file, LOCKUP_RATIO[lockup]]),
)

const assetsDir = join(root, 'assets')
let assetNames = []
try {
  assetNames = readdirSync(assetsDir).filter((f) => /\.(png|svg)$/.test(f))
} catch {
  fail.push('assets/ is missing')
}

if (assetNames.length) {
  for (const name of EXPECTED_ASSETS) {
    // Either format satisfies the requirement; SVG is preferred.
    const alt = name.endsWith('.svg') ? name.replace(/\.svg$/, '.png') : name.replace(/\.png$/, '.svg')
    check(
      assetNames.includes(name) || assetNames.includes(alt),
      `brand asset ${name} (or ${alt}) is missing from assets/`,
    )
  }

  for (const name of assetNames) {
    const file = join(assetsDir, name)
    const bytes = readFileSync(file)
    check(bytes.length > 1024, `${name} is suspiciously small (${bytes.length} bytes)`)

    if (name.endsWith('.svg')) {
      const svg = bytes.toString('utf8')
      check(/<svg[\s>]/.test(svg), `${name} does not contain an <svg> element`)
      // Without a viewBox the mark cannot scale, which defeats using SVG at all.
      const vb = svg.match(/viewBox="\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)/)
      check(vb, `${name} has no usable viewBox — it will not scale`)
      // An embedded raster means it is an SVG wrapper around a bitmap.
      check(!/<image[\s>]/.test(svg), `${name} embeds a raster image rather than being true vector`)
      if (name.includes('-reversed')) {
        const fills = [...svg.matchAll(/fill:\s*(#[0-9a-fA-F]{3,6})/g)].map((m) =>
          m[1].toLowerCase(),
        )
        const nonWhite = [...new Set(fills)].filter((f) => f !== '#fff' && f !== '#ffffff')
        check(
          fills.length > 0 && nonWhite.length === 0,
          `${name} is a reversed lockup but contains non-white fills (${nonWhite.join(', ')}) — ` +
            'it will not read on clay, glaze, or ink',
        )
      }

      // A full-canvas opaque rect would ship the logo as a coloured box.
      if (vb) {
        const [, wRaw, hRaw] = vb
        const w = Number(wRaw)
        const h = Number(hRaw)
        const ratio = w / h
        const expected = EXPECTED_RATIOS[name]
        if (expected) {
          check(
            Math.abs(ratio - expected) < 0.02,
            `${name} is ${ratio.toFixed(3)}:1 but the RATIO map in Logo.tsx says ` +
              `${expected.toFixed(3)}:1. If the artwork was reissued, run ` +
              '`npm run assets` to re-crop and paste its RATIO output into ' +
              'Logo.tsx — do not just edit the number, or the logo renders ' +
              'small inside empty canvas.',
          )
        }
        note.push(`${name} ${w}x${h} (${ratio.toFixed(2)}:1)`)
      }
      continue
    }

    if (name.endsWith('.png')) {
      const signature = bytes.subarray(0, 8).toString('hex')
      check(signature === '89504e470d0a1a0a', `${name} does not have a valid PNG signature`)
      const width = bytes.readUInt32BE(16)
      const height = bytes.readUInt32BE(20)
      const colourType = bytes[25]
      check(width >= 400, `${name} is only ${width}px wide — too small to place at scale`)
      check(
        colourType === 6 || colourType === 4,
        `${name} has no alpha channel (PNG colour type ${colourType}) — it will ship as an opaque box`,
      )
      note.push(`${name} ${width}x${height} (raster)`)
    }
  }

  // Published, not just present locally.
  const distAssets = join(root, 'dist/assets')
  try {
    const shipped = readdirSync(distAssets)
    for (const name of assetNames) {
      check(shipped.includes(name), `${name} exists in assets/ but was not copied to dist/assets/`)
    }
  } catch {
    fail.push('dist/assets/ is missing — the build did not copy the brand assets')
  }

  // The package must actually expose them.
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  check(
    pkg.exports?.['./assets/*'] === './dist/assets/*',
    'package.json does not export "./assets/*", so consumers cannot reach the brand files',
  )
}

/* ─── Report ─────────────────────────────────────────────────────────────── */

for (const line of note) console.log(`  · ${line}`)

if (fail.length) {
  console.error(`\n✗ ${fail.length} problem${fail.length === 1 ? '' : 's'}:\n`)
  for (const f of fail) console.error(`  - ${f}`)
  process.exit(1)
}

console.log('\n✓ verification passed')

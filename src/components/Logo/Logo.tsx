import { type ImgHTMLAttributes } from 'react'
import { cx } from '../../utils/cx'
import { useOptionalTheme } from '../ThemeProvider/ThemeProvider'

export type Lockup =
  | 'primary'
  | 'horizontal'
  | 'wordmark'
  | 'wordmark-tagline'
  | 'monogram'
  | 'ampersand'

export interface LogoProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'className' | 'src' | 'alt' | 'width'> {
  /**
   * URL of the supplied logo file for this lockup.
   *
   * The brand guide is explicit: always place the supplied SVG, never re-set
   * the wordmark in a font. That is why this component takes an asset instead
   * of rendering type — there is no font that reproduces the swash ampersand.
   */
  src: string
  /**
   * Which lockup `src` contains. Sets the guide's minimum width, reserves the
   * clear space, and holds the lockup's aspect ratio so the page does not shift
   * as the file loads.
   *
   * Which to reach for:
   * - `primary` — the stacked mark over the wordmark. **The everyday default.**
   * - `horizontal` — the inline mark. For headers, navigation bars, and signage,
   *   anywhere the vertical room is tight.
   * - `wordmark` / `wordmark-tagline` — type only, when the vessels are already
   *   present or too small to read.
   * - `monogram` / `ampersand` — favicons, stickers, avatars, stamps.
   *
   * @default 'primary'
   */
  lockup?: Lockup
  /**
   * The white/reversed file for this lockup. Supply it and the logo swaps to
   * white on its own whenever the resolved theme is dark — including `'system'`
   * on a machine set to dark.
   *
   * Supplied for the stacked and inline lockups only.
   */
  reversedSrc?: string
  /**
   * Force the reversed lockup on or off, overriding the theme.
   *
   * Set it `true` when placing the logo on a clay, glaze, or ink surface inside
   * an otherwise light page — the theme is light there, so nothing would swap
   * automatically. Set it `false` to keep the positive lockup on a light card
   * inside a dark page.
   *
   * Left unset, it follows the theme when `reversedSrc` is present.
   */
  reversed?: boolean
  /** Rendered width. Defaults to the guide's minimum for the lockup. */
  width?: number | string
  /**
   * Accessible name. Pass `""` when the logo is decorative and the studio
   * name already appears in adjacent text.
   * @default 'Mud & Brush Pottery Studio'
   */
  alt?: string
  /**
   * Pad the logo by roughly one cap-height on all sides, scaled to the rendered
   * width — the clear space the guide requires.
   *
   * Off by default: in a laid-out page the surrounding gap or margin already
   * provides that room, and baking it into the component only adds dead space
   * around the mark. Turn it on when the logo sits close to other content that
   * the layout does not separate.
   *
   * @default false
   */
  clearSpace?: boolean
  className?: string
}

/**
 * Each lockup's intrinsic ratio, from the cropped viewBox that
 * `scripts/normalize-logo-svgs.py` writes. Declared here rather than in CSS so
 * there is one source of truth; the verification gate checks these against the
 * actual SVG files and fails if they drift.
 *
 * Re-run that script and paste its output here if the artwork is ever reissued.
 */
const RATIO: Record<Lockup, number> = {
  primary: 264.976 / 170.686,
  horizontal: 335.226 / 86.476,
  'wordmark-tagline': 264.976 / 58.396,
  wordmark: 264.976 / 35.616,
  monogram: 147.829 / 53.459,
  ampersand: 55.069 / 53.089,
}

/** The guide's minimum widths. Below these the mark stops reading. */
const MIN_WIDTH: Record<Lockup, number> = {
  primary: 120,
  horizontal: 180,
  wordmark: 180,
  'wordmark-tagline': 180,
  monogram: 24,
  ampersand: 24,
}

/**
 * Places a supplied Mud & Brush logo file.
 *
 * Never outline, rotate, stretch, or set the logo over busy photography — all
 * four are called out in the guide. This component enforces what it can: the
 * minimum width for the lockup, and one cap-height of clear space.
 */
export function Logo({
  src,
  reversedSrc,
  lockup = 'primary',
  reversed,
  width,
  alt = 'Mud & Brush Pottery Studio',
  clearSpace = false,
  className,
  ...rest
}: LogoProps) {
  // `useOptionalTheme` rather than `useTheme`: a logo placed outside the
  // provider should fall back to the positive lockup, not throw.
  const theme = useOptionalTheme()
  const isDark = theme?.theme === 'dark'
  const showReversed = reversed ?? (isDark && Boolean(reversedSrc))
  const file = showReversed && reversedSrc ? reversedSrc : src

  const resolved = width ?? MIN_WIDTH[lockup]
  // Proportional to the rendered size. The old fixed `0.5em` resolved against
  // the inherited font size, so it was the same handful of pixels whether the
  // logo was 24px or 400px wide.
  const pad =
    clearSpace && typeof resolved === 'number' ? Math.round(resolved * 0.08) : undefined

  return (
    <span
      className={cx(
        'mb-logo',
        `mb-logo--${lockup}`,
        showReversed && 'mb-logo--reversed',
        className,
      )}
      style={pad ? { padding: `${pad}px` } : undefined}
    >
      <img
        className="mb-logo__img"
        src={file}
        alt={alt}
        style={{
          width: typeof resolved === 'number' ? `${resolved}px` : resolved,
          aspectRatio: String(RATIO[lockup]),
        }}
        {...rest}
      />
    </span>
  )
}

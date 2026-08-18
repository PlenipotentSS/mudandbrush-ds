import { type CSSProperties, type ElementType, type ReactNode } from 'react'
import { cx } from '../../utils/cx'

export interface HeadingProps {
  children?: ReactNode
  /** Semantic level. Also picks the default size. @default 2 */
  level?: 1 | 2 | 3 | 4
  /** Override the size without changing the heading level. */
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  /**
   * Uppercase at the brand's +0.14em tracking — the "display caps" treatment
   * that echoes the logo's wordmark. Use it sparingly, for section openers.
   * @default false
   */
  caps?: boolean
  /** @default false */
  italic?: boolean
  /** `mud` is clay, `brush` is glaze. @default 'ink' */
  tone?: 'ink' | 'soft' | 'mud' | 'brush' | 'on-ink'
  align?: 'start' | 'center' | 'end'
  as?: ElementType
  className?: string
  style?: CSSProperties
}

const SIZE_FOR_LEVEL = { 1: 'xl', 2: 'lg', 3: 'md', 4: 'sm' } as const

/**
 * A headline, set in Playfair Display — the closest web match to the logo's
 * serif, and the only face the brand uses for display type.
 */
export function Heading({
  children,
  level = 2,
  size,
  caps = false,
  italic = false,
  tone = 'ink',
  align,
  as,
  className,
  style,
}: HeadingProps) {
  const Tag = (as ?? (`h${level}` as ElementType)) as ElementType
  return (
    <Tag
      className={cx(
        'mb-heading',
        `mb-heading--${size ?? SIZE_FOR_LEVEL[level]}`,
        `mb-heading--${tone}`,
        caps && 'mb-heading--caps',
        italic && 'mb-heading--italic',
        align && `mb-heading--${align}`,
        className,
      )}
      style={style}
    >
      {children}
    </Tag>
  )
}

import { type CSSProperties, type ElementType, type ReactNode } from 'react'
import { cx } from '../../utils/cx'

export interface TextProps {
  children?: ReactNode
  /** @default 'body' */
  size?: 'xs' | 'sm' | 'base' | 'body' | 'lg'
  /** `mud` is clay, `brush` is glaze. @default 'ink' */
  tone?: 'ink' | 'soft' | 'faint' | 'mud' | 'brush' | 'on-ink'
  /**
   * `body` is Newsreader, the default for prose. `display` is Playfair, for
   * prices and pull quotes. `label` is Mulish, for meta lines and specs.
   * There is no monospace in this brand.
   * @default 'body'
   */
  font?: 'body' | 'display' | 'label'
  /** @default false */
  italic?: boolean
  /** Constrain to a comfortable reading measure. @default false */
  measure?: boolean
  align?: 'start' | 'center' | 'end'
  as?: ElementType
  className?: string
  style?: CSSProperties
}

const FONT_CLASS = {
  body: 'mb-text--body-font',
  display: 'mb-text--display',
  label: 'mb-text--label',
} as const

/**
 * Body copy, set in Newsreader at 17px / 1.55.
 */
export function Text({
  children,
  size = 'body',
  tone = 'ink',
  font = 'body',
  italic = false,
  measure = false,
  align,
  as: Tag = 'p',
  className,
  style,
}: TextProps) {
  return (
    <Tag
      className={cx(
        'mb-text',
        `mb-text--${size}`,
        `mb-text--${tone}`,
        FONT_CLASS[font],
        italic && 'mb-text--italic',
        measure && 'mb-text--measure',
        align && `mb-text--${align}`,
        className,
      )}
      style={style}
    >
      {children}
    </Tag>
  )
}

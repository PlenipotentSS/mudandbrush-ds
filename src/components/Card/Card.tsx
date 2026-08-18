import { type ElementType, type ReactNode } from 'react'
import { cx } from '../../utils/cx'

export interface CardProps {
  children?: ReactNode
  /**
   * `plain` is white with a hairline — the brand's default panel.
   * `oat` is the warm paper surface. `ink` is the dark bar used for footers
   * and vouchers; its contents should use the `on-ink` tones.
   * @default 'plain'
   */
  variant?: 'plain' | 'oat' | 'ink' | 'raised'
  /** Step on the space scale. @default 5 */
  padding?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8
  /** Softness of the corners. @default 'md' */
  radius?: 'sm' | 'md' | 'lg'
  /** Lift on hover — only for cards that are themselves links. @default false */
  interactive?: boolean
  as?: ElementType
  className?: string
}

/**
 * A panel. The brand leans on hairline borders rather than heavy shadow, so
 * `plain` is usually the right choice; `raised` is for genuinely floating UI.
 */
export function Card({
  children,
  variant = 'plain',
  padding = 5,
  radius = 'md',
  interactive = false,
  as: Tag = 'div',
  className,
}: CardProps) {
  return (
    <Tag
      className={cx(
        'mb-card',
        `mb-card--${variant}`,
        `mb-card--pad-${padding}`,
        `mb-card--radius-${radius}`,
        interactive && 'mb-card--interactive',
        className,
      )}
    >
      {children}
    </Tag>
  )
}

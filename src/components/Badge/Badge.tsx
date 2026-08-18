import { type ReactNode } from 'react'
import { cx } from '../../utils/cx'

export interface BadgeProps {
  children?: ReactNode
  /** `mud` is clay, `brush` is glaze. @default 'mud' */
  tone?: 'mud' | 'brush' | 'ink' | 'sage' | 'success' | 'warning' | 'danger'
  /** @default 'soft' */
  variant?: 'soft' | 'solid' | 'outline'
  /** @default 'md' */
  size?: 'sm' | 'md'
  className?: string
}

/**
 * A status marker. Uppercase Mulish in a pill, like the rest of the brand's
 * label vocabulary.
 */
export function Badge({
  children,
  tone = 'mud',
  variant = 'soft',
  size = 'md',
  className,
}: BadgeProps) {
  return (
    <span
      className={cx('mb-badge', `mb-badge--${tone}`, `mb-badge--${variant}`, `mb-badge--${size}`, className)}
    >
      {children}
    </span>
  )
}

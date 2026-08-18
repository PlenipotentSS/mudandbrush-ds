import { type ReactNode } from 'react'
import { cx } from '../../utils/cx'

export interface ChipProps {
  children?: ReactNode
  /** @default 'outline' */
  variant?: 'outline' | 'soft'
  /** @default 'ink' */
  tone?: 'ink' | 'sage' | 'mud' | 'brush'
  /** @default 'md' */
  size?: 'sm' | 'md'
  className?: string
}

/**
 * A small pill of specification — duration, price, prerequisite. The guide
 * uses these in a row beneath a class title: "2 HRS", "NO EXPERIENCE".
 *
 * Not interactive. For something clickable use a `<Button size="sm">`.
 */
export function Chip({
  children,
  variant = 'outline',
  tone = 'ink',
  size = 'md',
  className,
}: ChipProps) {
  return (
    <span
      className={cx('mb-chip', `mb-chip--${variant}`, `mb-chip--${tone}`, `mb-chip--${size}`, className)}
    >
      {children}
    </span>
  )
}

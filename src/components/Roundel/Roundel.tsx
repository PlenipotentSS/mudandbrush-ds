import { type ReactNode } from 'react'
import { cx } from '../../utils/cx'

export interface RoundelProps {
  children?: ReactNode
  /** @default 'outline' */
  variant?: 'outline' | 'mud' | 'brush' | 'ink'
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg'
  /** Accessible label. Set it when the roundel carries meaning, not decoration. */
  label?: string
  className?: string
}

/**
 * The circular sticker from the brand's label sheet — a mark, monogram, or
 * ampersand in a filled or outlined circle.
 */
export function Roundel({
  children,
  variant = 'outline',
  size = 'md',
  label,
  className,
}: RoundelProps) {
  return (
    <span
      className={cx('mb-roundel', `mb-roundel--${variant}`, `mb-roundel--${size}`, className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {children}
    </span>
  )
}

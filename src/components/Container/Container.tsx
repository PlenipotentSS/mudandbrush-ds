import { type ElementType, type ReactNode } from 'react'
import { cx } from '../../utils/cx'

export interface ContainerProps {
  children?: ReactNode
  /** `measure` is the reading column; `wide` is for layouts. @default 'wide' */
  width?: 'measure' | 'wide' | 'full'
  /** Fluid page padding, as on the landing page. @default true */
  padded?: boolean
  /** @default true */
  center?: boolean
  as?: ElementType
  className?: string
}

/**
 * Constrains content to a comfortable width and supplies the page gutter.
 */
export function Container({
  children,
  width = 'wide',
  padded = true,
  center = true,
  as: Tag = 'div',
  className,
}: ContainerProps) {
  return (
    <Tag
      className={cx(
        'mb-container',
        `mb-container--${width}`,
        padded && 'mb-container--padded',
        center && 'mb-container--center',
        className,
      )}
    >
      {children}
    </Tag>
  )
}

import { type CSSProperties, type ElementType, type ReactNode } from 'react'
import { cx } from '../../utils/cx'

export type Space = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

export interface StackProps {
  children?: ReactNode
  /** @default 'column' */
  direction?: 'row' | 'column'
  /** Step on the space scale. @default 4 */
  gap?: Space
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
  justify?: 'start' | 'center' | 'end' | 'between'
  /** @default false */
  wrap?: boolean
  as?: ElementType
  className?: string
  style?: CSSProperties
}

/**
 * Flex layout on the space scale. The workhorse for arranging anything.
 */
export function Stack({
  children,
  direction = 'column',
  gap = 4,
  align,
  justify,
  wrap = false,
  as: Tag = 'div',
  className,
  style,
}: StackProps) {
  return (
    <Tag
      className={cx(
        'mb-stack',
        `mb-stack--${direction}`,
        `mb-stack--gap-${gap}`,
        align && `mb-stack--align-${align}`,
        justify && `mb-stack--justify-${justify}`,
        wrap && 'mb-stack--wrap',
        className,
      )}
      style={style}
    >
      {children}
    </Tag>
  )
}

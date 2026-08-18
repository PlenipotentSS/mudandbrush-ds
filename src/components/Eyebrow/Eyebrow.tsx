import { type ElementType, type ReactNode } from 'react'
import { cx } from '../../utils/cx'

export interface EyebrowProps {
  children?: ReactNode
  /**
   * `mud` (clay) and `brush` (glaze) name which side of the studio something
   * belongs to — the pattern the guide uses above every class title.
   * @default 'sage'
   */
  tone?: 'mud' | 'brush' | 'sage' | 'ink' | 'on-ink'
  /** @default 'md' */
  size?: 'sm' | 'md'
  as?: ElementType
  className?: string
}

/**
 * A small uppercase label, Mulish 700 at the brand's +0.14em tracking. Used to
 * name a section, or — with `tone="mud"` / `tone="brush"` — to mark which side
 * of the studio something belongs to.
 */
export function Eyebrow({
  children,
  tone = 'sage',
  size = 'md',
  as: Tag = 'p',
  className,
}: EyebrowProps) {
  return (
    <Tag
      className={cx(
        'mb-eyebrow',
        `mb-eyebrow--${tone}`,
        size === 'sm' && 'mb-eyebrow--sm',
        className,
      )}
    >
      {children}
    </Tag>
  )
}

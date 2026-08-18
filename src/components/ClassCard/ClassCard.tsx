import { type ReactNode } from 'react'
import { cx } from '../../utils/cx'
import { Chip } from '../Chip/Chip'
import { Eyebrow } from '../Eyebrow/Eyebrow'
import { Heading } from '../Heading/Heading'
import { Price } from '../Price/Price'
import { Text } from '../Text/Text'

export type StudioSide = 'mud' | 'brush' | 'both'

export interface ClassCardProps {
  /** Class name, e.g. "First Throws". */
  title: string
  /** Which side of the studio the class belongs to. @default 'mud' */
  side?: StudioSide
  /** Pre-formatted price, e.g. `"$65"`. */
  price?: string
  /** Renders "from" before the price, for walk-ins and variable pricing. @default false */
  priceFrom?: boolean
  /** One or two sentences. */
  description?: ReactNode
  /** Specs shown as chips: `['2 hrs', 'No experience']`. */
  meta?: string[]
  /** Renders the whole card as a link. */
  href?: string
  /** A call to action placed at the foot — usually a `<Button>`. */
  action?: ReactNode
  className?: string
}

const SIDE_LABEL: Record<StudioSide, string> = {
  mud: 'Mud',
  brush: 'Brush',
  both: 'Mud + Brush',
}

/**
 * A class listing, in the arrangement the guide specifies: the side label and
 * price on one line, the title in Playfair, a short description, then the
 * specs as chips.
 */
export function ClassCard({
  title,
  side = 'mud',
  price,
  priceFrom = false,
  description,
  meta,
  href,
  action,
  className,
}: ClassCardProps) {
  const Tag = href ? 'a' : 'div'
  // 'both' has no single colour, so it takes the neutral sage label.
  const tone = side === 'both' ? 'sage' : side

  return (
    <Tag
      {...(href ? { href } : {})}
      className={cx('mb-class-card', href && 'mb-class-card--link', className)}
    >
      <div className="mb-class-card__head">
        <Eyebrow tone={tone} size="sm" as="span">
          {SIDE_LABEL[side]}
        </Eyebrow>
        {price && <Price amount={price} from={priceFrom} size="sm" />}
      </div>

      <Heading level={3} size="md" className="mb-class-card__title">
        {title}
      </Heading>

      {description && (
        <Text size="base" tone="soft" className="mb-class-card__body">
          {description}
        </Text>
      )}

      {meta && meta.length > 0 && (
        <div className="mb-class-card__meta">
          {meta.map((item) => (
            <Chip key={item} size="sm" tone="sage">
              {item}
            </Chip>
          ))}
        </div>
      )}

      {action && <div className="mb-class-card__action">{action}</div>}
    </Tag>
  )
}

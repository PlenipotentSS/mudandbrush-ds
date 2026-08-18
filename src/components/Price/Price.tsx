import { cx } from '../../utils/cx'

export interface PriceProps {
  /** The amount, already formatted — e.g. `"$65"` or `"65"`. */
  amount: string
  /** Renders a quiet "from" before the amount, as the guide does for walk-ins. */
  from?: boolean
  /** A struck-through original price, for offers. */
  was?: string
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg'
  /** @default 'ink' */
  tone?: 'ink' | 'mud' | 'brush' | 'on-ink'
  className?: string
}

/**
 * A price, set in Playfair — the brand shows prices as display type, not as
 * UI text. Pass `amount` pre-formatted; this component does not do currency.
 */
export function Price({ amount, from = false, was, size = 'md', tone = 'ink', className }: PriceProps) {
  return (
    <span className={cx('mb-price', `mb-price--${size}`, `mb-price--${tone}`, className)}>
      {from && <span className="mb-price__from">from </span>}
      <span className="mb-price__amount">{amount}</span>
      {was && (
        <span className="mb-price__was">
          <span className="mb-visually-hidden">Was </span>
          {was}
        </span>
      )}
    </span>
  )
}

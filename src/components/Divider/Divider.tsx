import { cx } from '../../utils/cx'

export interface DividerProps {
  /** @default 'horizontal' */
  orientation?: 'horizontal' | 'vertical'
  /**
   * `rule` is a plain hairline. `ornament` draws the short sage rules that
   * flank a label — the treatment used either side of "Coming soon".
   * @default 'rule'
   */
  variant?: 'rule' | 'ornament'
  /** Optional label, centred in the rule. */
  label?: string
  className?: string
}

/**
 * A hairline separator, or an ornamental flanked label.
 */
export function Divider({
  orientation = 'horizontal',
  variant = 'rule',
  label,
  className,
}: DividerProps) {
  if (label) {
    return (
      <div
        className={cx('mb-divider', 'mb-divider--labelled', `mb-divider--${variant}`, className)}
        role="separator"
      >
        <span className="mb-divider__label">{label}</span>
      </div>
    )
  }

  return (
    <hr
      className={cx('mb-divider', `mb-divider--${orientation}`, `mb-divider--${variant}`, className)}
    />
  )
}

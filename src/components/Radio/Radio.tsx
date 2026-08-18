import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../../utils/cx'

export interface RadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'> {
  label?: ReactNode
  hint?: ReactNode
  className?: string
}

/**
 * A radio button. Group several under one `name`, inside a
 * `<Field label="…">` or a `<fieldset>` for the group label.
 */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { label, hint, className, disabled, ...rest },
  ref,
) {
  return (
    <label className={cx('mb-choice', 'mb-choice--radio', disabled && 'mb-choice--disabled', className)}>
      <input ref={ref} type="radio" className="mb-choice__input" disabled={disabled} {...rest} />
      <span className="mb-choice__box" aria-hidden="true" />
      {(label || hint) && (
        <span className="mb-choice__text">
          {label && <span className="mb-choice__label">{label}</span>}
          {hint && <span className="mb-choice__hint">{hint}</span>}
        </span>
      )}
    </label>
  )
})

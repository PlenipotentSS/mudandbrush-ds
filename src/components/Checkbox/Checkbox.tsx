import { forwardRef, useEffect, useRef, type InputHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../../utils/cx'

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'> {
  /** Text beside the box. */
  label?: ReactNode
  /** Secondary line under the label. */
  hint?: ReactNode
  /** Renders the mixed state. Does not change the underlying value. @default false */
  indeterminate?: boolean
  className?: string
}

/**
 * A checkbox with the sage tick. Pass `label` rather than wrapping in a
 * `<Field>` — the label belongs beside the box, not above it.
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, hint, indeterminate = false, className, disabled, ...rest },
  ref,
) {
  const inner = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (inner.current) inner.current.indeterminate = indeterminate
  }, [indeterminate])

  return (
    <label className={cx('mb-choice', disabled && 'mb-choice--disabled', className)}>
      <input
        ref={(node) => {
          inner.current = node
          if (typeof ref === 'function') ref(node)
          else if (ref) ref.current = node
        }}
        type="checkbox"
        className="mb-choice__input"
        disabled={disabled}
        {...rest}
      />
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

import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../../utils/cx'

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'className'> {
  label?: ReactNode
  hint?: ReactNode
  /** @default 'md' */
  size?: 'sm' | 'md'
  className?: string
}

/**
 * An on/off switch for settings that apply immediately. For anything that
 * needs submitting, use a `<Checkbox>` instead.
 */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { label, hint, size = 'md', className, disabled, ...rest },
  ref,
) {
  return (
    <label
      className={cx('mb-switch', `mb-switch--${size}`, disabled && 'mb-switch--disabled', className)}
    >
      <input
        ref={ref}
        type="checkbox"
        role="switch"
        className="mb-switch__input"
        disabled={disabled}
        {...rest}
      />
      <span className="mb-switch__track" aria-hidden="true">
        <span className="mb-switch__thumb" />
      </span>
      {(label || hint) && (
        <span className="mb-switch__text">
          {label && <span className="mb-switch__label">{label}</span>}
          {hint && <span className="mb-switch__hint">{hint}</span>}
        </span>
      )}
    </label>
  )
})

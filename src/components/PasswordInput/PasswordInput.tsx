import { forwardRef, useId, useState, type InputHTMLAttributes } from 'react'
import { cx } from '../../utils/cx'
import { useFieldContext } from '../Field/Field'

export interface PasswordInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'className'> {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg'
  /** Force the invalid styling outside a `<Field error>`. */
  invalid?: boolean
  /**
   * Offer a control that reveals the password. Turn it off for a confirmation
   * field, where revealing defeats the point of asking twice.
   * @default true
   */
  revealable?: boolean
  /**
   * Which credential this is, so password managers behave. Use
   * `'new-password'` on sign-up and change-password forms.
   * @default 'current-password'
   */
  autoComplete?: 'current-password' | 'new-password' | 'off'
  className?: string
}

/**
 * A password field with a reveal control.
 *
 * The toggle is a word rather than an eye glyph — the brand ships no icon set,
 * and "Show"/"Hide" is unambiguous where a crossed-out eye is not. It reports
 * state through `aria-pressed` and stays out of the tab order's way by sitting
 * immediately after the input.
 */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput(
    {
      size = 'md',
      invalid,
      revealable = true,
      autoComplete = 'current-password',
      className,
      id,
      disabled,
      required,
      ...rest
    },
    ref,
  ) {
    const field = useFieldContext()
    const [visible, setVisible] = useState(false)
    const hintId = useId()
    const isInvalid = invalid ?? field?.invalid ?? false
    const isDisabled = disabled ?? field?.disabled

    // Announce the change, or a screen-reader user gets no feedback that the
    // characters are now readable on screen.
    const describedBy = [rest['aria-describedby'] ?? field?.describedBy, hintId]
      .filter(Boolean)
      .join(' ')

    return (
      <div
        className={cx('mb-password', revealable && 'mb-password--revealable', className)}
      >
        <input
          ref={ref}
          type={visible ? 'text' : 'password'}
          id={id ?? field?.controlId}
          autoComplete={autoComplete}
          aria-describedby={describedBy || undefined}
          aria-invalid={isInvalid || undefined}
          disabled={isDisabled}
          required={required ?? field?.required}
          className={cx('mb-control', size !== 'md' && `mb-control--${size}`)}
          {...rest}
        />
        {revealable && (
          <button
            type="button"
            className="mb-password__toggle"
            onClick={() => setVisible((v) => !v)}
            aria-pressed={visible}
            disabled={isDisabled}
          >
            {visible ? 'Hide' : 'Show'}
          </button>
        )}
        {revealable && (
          <span className="mb-visually-hidden" id={hintId} aria-live="polite">
            {visible ? 'Password is showing' : 'Password is hidden'}
          </span>
        )}
      </div>
    )
  },
)

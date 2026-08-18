import { createContext, useContext, useId, type ReactNode } from 'react'
import { cx } from '../../utils/cx'

export interface FieldContextValue {
  /** id to put on the control */
  controlId: string
  /** ids of the hint and error text, for `aria-describedby` */
  describedBy?: string
  invalid: boolean
  required: boolean
  disabled: boolean
}

const FieldContext = createContext<FieldContextValue | null>(null)

/**
 * Read the surrounding `<Field>`. Returns `null` when a control is used
 * standalone, which is allowed — the control then wires up nothing.
 */
export function useFieldContext(): FieldContextValue | null {
  return useContext(FieldContext)
}

export interface FieldProps {
  /** The control — an `<Input>`, `<Textarea>`, `<Select>`, or your own. */
  children?: ReactNode
  label?: ReactNode
  /** Guidance shown under the label, before any error. */
  hint?: ReactNode
  /** When set, the field renders as invalid and the message replaces the hint. */
  error?: ReactNode
  /** @default false */
  required?: boolean
  /** @default false */
  disabled?: boolean
  className?: string
}

/**
 * Labels a form control and wires up `id`, `aria-describedby`, and
 * `aria-invalid` for whichever control it wraps. Prefer this over a bare
 * control — it is what keeps the form accessible.
 */
export function Field({
  children,
  label,
  hint,
  error,
  required = false,
  disabled = false,
  className,
}: FieldProps) {
  const base = useId()
  const controlId = `${base}-control`
  const hintId = `${base}-hint`
  const errorId = `${base}-error`
  const invalid = Boolean(error)

  const describedBy =
    [hint ? hintId : null, invalid ? errorId : null].filter(Boolean).join(' ') || undefined

  return (
    <FieldContext.Provider
      value={{ controlId, describedBy, invalid, required, disabled }}
    >
      <div
        className={cx('mb-field', invalid && 'mb-field--invalid', disabled && 'mb-field--disabled', className)}
      >
        {label && (
          <label className="mb-field__label" htmlFor={controlId}>
            {label}
            {required && (
              <span className="mb-field__required" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        {hint && (
          <p className="mb-field__hint" id={hintId}>
            {hint}
          </p>
        )}

        {children}

        {invalid && (
          <p className="mb-field__error" id={errorId}>
            {error}
          </p>
        )}
      </div>
    </FieldContext.Provider>
  )
}

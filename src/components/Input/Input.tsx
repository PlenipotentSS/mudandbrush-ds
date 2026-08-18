import { forwardRef, type InputHTMLAttributes } from 'react'
import { cx } from '../../utils/cx'
import { useFieldContext } from '../Field/Field'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'className'> {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg'
  /** Force the invalid styling outside a `<Field error>`. */
  invalid?: boolean
  className?: string
}

/**
 * A single-line text input. Inside a `<Field>` it picks up the label
 * association, description, and invalid state automatically.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { size = 'md', invalid, className, id, disabled, required, type = 'text', ...rest },
  ref,
) {
  const field = useFieldContext()
  const isInvalid = invalid ?? field?.invalid ?? false

  return (
    <input
      ref={ref}
      type={type}
      id={id ?? field?.controlId}
      aria-describedby={rest['aria-describedby'] ?? field?.describedBy}
      aria-invalid={isInvalid || undefined}
      disabled={disabled ?? field?.disabled}
      required={required ?? field?.required}
      className={cx('mb-control', size !== 'md' && `mb-control--${size}`, className)}
      {...rest}
    />
  )
})

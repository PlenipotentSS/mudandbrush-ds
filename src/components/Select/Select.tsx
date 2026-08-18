import { forwardRef, type ReactNode, type SelectHTMLAttributes } from 'react'
import { cx } from '../../utils/cx'
import { useFieldContext } from '../Field/Field'

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size' | 'className'> {
  children?: ReactNode
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg'
  /** Force the invalid styling outside a `<Field error>`. */
  invalid?: boolean
  /** Shown as a disabled first option when the value is empty. */
  placeholder?: string
  className?: string
}

/**
 * A native select, styled as the house control with a drawn sage chevron.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { children, size = 'md', invalid, placeholder, className, id, disabled, required, ...rest },
  ref,
) {
  const field = useFieldContext()
  const isInvalid = invalid ?? field?.invalid ?? false

  return (
    <div className={cx('mb-select', className)}>
      <select
        ref={ref}
        id={id ?? field?.controlId}
        aria-describedby={rest['aria-describedby'] ?? field?.describedBy}
        aria-invalid={isInvalid || undefined}
        disabled={disabled ?? field?.disabled}
        required={required ?? field?.required}
        className={cx('mb-control', 'mb-select__control', size !== 'md' && `mb-control--${size}`)}
        {...rest}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {children}
      </select>
      <span className="mb-select__chevron" aria-hidden="true" />
    </div>
  )
})

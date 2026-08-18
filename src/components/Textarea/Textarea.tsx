import { forwardRef, type TextareaHTMLAttributes } from 'react'
import { cx } from '../../utils/cx'
import { useFieldContext } from '../Field/Field'

export interface TextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'> {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg'
  /** Force the invalid styling outside a `<Field error>`. */
  invalid?: boolean
  className?: string
}

/**
 * A multi-line text input. Resizes vertically only.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { size = 'md', invalid, className, id, disabled, required, rows = 4, ...rest },
  ref,
) {
  const field = useFieldContext()
  const isInvalid = invalid ?? field?.invalid ?? false

  return (
    <textarea
      ref={ref}
      rows={rows}
      id={id ?? field?.controlId}
      aria-describedby={rest['aria-describedby'] ?? field?.describedBy}
      aria-invalid={isInvalid || undefined}
      disabled={disabled ?? field?.disabled}
      required={required ?? field?.required}
      className={cx('mb-control', 'mb-textarea', size !== 'md' && `mb-control--${size}`, className)}
      {...rest}
    />
  )
})

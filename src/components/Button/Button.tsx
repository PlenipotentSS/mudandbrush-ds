import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../../utils/cx'

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  children?: ReactNode
  /**
   * `primary` is the ink fill — the default call to action.
   * `mud` is clay, `brush` is glaze: use them when the action belongs to one
   * side of the studio. `outline` is the quiet alternative.
   * @default 'primary'
   */
  variant?: 'primary' | 'mud' | 'brush' | 'outline' | 'ghost' | 'danger'
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg'
  /**
   * Appends the trailing arrow the brand's voice asks for on calls to action.
   * @default false
   */
  arrow?: boolean
  /** Stretch to the width of the container. @default false */
  fullWidth?: boolean
  /** Shows a spinner and blocks interaction. @default false */
  loading?: boolean
  className?: string
}

/**
 * A button. Pill-shaped, uppercase Mulish at the brand's +0.14em tracking.
 * Set `arrow` on calls to action — the guide's voice ends them with an arrow.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    arrow = false,
    fullWidth = false,
    loading = false,
    className,
    disabled,
    type = 'button',
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(
        'mb-button',
        `mb-button--${variant}`,
        `mb-button--${size}`,
        fullWidth && 'mb-button--full',
        loading && 'mb-button--loading',
        className,
      )}
      {...rest}
    >
      {loading && <span className="mb-button__spinner" aria-hidden="true" />}
      <span className="mb-button__label">{children}</span>
      {arrow && !loading && (
        <span className="mb-button__arrow" aria-hidden="true">
          &rarr;
        </span>
      )}
    </button>
  )
})

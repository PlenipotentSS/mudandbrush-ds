import { type ReactNode } from 'react'
import { cx } from '../../utils/cx'

export interface AlertProps {
  children?: ReactNode
  /** @default 'info' */
  tone?: 'info' | 'success' | 'warning' | 'danger'
  /** Short bold line above the body. */
  title?: ReactNode
  /** Renders a dismiss control and calls this when it is pressed. */
  onDismiss?: () => void
  /** Accessible name for the dismiss control. @default 'Dismiss' */
  dismissLabel?: string
  className?: string
}

const ROLE_FOR_TONE = {
  info: 'status',
  success: 'status',
  warning: 'status',
  danger: 'alert',
} as const

/**
 * A message about the state of things. `danger` announces assertively; the
 * other tones announce politely.
 */
export function Alert({
  children,
  tone = 'info',
  title,
  onDismiss,
  dismissLabel = 'Dismiss',
  className,
}: AlertProps) {
  return (
    <div className={cx('mb-alert', `mb-alert--${tone}`, className)} role={ROLE_FOR_TONE[tone]}>
      <span className="mb-alert__spine" aria-hidden="true" />
      <div className="mb-alert__body">
        {title && <p className="mb-alert__title">{title}</p>}
        {children && <div className="mb-alert__text">{children}</div>}
      </div>
      {onDismiss && (
        <button type="button" className="mb-alert__dismiss" onClick={onDismiss} aria-label={dismissLabel}>
          <span aria-hidden="true">&times;</span>
        </button>
      )}
    </div>
  )
}

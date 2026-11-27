import type { ButtonHTMLAttributes } from 'react'

import styles from './Button.module.css'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Shows three pulsing pips, keeps the width and marks the button busy. The button stays focusable but ignores clicks. */
  loading?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  children,
  onClick,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = [
    styles.button,
    variant !== 'primary' && styles[variant],
    size !== 'md' && styles[size],
    className,
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <button
      {...rest}
      aria-busy={loading || undefined}
      className={classes}
      onClick={loading ? (event) => event.preventDefault() : onClick}
      type={type}
    >
      <span className={styles.label}>{children}</span>
      {loading && (
        <span aria-hidden="true" className={styles.pips}>
          <span />
          <span />
          <span />
        </span>
      )}
    </button>
  )
}

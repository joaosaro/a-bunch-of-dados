import type { ElementType, ReactNode } from 'react'

import type { TypeRole } from '@/lib/brand/tokens'

import styles from './Text.module.css'

type TextProps = {
  /** A named type role from the tokens: display, heading-1…4, body-lg, body, label, caption, overline, code. */
  variant?: TypeRole
  /** The element to render. Defaults to a sensible element for the role. */
  as?: ElementType
  tone?: 'default' | 'muted' | 'brand'
  /** Balance line lengths, for headings. */
  balance?: boolean
  className?: string
  children: ReactNode
}

const DEFAULT_ELEMENT: Record<TypeRole, ElementType> = {
  display: 'h1',
  'heading-1': 'h1',
  'heading-2': 'h2',
  'heading-3': 'h3',
  'heading-4': 'h4',
  'body-lg': 'p',
  body: 'p',
  label: 'span',
  caption: 'span',
  overline: 'span',
  code: 'code',
}

export function Text({
  variant = 'body',
  as,
  tone = 'default',
  balance,
  className,
  children,
}: TextProps) {
  const Element = as ?? DEFAULT_ELEMENT[variant]
  const classes = [
    styles.text,
    styles[variant],
    tone !== 'default' && styles[tone],
    balance && styles.balance,
    className,
  ]
    .filter(Boolean)
    .join(' ')
  return <Element className={classes}>{children}</Element>
}

type HeadingProps = Omit<TextProps, 'variant' | 'as'> & { level: 1 | 2 | 3 | 4; display?: boolean }

/** A heading whose visual size follows its level, unless `display` asks for the largest role. */
export function Heading({ level, display = false, balance = true, ...rest }: HeadingProps) {
  return (
    <Text
      {...rest}
      as={`h${level}`}
      balance={balance}
      variant={display ? 'display' : `heading-${level}`}
    />
  )
}

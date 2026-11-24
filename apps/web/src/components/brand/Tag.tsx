import type { ReactNode } from 'react'

import styles from './Tag.module.css'

export type TagTone = 'neutral' | 'brand' | 'outlier'

type TagProps = {
  tone?: TagTone
  children: ReactNode
  className?: string
}

/** A small label for categories and states. `outlier` marks the value that breaks the pattern, with the brand's coral dot. */
export function Tag({ tone = 'neutral', children, className }: TagProps) {
  return (
    <span className={[styles.tag, styles[tone], className].filter(Boolean).join(' ')}>
      {tone === 'outlier' && <span aria-hidden="true" className={styles.dot} />}
      {children}
    </span>
  )
}

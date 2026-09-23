import type { ReactNode } from 'react'

import styles from './ChartContainer.module.css'

type ChartContainerProps = {
  children: ReactNode
  caption?: ReactNode
  compact?: boolean
  controls?: ReactNode
  description?: string
  title?: string
}

export function ChartContainer({
  children,
  caption,
  compact = false,
  controls,
  description,
  title,
}: ChartContainerProps) {
  const className = compact ? `${styles.frame} ${styles.compact}` : styles.frame

  return (
    <figure className={className}>
      {title ? (
        <header className={styles.heading}>
          <h2>{title}</h2>
          {description ? <p>{description}</p> : null}
        </header>
      ) : null}
      {controls ? <div className={styles.controls}>{controls}</div> : null}
      <div className={styles.content}>{children}</div>
      {caption ? <figcaption className={styles.caption}>{caption}</figcaption> : null}
    </figure>
  )
}


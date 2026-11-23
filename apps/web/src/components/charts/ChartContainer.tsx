import type { ReactNode } from 'react'

import styles from './ChartContainer.module.css'

type ChartContainerProps = {
  children: ReactNode
  caption?: ReactNode
  controls?: ReactNode
  description?: string
  title?: string
}

export function ChartContainer({
  children,
  caption,
  controls,
  description,
  title,
}: ChartContainerProps) {
  return (
    <figure className={styles.frame}>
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


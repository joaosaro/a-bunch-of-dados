import type { ReactNode } from 'react'

import styles from '@/app/(public)/page.module.css'
import type { Post } from '@/lib/article/post'

import { AiByline } from './AiByline'

type SourceListProps = {
  sources: ReadonlyArray<{ label: string; url: string }>
  /** Quem escreveu e quem reviu, quando o artigo foi feito sobretudo por IA. */
  byline?: Post['byline']
  children?: ReactNode
}

export function SourceList({ sources, byline, children }: SourceListProps) {
  return (
    <section className={styles.sources} aria-labelledby="sources-title">
      <h2 id="sources-title">Fontes</h2>
      <ul>
        {sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} rel="noreferrer" target="_blank">
              {source.label}
            </a>
          </li>
        ))}
      </ul>
      {children}
      {byline ? <AiByline byline={byline} /> : null}
    </section>
  )
}

'use client'

import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'
import type { ReactNode } from 'react'

import styles from '@/app/(public)/page.module.css'

import { ReadingProgress } from './ReadingProgress'
import { ReadingTime } from './ReadingTime'
import { SectionLinks } from './SectionLinks'

export type ArticleHeader = {
  category: string
  date: string
  title: string
  summary: string
  dataPeriod: string
  narrow?: boolean
}

// Wraps every article route: the active segment picks its header, the page renders only the body.
export function ArticleShell({ headers, children }: { headers: Record<string, ArticleHeader>; children: ReactNode }) {
  const segment = useSelectedLayoutSegment()
  const header = segment ? headers[segment] : undefined

  return (
    <main className={styles.page}>
      {/* Keyed by segment so client navigation between articles remounts the reading tools. */}
      <article
        key={segment}
        className={header?.narrow ? styles.simplePage : `${styles.simplePage} ${styles.wageArticle}`}
      >
        <ReadingProgress />
        <SectionLinks />
        <Link href="/">Voltar ao início</Link>
        {header ? (
          <>
            <p className={styles.meta}>
              <span>{header.category}</span>
              <span>{header.date}</span>
              <ReadingTime />
            </p>
            <h1>{header.title}</h1>
            <p>{header.summary}</p>
            <dl className={styles.facts}>
              <div>
                <dt>Período</dt>
                <dd>{header.dataPeriod}</dd>
              </div>
            </dl>
          </>
        ) : null}
        {children}
      </article>
    </main>
  )
}

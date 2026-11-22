'use client'

import Link from 'next/link'
import { useSelectedLayoutSegments } from 'next/navigation'
import type { ReactNode } from 'react'

import styles from '@/app/(public)/page.module.css'
import { ARTICLE_TAB_LABELS, articleTabHref, type ArticleTab } from '@/lib/article/tabs'

import { ReadingProgress } from './ReadingProgress'
import { ReadingTime } from './ReadingTime'
import { SectionLinks } from './SectionLinks'
import { useScrollToTopOnArrival } from './useScrollToTopOnArrival'

export type ArticleHeader = {
  category: string
  date: string
  title: string
  summary: string
  dataPeriod: string
  slug: string
  tabs: readonly ArticleTab[]
  narrow?: boolean
}

// Wraps every article route: the active segment picks its header, the page renders only the body.
export function ArticleShell({ headers, children }: { headers: Record<string, ArticleHeader>; children: ReactNode }) {
  const [segment, tabSegment] = useSelectedLayoutSegments()
  const header = segment ? headers[segment] : undefined
  const activeTab = header?.tabs.find((tab) => tab === tabSegment)
  const isStory = activeTab === undefined

  useScrollToTopOnArrival(segment)

  return (
    <main className={styles.page}>
      {/* Keyed by route so client navigation between articles and tabs remounts the reading tools. */}
      <article
        key={`${segment}/${activeTab ?? ''}`}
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
              {isStory ? <ReadingTime /> : null}
            </p>
            <h1>{header.title}</h1>
            <p>{header.summary}</p>
            <dl className={styles.facts}>
              <div>
                <dt>Período</dt>
                <dd>{header.dataPeriod}</dd>
              </div>
            </dl>
            {header.tabs.length > 0 ? (
              <nav aria-label="Partes do artigo" className={styles.articleTabs}>
                {[undefined, ...header.tabs].map((tab) => (
                  <Link
                    aria-current={tab === activeTab ? 'page' : undefined}
                    href={articleTabHref(header.slug, tab)}
                    key={tab ?? 'artigo'}
                  >
                    {ARTICLE_TAB_LABELS[tab ?? 'artigo']}
                  </Link>
                ))}
              </nav>
            ) : null}
          </>
        ) : null}
        {children}
        {header && isStory && header.tabs.length > 0 ? (
          <aside aria-labelledby="verify-title" className={styles.verifyBox}>
            <h2 id="verify-title">Verificar este artigo</h2>
            <ul>
              {header.tabs.map((tab) => (
                <li key={tab}>
                  <Link href={articleTabHref(header.slug, tab)}>{ARTICLE_TAB_LABELS[tab]}</Link>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
      </article>
    </main>
  )
}

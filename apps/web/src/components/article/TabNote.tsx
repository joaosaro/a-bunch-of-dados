import Link from 'next/link'
import type { ReactNode } from 'react'

import styles from '@/app/(public)/page.module.css'
import { ARTICLE_TAB_LABELS, articleTabHref, type ArticleTab } from '@/lib/article/tabs'

// Leaves a pointer where heavier detail moved to one of the article's tabs.
export function TabNote({
  slug,
  tab,
  hash,
  children,
}: {
  slug: string
  tab: ArticleTab
  hash?: string
  children: ReactNode
}) {
  return (
    <p className={styles.tabNote}>
      {children}{' '}
      <Link href={articleTabHref(slug, tab, hash)}>Ver em «{ARTICLE_TAB_LABELS[tab]}»</Link>
    </p>
  )
}

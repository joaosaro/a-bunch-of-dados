import type { ReactNode } from 'react'

import { ArticleShell, type ArticleHeader } from '@/components/article/ArticleShell'

import { allPosts } from '../content'

// Only the header fields cross into the client shell, keyed by route segment.
const headers: Record<string, ArticleHeader> = Object.fromEntries(
  allPosts.map((post) => [
    post.slug.split('/').at(-1),
    {
      category: post.category,
      date: post.date,
      title: post.title,
      summary: post.summary,
      dataPeriod: post.dataPeriod,
      slug: post.slug,
      tabs: 'tabs' in post ? post.tabs : [],
      narrow: 'narrow' in post ? post.narrow : undefined,
    },
  ]),
)

export default function PublicacoesLayout({ children }: { children: ReactNode }) {
  return <ArticleShell headers={headers}>{children}</ArticleShell>
}

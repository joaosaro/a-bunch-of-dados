import type { ReactNode } from 'react'

import { ArticleEnd } from '@/components/article/ArticleEnd'
import { ArticleShell, type ArticleHeader } from '@/components/article/ArticleShell'
import { SiteShell } from '@/components/home/SiteChrome'
import { moreInCategory, seriesNav } from '@/lib/catalog/article-nav'

import { allPosts, playlists, postBySlug, seriesTitleOf, shellData } from '../content'

const segmentOf = (slug: string) => slug.split('/').at(-1)!

// Only the header fields cross into the client shell, keyed by route segment.
const headers: Record<string, ArticleHeader> = Object.fromEntries(
  allPosts.map((post) => [
    segmentOf(post.slug),
    {
      category: post.category,
      date: post.date,
      title: post.title,
      summary: post.summary,
      dataPeriod: post.dataPeriod,
      slug: post.slug,
      tabs: post.tabs ?? [],
      narrow: post.narrow,
      series: seriesNav(post, playlists, allPosts),
      // Cópia simples: `caption` é um getter nalgumas ilustrações (usa números calculados) e só objetos simples passam para o cliente.
      image: { ...post.image },
    },
  ]),
)

// The end of each article (the series, more of its category) is drawn here on the server, one per article.
const endings: Record<string, ReactNode> = Object.fromEntries(
  allPosts.map((post) => {
    const series = seriesNav(post, playlists, allPosts)
    return [
      segmentOf(post.slug),
      <ArticleEnd
        key={post.slug}
        more={moreInCategory(post, allPosts)}
        neighbours={{
          previous: series?.previous && postBySlug(series.previous.slug),
          next: series?.next && postBySlug(series.next.slug),
        }}
        post={post}
        series={series}
        seriesTitleOf={seriesTitleOf}
      />,
    ]
  }),
)

export default function PublicacoesLayout({ children }: { children: ReactNode }) {
  return (
    <SiteShell active="categorias" chips={false} {...shellData}>
      <ArticleShell endings={endings} headers={headers}>
        {children}
      </ArticleShell>
    </SiteShell>
  )
}

import type { Metadata } from 'next'

import { ARTICLE_TAB_LABELS, articleTabHref, type ArticleTab } from '@/lib/article/tabs'

export const siteName = 'A Bunch of Dados'
export const siteDescription =
  'Uma publicação visual portuguesa para descobrir o mundo através de dados.'

// Share images come from each route's opengraph-image file, which Next adds to both
// og:image and (via fallback) the X/Twitter card, so they are not repeated here.
export function shareMetadata({
  title,
  description,
  path,
  type = 'website',
}: {
  title: string
  description: string
  path?: string
  type?: 'website' | 'article'
}): Metadata {
  return {
    title,
    description,
    ...(path ? { alternates: { canonical: path } } : {}),
    openGraph: {
      title,
      description,
      ...(path ? { url: path } : {}),
      siteName,
      locale: 'pt_PT',
      type,
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export function articleMetadata(post: { title: string; summary: string; slug: string }): Metadata {
  return shareMetadata({
    title: post.title,
    description: post.summary,
    path: post.slug,
    type: 'article',
  })
}

export function articleTabMetadata(
  post: { title: string; summary: string; slug: string },
  tab: ArticleTab,
): Metadata {
  return shareMetadata({
    title: `${ARTICLE_TAB_LABELS[tab]} · ${post.title}`,
    description: post.summary,
    path: articleTabHref(post.slug, tab),
    type: 'article',
  })
}

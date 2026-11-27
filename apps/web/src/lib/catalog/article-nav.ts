import type { CatalogPost, Playlist } from './catalog'
import { isoDate } from './catalog'

export type SeriesPart = { part: number; slug: string; title: string }

/** Onde um artigo está na sua série: todas as partes, a atual e as vizinhas. */
export type SeriesNav = {
  slug: string
  title: string
  part: number
  parts: SeriesPart[]
  previous?: SeriesPart
  next?: SeriesPart
}

/** A navegação da série de um artigo, ou nada se não fizer parte de nenhuma. */
export function seriesNav(
  post: CatalogPost,
  playlists: readonly Playlist[],
  posts: readonly CatalogPost[],
): SeriesNav | undefined {
  if (!post.series) {
    return undefined
  }
  const playlist = playlists.find(
    (item) => item.kind === 'serie' && item.slug === post.series!.slug,
  )
  if (!playlist) {
    return undefined
  }

  const bySlug = new Map(posts.map((item) => [item.slug, item]))
  const parts = playlist.postSlugs.map((slug): SeriesPart => ({
    part: bySlug.get(slug)!.series!.part,
    slug,
    title: bySlug.get(slug)!.title,
  }))
  const index = parts.findIndex((item) => item.slug === post.slug)

  return {
    slug: playlist.slug,
    title: playlist.title,
    part: post.series.part,
    parts,
    previous: parts[index - 1],
    next: parts[index + 1],
  }
}

/** Outros artigos da mesma categoria, do mais recente para o mais antigo, sem o próprio nem as partes da sua série (essas já têm o seu bloco). */
export function moreInCategory<T extends CatalogPost>(
  post: CatalogPost,
  posts: readonly T[],
  limit = 3,
): T[] {
  return posts
    .filter(
      (other) =>
        other.slug !== post.slug &&
        other.category === post.category &&
        !(post.series && other.series?.slug === post.series.slug),
    )
    .sort((a, b) => (isoDate(a) < isoDate(b) ? 1 : -1))
    .slice(0, limit)
}

import { categories, categoryByName, type CategoryName } from './categories'
import { daysBetween, parsePostDate } from './dates'

/** O que o catálogo precisa de saber de um artigo. `Post` cumpre isto. */
export type CatalogPost = {
  slug: string
  title: string
  category: CategoryName
  date: string
  series?: { slug: string; part: number }
}

/** Um artigo é «novo» se saiu na semana do artigo mais recente. Sem relógio: a primeira página é estática. */
export const NEW_WINDOW_DAYS = 7

export const isoDate = (post: Pick<CatalogPost, 'date'>) => parsePostDate(post.date)

/** Do mais recente para o mais antigo; datas iguais mantêm a ordem em que foram dadas. */
export function sortNewestFirst<T extends Pick<CatalogPost, 'date'>>(posts: readonly T[]): T[] {
  return posts
    .map((post, index) => ({ post, index, iso: isoDate(post) }))
    .sort((a, b) => b.iso.localeCompare(a.iso) || a.index - b.index)
    .map((entry) => entry.post)
}

export function isNew(post: Pick<CatalogPost, 'date'>, newest: Pick<CatalogPost, 'date'>) {
  return daysBetween(isoDate(post), isoDate(newest)) < NEW_WINDOW_DAYS
}

export function categoryCounts(posts: readonly CatalogPost[]) {
  return categories.map((category) => ({
    ...category,
    count: posts.filter((post) => post.category === category.name).length,
  }))
}

export type Playlist = {
  slug: string
  title: string
  kind: 'serie' | 'colecao'
  description: string
  /** Slugs dos artigos, na ordem de leitura (séries: por parte). */
  postSlugs: readonly string[]
}

export type SeriesInfo = { title: string; description: string }
export type CollectionInput = {
  slug: string
  title: string
  description: string
  postSlugs: readonly string[]
}

/**
 * Séries (derivadas de `post.series`, por ordem de parte) e coleções (escolhidas à mão), séries primeiro.
 * Falha alto se uma série não tiver descrição, repetir uma parte ou se uma coleção apontar para um artigo que não existe.
 */
export function buildPlaylists(
  posts: readonly CatalogPost[],
  seriesInfo: Readonly<Record<string, SeriesInfo>>,
  collections: readonly CollectionInput[],
): Playlist[] {
  const bySeries = new Map<string, CatalogPost[]>()
  for (const post of posts) {
    if (!post.series) {
      continue
    }
    bySeries.set(post.series.slug, [...(bySeries.get(post.series.slug) ?? []), post])
  }

  const series = [...bySeries].map(([slug, parts]): Playlist => {
    const info = seriesInfo[slug]
    if (!info) {
      throw new Error(`Série «${slug}» sem título e descrição`)
    }
    const sorted = [...parts].sort((a, b) => a.series!.part - b.series!.part)
    sorted.forEach((post, index) => {
      if (index > 0 && post.series!.part === sorted[index - 1]!.series!.part) {
        throw new Error(`Série «${slug}»: parte ${post.series!.part} repetida`)
      }
    })
    return { slug, kind: 'serie', ...info, postSlugs: sorted.map((post) => post.slug) }
  })

  const known = new Set(posts.map((post) => post.slug))
  const manual = collections.map((collection): Playlist => {
    for (const slug of collection.postSlugs) {
      if (!known.has(slug)) {
        throw new Error(`Coleção «${collection.slug}»: artigo «${slug}» não existe`)
      }
    }
    return { kind: 'colecao', ...collection }
  })

  return [...series, ...manual]
}

/** As categorias que uma lista de artigos atravessa, pela ordem das categorias do site. */
export function categoriesOf(posts: readonly CatalogPost[]) {
  const names = new Set(posts.map((post) => post.category))
  return categories.filter((category) => names.has(category.name))
}

export { categoryByName }

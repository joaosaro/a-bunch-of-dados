import type { CatalogPost } from './catalog'

/** Sem acentos e em minúsculas, para que «habitacao» encontre «Habitação». */
export const normalise = (text: string) =>
  text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

type Searchable = CatalogPost & { summary: string }

/**
 * Artigos que contêm todas as palavras da pesquisa no título, resumo, categoria ou nome da série.
 * Vêm primeiro os que têm mais palavras no título; com o mesmo número, mantém-se a ordem dada (do mais recente).
 */
export function searchPosts<T extends Searchable>(
  posts: readonly T[],
  query: string,
  seriesTitleOf: (post: T) => string | undefined = () => undefined,
): T[] {
  const terms = normalise(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) {
    return [...posts]
  }

  return posts
    .map((post, index) => {
      const title = normalise(post.title)
      const haystack = `${title} ${normalise(post.summary)} ${normalise(post.category)} ${normalise(seriesTitleOf(post) ?? '')}`
      return {
        post,
        index,
        matches: terms.every((term) => haystack.includes(term)),
        titleHits: terms.filter((term) => title.includes(term)).length,
      }
    })
    .filter((entry) => entry.matches)
    .sort((a, b) => b.titleHits - a.titleHits || a.index - b.index)
    .map((entry) => entry.post)
}

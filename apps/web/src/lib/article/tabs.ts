// Each article is its story plus optional tabs, one route each, so every tab can be linked and cited on its own.
export type ArticleTab = 'dados' | 'metodo'

export const ARTICLE_TAB_LABELS: Record<ArticleTab | 'artigo', string> = {
  artigo: 'Artigo',
  dados: 'Dados',
  metodo: 'Como fizemos isto',
}

export function articleTabHref(slug: string, tab?: ArticleTab, hash?: string) {
  return `${slug}${tab ? `/${tab}` : ''}${hash ? `#${hash}` : ''}`
}

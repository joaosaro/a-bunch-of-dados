import { categories, type Category, type CategoryName } from './categories'

/** O que o filtro precisa de saber de um artigo do destaque. */
type Filterable = { post: { category: CategoryName } }

/** O filtro escolhido: todos os artigos ou uma categoria. */
export type LeadFilter = 'tudo' | CategoryName

/** Uma «chip» do filtro: a categoria e quantos artigos tem na lista. */
export type LeadChip = { category: Category; count: number }

/**
 * As categorias que se podem escolher, pela ordem do site. Só entram as que têm artigos na lista,
 * salvo `includeEmpty` (para mostrar também as «em breve», cujo filtro dá uma lista vazia).
 */
export function leadChips(items: readonly Filterable[], includeEmpty = false): LeadChip[] {
  return categories
    .map((category) => ({
      category,
      count: items.filter((item) => item.post.category === category.name).length,
    }))
    .filter((chip) => includeEmpty || chip.count > 0)
}

/** Os artigos da categoria escolhida, pela mesma ordem (mais recente primeiro); «tudo» deixa a lista como está. */
export function filterLead<T extends Filterable>(items: readonly T[], filter: LeadFilter): T[] {
  return filter === 'tudo' ? [...items] : items.filter((item) => item.post.category === filter)
}

/**
 * O que se anuncia a quem usa um leitor de ecrã depois de filtrar: «3 artigos em Habitação.».
 * Em «tudo» não há número, porque a grelha mostra só os mais recentes (quantos, depende da largura).
 */
export function leadResultsText(count: number, filter: LeadFilter): string {
  if (filter === 'tudo') {
    return count === 0 ? 'Nenhum artigo.' : 'A mostrar os artigos mais recentes.'
  }
  const noun = count === 1 ? 'artigo' : 'artigos'
  return count === 0 ? `Nenhum artigo em ${filter}.` : `${count} ${noun} em ${filter}.`
}

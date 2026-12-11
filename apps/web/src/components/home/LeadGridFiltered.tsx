'use client'

import Link from 'next/link'
import { useState } from 'react'

import { categoryByName } from '@/lib/catalog/categories'
import { filterLead, leadChips, leadResultsText, type LeadFilter } from '@/lib/catalog/lead-filter'

import { categoryVars, DieFace } from './Die'
import { LEAD_GRID_LIMIT, LeadCard, type LeadGridItem, type LeadGridVariant } from './LeadGrid'
import styles from './LeadGrid.module.css'

/**
 * A grelha com «chips» de categoria por cima, à maneira do YouTube: «Tudo» e as categorias com artigos.
 * Filtra na hora, sem recarregar a página. Cada chip é um botão com `aria-pressed`; quem usa leitor de ecrã
 * ouve quantos artigos ficaram. Recebe mais artigos do que mostra (o filtro escolhe entre todos).
 */
export function LeadGridFiltered({
  items,
  variant = 'destaque',
  includeEmpty = false,
  limit = LEAD_GRID_LIMIT,
}: {
  items: readonly LeadGridItem[]
  variant?: LeadGridVariant
  /** Mostra também as categorias sem artigos (o filtro dá então a mensagem de lista vazia). */
  includeEmpty?: boolean
  limit?: number
}) {
  const [filter, setFilter] = useState<LeadFilter>('tudo')
  const chips = leadChips(items, includeEmpty)
  const shown = filterLead(items, filter)
  const category = filter === 'tudo' ? undefined : categoryByName(filter)

  return (
    <div className={styles.root}>
      <div aria-label="Filtrar por categoria" className={styles.chips} role="group">
        <button
          aria-pressed={filter === 'tudo'}
          className={styles.chip}
          onClick={() => setFilter('tudo')}
          type="button"
        >
          Tudo
        </button>
        {chips.map(({ category: chipCategory }) => (
          <button
            aria-pressed={filter === chipCategory.name}
            className={styles.chip}
            key={chipCategory.slug}
            onClick={() => setFilter(chipCategory.name)}
            style={categoryVars(chipCategory)}
            type="button"
          >
            <DieFace face={chipCategory.face} size={14} />
            {chipCategory.name}
          </button>
        ))}
      </div>
      <p aria-live="polite" className={styles.srOnly} role="status">
        {leadResultsText(shown.length, filter)}
      </p>

      {shown.length === 0 && category ? (
        <div className={styles.empty}>
          <p className={styles.emptyTitle}>Ainda não há artigos em {category.name}.</p>
          <p className={styles.emptyText}>
            Escolhe outra categoria ou volta a{' '}
            <button className={styles.emptyLink} onClick={() => setFilter('tudo')} type="button">
              ver tudo
            </button>
            .
          </p>
        </div>
      ) : (
        <ul className={styles.grid} data-variant={variant}>
          {shown.slice(0, limit).map((item, index) => (
            <li key={item.post.slug}>
              <LeadCard item={item} large={variant === 'destaque' && index === 0} />
            </li>
          ))}
        </ul>
      )}

      {category && shown.length > 0 ? (
        <p className={styles.more}>
          <Link href={`/categorias/${category.slug}`}>
            Ver a categoria {category.name} <span aria-hidden="true">→</span>
          </Link>
        </p>
      ) : null}
    </div>
  )
}

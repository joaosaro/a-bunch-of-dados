import Link from 'next/link'

import { isoDate } from '@/lib/catalog/catalog'
import { categoryByName } from '@/lib/catalog/categories'
import { shortDate } from '@/lib/catalog/dates'
import { formatReadingTime } from '@/lib/article/reading'

import { NewBadge } from './Cards'
import { categoryVars, DieFace } from './Die'
import { PostCover } from './PostCover'
import type { LeadItem } from './LeadThumbnails'
import styles from './LeadGrid.module.css'

/** Um artigo do destaque em grelha: o mesmo que o destaque atual, mais o tempo de leitura quando a página o souber. */
export type LeadGridItem = LeadItem & { readingMinutes?: number }

/**
 * `grelha`: cartões todos iguais. `destaque`: o primeiro cartão ocupa duas colunas (e duas filas, quando há espaço),
 * com título maior e resumo.
 */
export type LeadGridVariant = 'grelha' | 'destaque'

/** Quantos cartões entram na grelha; o CSS esconde os que não cabem em filas inteiras na largura disponível. */
export const LEAD_GRID_LIMIT = 9

/**
 * Cartão de artigo à maneira do YouTube: capa 16:9, título (no máximo duas linhas), «categoria · data · leitura» e selo «Novo».
 * O título é a única ligação; o cartão inteiro clica através dele, por isso a leitura é um só clique.
 */
export function LeadCard({ item, large = false }: { item: LeadGridItem; large?: boolean }) {
  const { post, isNew, seriesTitle, readingMinutes } = item
  const category = categoryByName(post.category)
  const iso = isoDate(post)

  return (
    <article className={large ? `${styles.card} ${styles.cardLarge}` : styles.card}>
      <div className={styles.cover}>
        <PostCover
          post={post}
          priority={large}
          sizes={
            large
              ? '(max-width: 719px) 100vw, (max-width: 1023px) 66vw, 590px'
              : '(max-width: 719px) 100vw, (max-width: 1023px) 33vw, 290px'
          }
        />
        {isNew ? <NewBadge /> : null}
      </div>
      <div className={styles.body}>
        {large && post.series && seriesTitle ? (
          <p className={styles.series}>
            Série {seriesTitle} · parte {post.series.part}
          </p>
        ) : null}
        <h2 className={styles.title}>
          <Link href={post.slug}>{post.title}</Link>
        </h2>
        {large ? <p className={styles.summary}>{post.summary}</p> : null}
        <p className={styles.meta}>
          <span className={styles.category} style={categoryVars(category)}>
            <DieFace face={category.face} size={14} />
            {category.name}
          </span>
          <span aria-hidden="true"> · </span>
          <time className={styles.nowrap} dateTime={iso}>
            {shortDate(iso)}
          </time>
          {readingMinutes ? (
            <>
              <span aria-hidden="true"> · </span>
              <span className={styles.nowrap}>{formatReadingTime(readingMinutes)}</span>
            </>
          ) : null}
        </p>
        {large && post.image.credit ? (
          <p className={styles.credit}>
            Foto de{' '}
            <a href={post.image.creditUrl} rel="noreferrer" target="_blank">
              {post.image.credit}
            </a>{' '}
            na{' '}
            <a href={post.image.photoUrl} rel="noreferrer" target="_blank">
              Unsplash
            </a>
          </p>
        ) : null}
      </div>
    </article>
  )
}

/**
 * A área principal da primeira página como grelha de ligações diretas. Corre no servidor (sem estado);
 * para o filtro por categoria, ver `LeadGridFiltered`. A grelha adapta-se à largura do próprio contentor
 * (4, 3, 2 e 1 colunas), não à do ecrã, porque na primeira página partilha a fila com a coluna lateral.
 */
export function LeadGrid({
  items,
  variant = 'grelha',
  limit = LEAD_GRID_LIMIT,
}: {
  items: readonly LeadGridItem[]
  variant?: LeadGridVariant
  limit?: number
}) {
  return (
    <div className={styles.root}>
      <ul className={styles.grid} data-variant={variant}>
        {items.slice(0, limit).map((item, index) => (
          <li key={item.post.slug}>
            <LeadCard item={item} large={variant === 'destaque' && index === 0} />
          </li>
        ))}
      </ul>
    </div>
  )
}

import Link from 'next/link'

import { PostCard, PostMeta } from '@/components/home/Cards'
import { DieShapes } from '@/components/home/Die'
import { PostCover } from '@/components/home/PostCover'
import type { Post } from '@/lib/article/post'
import type { SeriesNav } from '@/lib/catalog/article-nav'
import { categoryByName } from '@/lib/catalog/categories'

import styles from './ArticleEnd.module.css'

type Props = {
  post: Post
  series?: SeriesNav
  /** As partes vizinhas, já com os dados completos. */
  neighbours: { previous?: Post; next?: Post }
  more: readonly Post[]
  seriesTitleOf: (post: Post) => string | undefined
}

function NeighbourCard({ post, label }: { post: Post; label: string }) {
  return (
    <article className={styles.neighbour}>
      <div className={styles.neighbourCover}>
        <PostCover post={post} />
      </div>
      <div className={styles.neighbourText}>
        <p className={styles.neighbourLabel}>{label}</p>
        <h3>
          <Link href={post.slug}>{post.title}</Link>
        </h3>
        <PostMeta post={post} />
      </div>
    </article>
  )
}

/** O fim de um artigo: continuar a série e mais da categoria. Sem série, só o segundo bloco; sem nada, não desenha nada. */
export function ArticleEnd({ post, series, neighbours, more, seriesTitleOf }: Props) {
  const category = categoryByName(post.category)
  if (!series && more.length === 0) {
    return null
  }

  return (
    <div className={styles.end}>
      {series ? (
        <section aria-labelledby="serie-continua" className={styles.block}>
          <p className={styles.eyebrow}>Série {series.title}</p>
          <h2 className={styles.heading} id="serie-continua">
            Continua a ler a série
          </h2>
          <div className={styles.seriesGrid}>
            {neighbours.previous ? (
              <NeighbourCard
                label={`← Parte anterior · ${series.previous?.part}`}
                post={neighbours.previous}
              />
            ) : null}
            {neighbours.next ? (
              <NeighbourCard
                label={`Parte seguinte · ${series.next?.part} →`}
                post={neighbours.next}
              />
            ) : null}
            <Link className={styles.allCard} href={`/colecoes/${series.slug}`}>
              <svg
                aria-hidden="true"
                className={styles.allDie}
                focusable="false"
                viewBox="0 0 100 100"
              >
                <DieShapes face={category.face} strokeWidth={5} />
              </svg>
              <span className={styles.allLabel}>
                {series.parts.length}{' '}
                {series.parts.length === 1 ? 'parte publicada' : 'partes publicadas'}
              </span>
              <span className={styles.allTitle}>Ver a série completa</span>
              <span className={styles.allMeta}>
                {series.title}, parte a parte <span aria-hidden="true">→</span>
              </span>
            </Link>
          </div>
        </section>
      ) : null}

      {more.length > 0 ? (
        <section aria-labelledby="mais-categoria" className={styles.block}>
          <div className={styles.head}>
            <h2 className={styles.heading} id="mais-categoria">
              Mais em {category.name}
            </h2>
            <Link className={styles.link} href={`/categorias/${category.slug}`}>
              Ver a categoria <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className={styles.moreGrid}>
            {more.map((item) => (
              <li key={item.slug}>
                <PostCard post={item} seriesTitle={seriesTitleOf(item)} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}

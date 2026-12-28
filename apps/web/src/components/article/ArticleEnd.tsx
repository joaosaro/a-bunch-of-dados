import Link from 'next/link'

import { PostCard, PostMeta } from '@/components/home/Cards'
import { DieShapes } from '@/components/home/Die'
import { PostCover } from '@/components/home/PostCover'
import { InstagramIcon } from '@/components/social/InstagramIcon'
import type { Post } from '@/lib/article/post'
import type { SeriesNav } from '@/lib/catalog/article-nav'
import { categoryByName } from '@/lib/catalog/categories'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/social/instagram'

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

/** O fim de um artigo: continuar a série e mais da categoria. A ligação ao Instagram fecha sempre, mesmo sem os outros blocos. */
export function ArticleEnd({ post, series, neighbours, more, seriesTitleOf }: Props) {
  const category = categoryByName(post.category)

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

      <a className={styles.instagram} href={INSTAGRAM_URL} rel="noreferrer" target="_blank">
        <span className={styles.instagramIcon}>
          <InstagramIcon size={22} />
        </span>
        <span>
          Mais gráficos e curiosidades no Instagram{' '}
          <span className={styles.instagramHandle}>
            {INSTAGRAM_HANDLE} <span aria-hidden="true">→</span>
          </span>
          <span className={styles.srOnly}> (abre num novo separador)</span>
        </span>
      </a>
    </div>
  )
}

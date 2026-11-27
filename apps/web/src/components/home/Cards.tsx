import Link from 'next/link'

import type { Post } from '@/lib/article/post'
import { categoriesOf, isoDate, type Playlist } from '@/lib/catalog/catalog'
import { categoryByName, type Category } from '@/lib/catalog/categories'
import { shortDate } from '@/lib/catalog/dates'
import { pluralWord } from '@/lib/format'

import { CategoryTag, categoryVars, DieFace } from './Die'
import { PostCover } from './PostCover'
import styles from './Cards.module.css'

/** Selo «Novo»: o ponto coral marca o que saiu agora. */
export function NewBadge() {
  return (
    <span className={styles.newBadge}>
      <span aria-hidden="true" className={styles.newDot} />
      Novo
    </span>
  )
}

/** Linha de data e, se o artigo for parte de uma série, o nome da série e a parte. */
export function PostMeta({ post, seriesTitle }: { post: Post; seriesTitle?: string }) {
  const iso = isoDate(post)
  return (
    <p className={styles.meta}>
      {post.series && seriesTitle ? (
        <span className={styles.series}>
          Série {seriesTitle} · parte {post.series.part}
        </span>
      ) : null}
      <time dateTime={iso}>{shortDate(iso)}</time>
    </p>
  )
}

/** Cartão de artigo: capa, categoria, título e data. O título é a única ligação; o cartão inteiro clica através dele. */
export function PostCard({
  post,
  isNew,
  seriesTitle,
  headingLevel = 3,
}: {
  post: Post
  isNew?: boolean
  seriesTitle?: string
  headingLevel?: 2 | 3
}) {
  const Heading = `h${headingLevel}` as const
  return (
    <article className={styles.card}>
      <div className={styles.cardCover}>
        <PostCover post={post} />
        {isNew ? <NewBadge /> : null}
      </div>
      <CategoryTag name={post.category} />
      <Heading className={styles.cardTitle}>
        <Link href={post.slug}>{post.title}</Link>
      </Heading>
      <PostMeta post={post} seriesTitle={seriesTitle} />
    </article>
  )
}

/** Cartão de série ou coleção: um mosaico das capas lá dentro, o tipo, o nome e as categorias que atravessa. */
export function PlaylistCard({ playlist, posts }: { playlist: Playlist; posts: readonly Post[] }) {
  const isSeries = playlist.kind === 'serie'
  const shown = posts.slice(0, 4)
  const count = posts.length
  return (
    <article className={styles.playlist}>
      <div className={styles.stack} aria-hidden="true" />
      <div className={styles.mosaic} data-count={shown.length}>
        {shown.map((post, index) => (
          <div className={styles.tile} key={post.slug}>
            <PostCover post={post} />
            {isSeries ? (
              <span className={styles.part}>{post.series?.part ?? index + 1}</span>
            ) : null}
          </div>
        ))}
      </div>
      <span className={isSeries ? styles.kindSeries : styles.kind}>
        {isSeries ? 'Série' : 'Coleção'}
      </span>
      <h3 className={styles.playlistTitle}>
        <Link href={`/colecoes/${playlist.slug}`}>{playlist.title}</Link>
      </h3>
      <p className={styles.description}>{playlist.description}</p>
      <p className={styles.playlistMeta}>
        <span className={styles.dice} aria-hidden="true">
          {categoriesOf(posts).map((category) => (
            <span className={styles.miniDie} key={category.slug} style={categoryVars(category)}>
              <DieFace face={category.face} size={16} />
            </span>
          ))}
        </span>
        {count}{' '}
        {isSeries ? pluralWord(count, 'parte', 'partes') : pluralWord(count, 'artigo', 'artigos')}
      </p>
    </article>
  )
}

/** Painel de categoria: cabeçalho na tinta da categoria e os artigos mais recentes; «Ver as N» abre a categoria. */
export function CategoryPanel({
  category,
  count,
  posts,
  seriesTitleOf,
}: {
  category: Category
  count: number
  posts: readonly Post[]
  seriesTitleOf: (post: Post) => string | undefined
}) {
  const href = `/categorias/${category.slug}`
  return (
    <section
      aria-labelledby={`cat-${category.slug}`}
      className={styles.panel}
      style={categoryVars(category)}
    >
      <Link className={styles.panelHead} href={href}>
        <span className={styles.panelDie}>
          <DieFace face={category.face} filled size={44} />
        </span>
        <span aria-hidden="true" className={styles.panelCount}>
          {String(count).padStart(2, '0')}
        </span>
        <h3 className={styles.panelName} id={`cat-${category.slug}`}>
          {category.name}
        </h3>
        <span className={styles.panelDescription}>{category.description}</span>
        <span className={styles.srOnly}>{count === 1 ? ' 1 artigo' : ` ${count} artigos`}</span>
      </Link>
      <ul className={styles.panelList}>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link className={styles.panelLink} href={post.slug}>
              {post.title}
            </Link>
            <PostMeta post={post} seriesTitle={seriesTitleOf(post)} />
          </li>
        ))}
      </ul>
      <Link className={styles.panelMore} href={href}>
        {count > posts.length ? `Ver as ${count}` : `Ver ${category.name}`}{' '}
        <span aria-hidden="true">→</span>
      </Link>
    </section>
  )
}

/** Categorias ainda sem artigos: ficam visíveis, mas sem ligação. */
export function SoonCategories({ names }: { names: readonly string[] }) {
  if (names.length === 0) {
    return null
  }
  return (
    <ul className={styles.soon}>
      {names.map((name) => {
        const category = categoryByName(name as Category['name'])
        return (
          <li key={name} style={categoryVars(category)}>
            <DieFace face={category.face} size={20} />
            <span>{category.name}</span>
            <span className={styles.soonLabel}>em breve</span>
          </li>
        )
      })}
    </ul>
  )
}

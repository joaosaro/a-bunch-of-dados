import Link from 'next/link'
import Image from 'next/image'

import { categories, collections, highlightPost, recentPosts } from './content'
import styles from './page.module.css'

type RecentPost = (typeof recentPosts)[number]

/** O destaque pode ser uma foto com crédito ou uma ilustração própria, sem crédito. */
const highlightImage: { alt: string; src: string; credit?: string; creditUrl?: string; photoUrl?: string } =
  highlightPost.image

function hasPostImage(
  post: RecentPost,
): post is RecentPost & { image: { alt: string; src: string } } {
  return 'image' in post && typeof post.image === 'object' && post.image !== null
}

function Sparkline({ label, variant = 'default' }: { label: string; variant?: 'default' | 'bars' | 'map' }) {
  if (variant === 'bars') {
    return (
      <div className={`${styles.visual} ${styles.barVisual}`} aria-label={label} role="img">
        {[62, 88, 47, 74, 96, 53, 81].map((height, index) => (
          <span key={index} style={{ height: `${height}%` }} />
        ))}
      </div>
    )
  }

  if (variant === 'map') {
    return (
      <div className={`${styles.visual} ${styles.mapVisual}`} aria-label={label} role="img">
        <span className={styles.blockLarge} />
        <span className={styles.blockTall} />
        <span className={styles.blockWide} />
        <span className={styles.blockSmall} />
      </div>
    )
  }

  return (
    <svg className={styles.visual} viewBox="0 0 320 180" role="img" aria-label={label}>
      <path
        d="M24 142 C62 132 70 94 110 100 C144 106 144 62 184 70 C224 80 230 38 292 44"
        fill="none"
        stroke="#21766f"
        strokeLinecap="round"
        strokeWidth="8"
      />
      <path
        d="M24 142 C62 132 70 94 110 100 C144 106 144 62 184 70 C224 80 230 38 292 44 L292 160 L24 160 Z"
        fill="#21766f"
        opacity="0.16"
      />
      <g fill="#f45d48">
        <circle cx="110" cy="100" r="6" />
        <circle cx="184" cy="70" r="6" />
        <circle cx="292" cy="44" r="6" />
      </g>
    </svg>
  )
}

export default function HomePage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/">
          <Image src="/brand/logo.svg" alt="A Bunch of Dados" width={149} height={60} priority />
        </Link>
        <nav className={styles.nav} aria-label="Navegação principal">
          <Link href="/recentes">Recentes</Link>
          <Link href="/explorar">Explorar</Link>
          <Link href="/categorias">Categorias</Link>
          <Link href="/colecoes">Coleções</Link>
          <Link href="/sobre">Sobre</Link>
        </nav>
        <form className={styles.search} action="/pesquisar">
          <label className={styles.srOnly} htmlFor="site-search">
            Pesquisar publicações
          </label>
          <input id="site-search" name="q" placeholder="Pesquisar" type="search" />
          <button type="submit">Ir</button>
        </form>
      </header>

      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>Notas visuais sobre dados</p>
          <h1 id="home-title">A Bunch of Dados</h1>
          <p>
            Um caderno português de pequenas histórias visuais: economia, desporto,
            sociedade e cultura explicados com gráficos claros, contexto e fontes à vista.
          </p>
          <div className={styles.heroLinks}>
            <Link href="/recentes">Ler notas recentes</Link>
            <Link href="/explorar">Explorar temas</Link>
          </div>
        </div>
        <article className={styles.featured}>
          <div className={styles.featuredVisual}>
            <Link className={styles.featuredImageLink} href={highlightPost.slug}>
              <Image
                alt={highlightPost.image.alt}
                className={styles.featuredImage}
                height={1365}
                priority
                src={highlightPost.image.src}
                width={2048}
              />
            </Link>
            {highlightImage.credit ? (
              <p className={styles.photoCredit}>
                Foto de{' '}
                <a href={highlightImage.creditUrl} rel="noreferrer" target="_blank">
                  {highlightImage.credit}
                </a>{' '}
                na{' '}
                <a href={highlightImage.photoUrl} rel="noreferrer" target="_blank">
                  Unsplash
                </a>
              </p>
            ) : null}
          </div>
          <div className={styles.featuredContent}>
            <p className={styles.meta}>
              <span>{highlightPost.category}</span>
              <span>{highlightPost.date}</span>
            </p>
            <p className={styles.eyebrow}>Em destaque</p>
            <h2>
              <Link className={styles.featuredTitleLink} href={highlightPost.slug}>
                {highlightPost.title}
              </Link>
            </h2>
            <p>{highlightPost.summary}</p>
            <dl className={styles.facts}>
              <div>
                <dt>Período</dt>
                <dd>{highlightPost.dataPeriod}</dd>
              </div>
            </dl>
            <Link className={styles.primaryAction} href={highlightPost.slug}>
              Ler artigo
            </Link>
          </div>
        </article>
      </section>

      <section className={styles.section} aria-labelledby="recent-title">
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.kicker}>Do caderno</p>
            <h2 id="recent-title">Mais notas recentes</h2>
          </div>
          <Link href="/recentes">Ver todas</Link>
        </div>
        <div className={styles.cardGrid}>
          {recentPosts.map((post, index) => {
            const postTitle = post.title

            return (
              <article className={styles.postCard} key={postTitle}>
                {hasPostImage(post) ? (
                  <Link className={styles.postImageLink} href={post.slug}>
                    <Image
                      alt={post.image.alt}
                      className={styles.postImage}
                      height={1365}
                      src={post.image.src}
                      width={2048}
                    />
                  </Link>
                ) : (
                  <Sparkline
                    label={`Pré-visualização visual: ${postTitle}`}
                    variant={index === 0 ? 'bars' : index === 1 ? 'map' : 'default'}
                  />
                )}
                <div className={styles.postBody}>
                  <p className={styles.meta}>
                    <span>{post.category}</span>
                    <span>{post.date}</span>
                  </p>
                  <h3>{postTitle}</h3>
                  <p>{post.summary}</p>
                  {'slug' in post && (
                    <Link className={styles.postLink} href={post.slug}>
                      Ler artigo
                    </Link>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className={styles.discovery} aria-labelledby="explore-title">
        <div>
          <p className={styles.kicker}>Explorar</p>
          <h2 id="explore-title">Seguir uma curiosidade</h2>
          <p>
            Os temas continuam abertos. Alguns textos nascem de perguntas sérias,
            outros de comparações simples que ajudam a pôr números em escala.
          </p>
        </div>
        <div className={styles.categoryList}>
          {categories.map((category) => (
            <Link href={`/categorias/${category.slug}`} key={category.name}>
              <span>{category.name}</span>
              <strong>{category.count}</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="collections-title">
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.kicker}>Séries</p>
            <h2 id="collections-title">Coleções para voltar</h2>
          </div>
          <Link href="/colecoes">Abrir índice</Link>
        </div>
        <div className={styles.collectionGrid}>
          {collections.map((collection) => (
            <article className={styles.collectionCard} key={collection.title}>
              <h3>{collection.title}</h3>
              <p>{collection.description}</p>
              <Link href={`/colecoes/${collection.slug}`}>
                Abrir coleção
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

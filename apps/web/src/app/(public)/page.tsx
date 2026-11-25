import Link from 'next/link'

import { CategoryPanel, NewBadge, PlaylistCard, PostCard, PostMeta, SoonCategories } from '@/components/home/Cards'
import { CategoryTag } from '@/components/home/Die'
import { PostCover } from '@/components/home/PostCover'
import { SiteShell } from '@/components/home/SiteChrome'
import { isoDate } from '@/lib/catalog/catalog'
import { longDate } from '@/lib/catalog/dates'

import { categories, highlightPost, isNewPost, numberOfTheWeek, playlists, postBySlug, postsInCategory, recentPosts, seriesTitleOf, shellData } from './content'
import styles from './home.module.css'

export default function HomePage() {
  const lead = highlightPost
  // A série do destaque, se tiver uma; senão a primeira que houver.
  const series = playlists.find((playlist) => playlist.kind === 'serie' && playlist.postSlugs.includes(lead.slug)) ?? playlists.find((playlist) => playlist.kind === 'serie')
  const seriesPosts = series?.postSlugs.map(postBySlug) ?? []
  const shown = playlists.slice(0, 4)
  const active = categories.filter((category) => category.count > 0)
  const soon = categories.filter((category) => category.count === 0).map((category) => category.name)

  return (
    <SiteShell active="inicio" {...shellData}>
      <div className={styles.container}>
        <div className={styles.top}>
          <p className={styles.eyebrow}>Atualizado a {longDate(isoDate(lead))}</p>
          <h1 className={styles.pageTitle}>O que há de novo</h1>
        </div>

        <div className={styles.lead}>
          <article className={styles.leadMain}>
            <div className={styles.leadCover}>
              <PostCover post={lead} priority />
              {isNewPost(lead) ? <NewBadge /> : null}
            </div>
            {lead.image.credit ? (
              <p className={styles.photoCredit}>
                Foto de{' '}
                <a href={lead.image.creditUrl} rel="noreferrer" target="_blank">
                  {lead.image.credit}
                </a>{' '}
                na{' '}
                <a href={lead.image.photoUrl} rel="noreferrer" target="_blank">
                  Unsplash
                </a>
              </p>
            ) : null}
            <CategoryTag name={lead.category} />
            <PostMeta post={lead} seriesTitle={seriesTitleOf(lead)} />
            <h2 className={styles.leadTitle}>
              <Link href={lead.slug}>{lead.title}</Link>
            </h2>
            <p className={styles.leadSummary}>{lead.summary}</p>
            <span aria-hidden="true" className={styles.cta}>
              Ler artigo <span>→</span>
            </span>
          </article>

          <div className={styles.side}>
            {series ? (
              <section aria-labelledby="serie-titulo" className={styles.seriesCard}>
                <p className={styles.cardEyebrow}>Série</p>
                <h2 className={styles.seriesTitle} id="serie-titulo">
                  <Link href={`/colecoes/${series.slug}`}>{series.title}</Link>
                </h2>
                <p className={styles.seriesDescription}>{series.description}</p>
                <ol aria-hidden="true" className={styles.bar}>
                  {seriesPosts.map((post) => (
                    <li key={post.slug} />
                  ))}
                </ol>
                <p className={styles.barLabel}>{seriesPosts.length} {seriesPosts.length === 1 ? 'parte publicada' : 'partes publicadas'}</p>
                <ol className={styles.parts}>
                  {seriesPosts.map((post) => (
                    <li className={`${styles.part} ${isNewPost(post) ? styles.partNew : ''}`} key={post.slug}>
                      <span aria-hidden="true" className={styles.partNumber}>
                        {post.series?.part}
                      </span>
                      <Link className={styles.partTitle} href={post.slug}>
                        <span className={styles.srOnly}>Parte {post.series?.part}: </span>
                        {post.title}
                      </Link>
                      {isNewPost(post) ? <span className={styles.partBadge}>Nova</span> : null}
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            <section aria-labelledby="numero-titulo" className={styles.numberCard}>
              <p className={styles.cardEyebrow} id="numero-titulo">
                O número
              </p>
              <p className={styles.bigNumber}>{numberOfTheWeek.value}</p>
              <p className={styles.numberCaption}>{numberOfTheWeek.caption}</p>
              <Link className={styles.numberLink} href={numberOfTheWeek.post.slug}>
                {numberOfTheWeek.post.category} · Ler artigo <span aria-hidden="true">→</span>
              </Link>
            </section>
          </div>
        </div>

        <section aria-labelledby="recentes-titulo" className={styles.section}>
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle} id="recentes-titulo">
              Mais recentes
            </h2>
            <Link className={styles.sectionLink} href="/recentes">
              Ver arquivo <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className={`${styles.grid4} ${styles.scroller}`}>
            {recentPosts.map((post) => (
              <li key={post.slug}>
                <PostCard isNew={isNewPost(post)} post={post} seriesTitle={seriesTitleOf(post)} />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="series-titulo" className={styles.band}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.bandEyebrow}>Para ler por ordem ou por tema</p>
              <h2 className={styles.sectionTitle} id="series-titulo">
                Séries e coleções
              </h2>
            </div>
            <Link className={styles.sectionLink} href="/colecoes">
              Todas <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className={`${styles.grid4} ${styles.scroller}`}>
            {shown.map((playlist) => (
              <li key={playlist.slug}>
                <PlaylistCard playlist={playlist} posts={playlist.postSlugs.map(postBySlug)} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className={styles.container}>
        <section aria-labelledby="categorias-titulo" className={styles.section}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>Seis faces do dado, seis categorias</p>
              <h2 className={styles.sectionTitle} id="categorias-titulo">
                Por categoria
              </h2>
            </div>
            <Link className={styles.sectionLink} href="/categorias">
              Todas <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className={styles.panels}>
            {active.map((category) => (
              <li key={category.slug}>
                <CategoryPanel category={category} count={category.count} posts={postsInCategory(category.name).slice(0, 3)} seriesTitleOf={seriesTitleOf} />
              </li>
            ))}
          </ul>
          <SoonCategories names={soon} />
        </section>
      </div>
    </SiteShell>
  )
}

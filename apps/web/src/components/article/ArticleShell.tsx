'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useSelectedLayoutSegments } from 'next/navigation'
import { useEffect, useRef, useState, type ReactNode } from 'react'

import oldStyles from '@/app/(public)/page.module.css'
import { CategoryTag, categoryVars, DieFace } from '@/components/home/Die'
import type { Post } from '@/lib/article/post'
import { ARTICLE_TAB_LABELS, articleTabHref, type ArticleTab } from '@/lib/article/tabs'
import type { SeriesNav } from '@/lib/catalog/article-nav'
import { categoryByName, type CategoryName } from '@/lib/catalog/categories'
import { parsePostDate, shortDate } from '@/lib/catalog/dates'

import styles from './ArticleShell.module.css'
import { ReadingProgress } from './ReadingProgress'
import { ReadingTime } from './ReadingTime'
import { SectionLinks } from './SectionLinks'
import { useScrollToTopOnArrival } from './useScrollToTopOnArrival'

export type ArticleHeader = {
  category: CategoryName
  date: string
  title: string
  summary: string
  dataPeriod: string
  slug: string
  tabs: readonly ArticleTab[]
  narrow?: boolean
  series?: SeriesNav
  /** A miniatura do artigo: vai no cabeçalho, com a legenda ou o crédito por baixo. */
  image: Post['image']
}

/**
 * A moldura de todos os artigos: o segmento ativo escolhe o cabeçalho, a página só traz o corpo.
 * `endings` são os blocos do fim (série, mais da categoria), já desenhados no servidor, um por artigo.
 */
export function ArticleShell({
  headers,
  endings,
  children,
}: {
  headers: Record<string, ArticleHeader>
  endings: Record<string, ReactNode>
  children: ReactNode
}) {
  const [segment, tabSegment] = useSelectedLayoutSegments()
  const header = segment ? headers[segment] : undefined
  const activeTab = header?.tabs.find((tab) => tab === tabSegment)
  const isStory = activeTab === undefined
  const category = header ? categoryByName(header.category) : undefined

  useScrollToTopOnArrival(segment)

  return (
    <>
      {/* Keyed by route so client navigation between articles and tabs remounts the reading tools. */}
      <article
        key={`${segment}/${activeTab ?? ''}`}
        className={styles.article}
        style={category ? categoryVars(category) : undefined}
      >
        <ReadingProgress />
        <SectionLinks />
        {header && category ? (
          <header className={styles.band}>
            <div className={styles.bandInner}>
              <nav aria-label="Caminho" className={styles.crumbs}>
                <Link href="/">← Início</Link>
                <span aria-hidden="true">/</span>
                <Link href={`/categorias/${category.slug}`}>
                  <DieFace face={category.face} size={18} />
                  {category.name}
                </Link>
              </nav>

              {header.series ? <SeriesBar series={header.series} /> : null}

              <HeaderImage category={category.slug} image={header.image} />

              <p className={styles.meta}>
                <CategoryTag name={header.category} />
                <time dateTime={parsePostDate(header.date)}>
                  {shortDate(parsePostDate(header.date))}
                </time>
                {isStory ? <ReadingTime /> : null}
              </p>
              <h1 className={styles.title}>{header.title}</h1>
              <Summary text={header.summary} />

              <div className={styles.tabsRow}>
                {header.tabs.length > 0 ? (
                  <nav aria-label="Partes do artigo" className={styles.tabs}>
                    {[undefined, ...header.tabs].map((tab) => (
                      <Link
                        aria-current={tab === activeTab ? 'page' : undefined}
                        href={articleTabHref(header.slug, tab)}
                        key={tab ?? 'artigo'}
                      >
                        {ARTICLE_TAB_LABELS[tab ?? 'artigo']}
                      </Link>
                    ))}
                  </nav>
                ) : null}
                <dl className={styles.facts}>
                  <div>
                    <dt>Período</dt>
                    <dd>{header.dataPeriod}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </header>
        ) : null}

        {/* As classes antigas ficam para os seletores `.simplePage > …` e `.articleBody …` que o corpo de cada artigo usa. */}
        <div
          className={`${header?.narrow ? oldStyles.simplePage : `${oldStyles.simplePage} ${oldStyles.wageArticle}`} ${styles.body} ${header?.narrow ? styles.narrow : ''}`}
        >
          {children}
          {header && isStory && header.tabs.length > 0 ? (
            <aside aria-labelledby="verify-title" className={styles.verify}>
              <h2 id="verify-title">Verificar este artigo</h2>
              <p>
                Todos os números têm fonte. Vê os dados por trás de cada gráfico ou como foram
                calculados.
              </p>
              <ul>
                {header.tabs.map((tab, index) => (
                  <li key={tab}>
                    <Link
                      className={index === 0 ? styles.verifyPrimary : styles.verifySecondary}
                      href={articleTabHref(header.slug, tab)}
                    >
                      {ARTICLE_TAB_LABELS[tab]}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </div>
      </article>
      {header && isStory && segment ? endings[segment] : null}
    </>
  )
}

/** O resumo, em três linhas; se for mais comprido, «Ler mais» abre-o. Mantém o cabeçalho baixo para os separadores ficarem à vista. */
function Summary({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [open, setOpen] = useState(false)
  const [longer, setLonger] = useState(false)

  useEffect(() => {
    const measure = () => {
      const element = ref.current
      if (element && !open) {
        setLonger(element.scrollHeight > element.clientHeight + 1)
      }
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [open, text])

  return (
    <div className={styles.summaryBlock}>
      <p
        className={open ? styles.summary : `${styles.summary} ${styles.clamp}`}
        id="resumo"
        ref={ref}
      >
        {text}
      </p>
      {longer || open ? (
        <button
          aria-controls="resumo"
          aria-expanded={open}
          className={styles.more}
          onClick={() => setOpen(!open)}
          type="button"
        >
          {open ? 'Ler menos' : 'Ler mais'}
        </button>
      ) : null}
    </div>
  )
}

/** A miniatura no cabeçalho. As ilustrações já estão na paleta da marca; as fotos (as que têm crédito) levam o duotone da categoria. */
function HeaderImage({ category, image }: { category: string; image: Post['image'] }) {
  const isPhoto = Boolean(image.credit)
  return (
    <figure className={styles.figure}>
      <div className={styles.thumb}>
        <Image
          alt={image.alt}
          className={styles.thumbImage}
          fill
          priority
          sizes="(min-width: 1100px) 440px, 90vw"
          src={image.src}
          style={isPhoto ? { filter: `url(#duotone-${category})` } : undefined}
        />
      </div>
      <figcaption>
        {isPhoto ? (
          <>
            Foto de{' '}
            <a href={image.creditUrl} rel="noreferrer" target="_blank">
              {image.credit}
            </a>{' '}
            na{' '}
            {image.photoUrl ? (
              <a href={image.photoUrl} rel="noreferrer" target="_blank">
                Unsplash
              </a>
            ) : (
              'Unsplash'
            )}
          </>
        ) : (
          image.caption
        )}
      </figcaption>
    </figure>
  )
}

/** Barra da série: o nome, as partes (a atual marcada) e as ligações às partes vizinhas. */
function SeriesBar({ series }: { series: SeriesNav }) {
  return (
    <div aria-label={`Série ${series.title}`} className={styles.seriesBar} role="group">
      <span className={styles.seriesLabel}>Série</span>
      <Link className={styles.seriesName} href={`/colecoes/${series.slug}`}>
        {series.title}
      </Link>
      <ol className={styles.stepper}>
        {series.parts.map((part) => (
          <li key={part.slug}>
            {part.part === series.part ? (
              <span
                aria-current="page"
                aria-label={`Parte ${part.part}, esta`}
                className={styles.stepCurrent}
              >
                {part.part}
              </span>
            ) : (
              <Link
                aria-label={`Parte ${part.part}: ${part.title}`}
                className={styles.step}
                href={part.slug}
              >
                {part.part}
              </Link>
            )}
          </li>
        ))}
      </ol>
      <span className={styles.seriesNeighbours}>
        {series.previous ? (
          <Link href={series.previous.slug}>
            <span aria-hidden="true">←</span> Parte {series.previous.part}
          </Link>
        ) : null}
        {series.next ? (
          <Link href={series.next.slug}>
            Parte {series.next.part} <span aria-hidden="true">→</span>
          </Link>
        ) : null}
      </span>
    </div>
  )
}

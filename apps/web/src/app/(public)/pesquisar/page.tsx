import type { Metadata } from 'next'
import Link from 'next/link'

import { PostCard } from '@/components/home/Cards'
import { categoryVars, DieFace } from '@/components/home/Die'
import { SiteShell } from '@/components/home/SiteChrome'
import { categoryBySlug } from '@/lib/catalog/categories'
import { searchPosts } from '@/lib/catalog/search'

import { allPosts, categories, isNewPost, playlists, seriesTitleOf, shellData } from '../content'
import styles from '../pages.module.css'

export const metadata: Metadata = { title: 'Pesquisar' }

type Params = { searchParams: Promise<{ q?: string; categoria?: string }> }

/** Endereço da pesquisa com a mesma palavra e (opcionalmente) uma categoria. */
const searchHref = (query: string, categoria?: string) => {
  const params = new URLSearchParams()
  if (query) {
    params.set('q', query)
  }
  if (categoria) {
    params.set('categoria', categoria)
  }
  const text = params.toString()
  return text ? `/pesquisar?${text}` : '/pesquisar'
}

export default async function PesquisarPage({ searchParams }: Params) {
  const { q, categoria } = await searchParams
  const query = q?.trim() ?? ''
  const category = categoria ? categoryBySlug(categoria) : undefined
  const matches = searchPosts(allPosts, query, seriesTitleOf)
  const results = category ? matches.filter((post) => post.category === category.name) : matches
  const active = categories.filter((item) => item.count > 0)

  return (
    <SiteShell active="pesquisa" {...shellData}>
      <div className={styles.container}>
        <div className={styles.searchHead}>
          <p className={styles.eyebrow}>Pesquisa</p>
          <h1 className={styles.pageTitle}>
            {query ? `Resultados para “${query}”` : 'Pesquisar artigos'}
          </h1>
          <form action="/pesquisar" className={styles.searchForm} role="search">
            <label className={styles.searchField}>
              <span className={styles.srOnly}>Pesquisar artigos, números e temas</span>
              <svg aria-hidden="true" focusable="false" height="22" viewBox="0 0 24 24" width="22">
                <circle
                  cx="10.5"
                  cy="10.5"
                  fill="none"
                  r="6.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="m15.5 15.5 5 5"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="1.8"
                />
              </svg>
              <input
                autoComplete="off"
                defaultValue={query}
                name="q"
                placeholder="Pesquisar artigos, números, temas"
                type="search"
              />
            </label>
            {category ? <input name="categoria" type="hidden" value={category.slug} /> : null}
            <button className={styles.searchButton} type="submit">
              Pesquisar
            </button>
          </form>

          <ul aria-label="Filtrar por categoria" className={styles.filters}>
            <li>
              <Link
                aria-current={!category ? 'true' : undefined}
                className={styles.filter}
                href={searchHref(query)}
              >
                Todas <span className={styles.filterCount}>{matches.length}</span>
              </Link>
            </li>
            {active.map((item) => {
              const count = matches.filter((post) => post.category === item.name).length
              return (
                <li key={item.slug}>
                  <Link
                    aria-current={category?.slug === item.slug ? 'true' : undefined}
                    className={styles.filter}
                    href={searchHref(query, item.slug)}
                    style={categoryVars(item)}
                  >
                    <DieFace face={item.face} size={18} />
                    {item.name} <span className={styles.filterCount}>{count}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>

        <p className={styles.status} role="status">
          {results.length === 1 ? '1 resultado' : `${results.length} resultados`}
          {query ? '' : ' nas publicações disponíveis'}
          {category ? ` em ${category.name}` : ''}.
        </p>

        {results.length > 0 ? (
          <ul className={styles.results}>
            {results.map((post) => (
              <li key={post.slug}>
                <PostCard
                  headingLevel={2}
                  isNew={isNewPost(post)}
                  post={post}
                  seriesTitle={seriesTitleOf(post)}
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.empty}>
            <h2>Nada encontrado</h2>
            <p>
              Tenta uma só palavra, sem acentos ou com outro termo (por exemplo «rendas», «salários»
              ou «Mundial»). Também podes ver tudo por categoria ou por série.
            </p>
          </div>
        )}

        {results.length === 0 || !query ? (
          <section aria-labelledby="sugestoes" className={styles.suggest}>
            <h2 className={styles.suggestTitle} id="sugestoes">
              Ou começa por aqui
            </h2>
            <ul className={styles.suggestList}>
              {active.map((item) => (
                <li key={item.slug}>
                  <Link href={`/categorias/${item.slug}`}>{item.name}</Link>
                </li>
              ))}
              {playlists.map((playlist) => (
                <li key={playlist.slug}>
                  <Link href={`/colecoes/${playlist.slug}`}>{playlist.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </SiteShell>
  )
}

import Link from 'next/link'
import type { ReactNode } from 'react'

import { Logo } from '@/components/brand/Logo'
import { InstagramIcon } from '@/components/social/InstagramIcon'
import type { Playlist } from '@/lib/catalog/catalog'
import { categories, type Category } from '@/lib/catalog/categories'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/social/instagram'

import { categoryVars, DieFace } from './Die'
import { DuotoneFilters } from './PostCover'
import { inter, interTight } from './fonts'
import styles from './SiteChrome.module.css'

export type Section = 'inicio' | 'categorias' | 'series' | 'arquivo' | 'sobre' | 'pesquisa'

const links: readonly { section: Section; href: string; label: string }[] = [
  { section: 'inicio', href: '/', label: 'Início' },
  { section: 'categorias', href: '/categorias', label: 'Categorias' },
  { section: 'series', href: '/colecoes', label: 'Séries' },
  { section: 'arquivo', href: '/recentes', label: 'Arquivo' },
  { section: 'sobre', href: '/sobre', label: 'Sobre' },
]

type CountedCategory = Category & { count: number }

type ShellProps = {
  active: Section
  categories: readonly CountedCategory[]
  playlists: readonly Pick<Playlist, 'slug' | 'title'>[]
  /** Slug da categoria aberta, para marcar o chip. Sem ele e em `inicio`, marca «Tudo». */
  currentCategory?: string
  /** A barra de categorias por baixo do cabeçalho. Fica de fora nas páginas de leitura. */
  chips?: boolean
  children: ReactNode
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" focusable="false" height="20" viewBox="0 0 24 24" width="20">
      <circle cx="10.5" cy="10.5" fill="none" r="6.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="m15.5 15.5 5 5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  )
}

const tabIcons: Record<'categorias' | 'series', ReactNode> = {
  categorias: (
    <svg aria-hidden="true" focusable="false" height="24" viewBox="0 0 24 24" width="24">
      {[
        [3, 3],
        [14, 3],
        [3, 14],
        [14, 14],
      ].map(([x, y]) => (
        <rect
          fill="none"
          height="7"
          key={`${x}${y}`}
          rx="2"
          stroke="currentColor"
          strokeWidth="1.8"
          width="7"
          x={x}
          y={y}
        />
      ))}
    </svg>
  ),
  series: (
    <svg aria-hidden="true" focusable="false" height="24" viewBox="0 0 24 24" width="24">
      <path d="M6 5h12M4 9h16" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
      <rect
        fill="none"
        height="9"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.8"
        width="18"
        x="3"
        y="12"
      />
    </svg>
  ),
}

/**
 * A casca das páginas com o desenho novo: cabeçalho, barra de categorias, rodapé e, no telemóvel, a barra de separadores em baixo.
 * Aplica os tipos da marca só a estas páginas.
 */
export function SiteShell({
  active,
  categories: counted,
  playlists,
  currentCategory,
  chips = true,
  children,
}: ShellProps) {
  const allActive = active === 'inicio' && !currentCategory
  return (
    <div className={`${inter.variable} ${interTight.variable} ${styles.shell}`}>
      <DuotoneFilters />
      <a className={styles.skip} href="#conteudo">
        Saltar para o conteúdo
      </a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link aria-label="A Bunch of Dados, página inicial" className={styles.logo} href="/">
            <Logo decorative height={30} variant="horizontal" />
          </Link>
          <nav aria-label="Principal" className={styles.nav}>
            {links.map((link) => (
              <Link
                aria-current={link.section === active ? 'page' : undefined}
                href={link.href}
                key={link.section}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <form action="/pesquisar" className={styles.search} role="search">
            <label className={styles.srOnly} htmlFor="site-search">
              Pesquisar artigos
            </label>
            <SearchIcon />
            <input
              id="site-search"
              name="q"
              placeholder="Pesquisar artigos, números, temas"
              type="search"
            />
          </form>
          <Link aria-label="Pesquisar" className={styles.searchButton} href="/pesquisar">
            <SearchIcon />
          </Link>
          <a
            aria-label={`Instagram: ${INSTAGRAM_HANDLE} (abre num novo separador)`}
            className={styles.instagramButton}
            href={INSTAGRAM_URL}
            rel="noreferrer"
            target="_blank"
          >
            <InstagramIcon />
          </a>
        </div>
        {chips ? (
          <nav aria-label="Categorias" className={styles.chips}>
            <ul>
              <li>
                <Link
                  aria-current={allActive ? 'page' : undefined}
                  className={styles.chipAll}
                  href="/recentes"
                >
                  Tudo
                </Link>
              </li>
              {counted.map((category) => (
                <li key={category.slug}>
                  {category.count > 0 ? (
                    <Link
                      aria-current={currentCategory === category.slug ? 'page' : undefined}
                      className={styles.chip}
                      href={`/categorias/${category.slug}`}
                      style={categoryVars(category)}
                    >
                      <DieFace face={category.face} size={18} />
                      {category.name}
                      <span className={styles.chipCount}>
                        <span className={styles.srOnly}>, </span>
                        {category.count}
                      </span>
                    </Link>
                  ) : (
                    <span className={styles.chipSoon}>
                      <DieFace face={category.face} size={18} />
                      {category.name}
                      <span className={styles.chipCount}>em breve</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>

      <main className={styles.main} id="conteudo">
        {children}
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <Logo decorative height={38} tone="reversed" variant="horizontal" />
            <p>Histórias curtas com dados oficiais, gráficos claros e fontes à vista.</p>
            <a
              className={styles.footerInstagram}
              href={INSTAGRAM_URL}
              rel="noreferrer"
              target="_blank"
            >
              <InstagramIcon />
              <span className={styles.srOnly}>Instagram: </span>
              {INSTAGRAM_HANDLE}
              <span className={styles.srOnly}> (abre num novo separador)</span>
            </a>
          </div>
          <nav aria-label="Rodapé: categorias">
            <h2>Categorias</h2>
            <ul>
              {categories.map((category) => {
                const count = counted.find((item) => item.slug === category.slug)?.count ?? 0
                return (
                  <li key={category.slug}>
                    <DieFace face={category.face} size={14} />
                    {count > 0 ? (
                      <Link href={`/categorias/${category.slug}`}>{category.name}</Link>
                    ) : (
                      <span>{category.name}</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>
          <nav aria-label="Rodapé: séries e coleções">
            <h2>Séries e coleções</h2>
            <ul>
              {playlists.map((playlist) => (
                <li key={playlist.slug}>
                  <Link href={`/colecoes/${playlist.slug}`}>{playlist.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Rodapé: sobre">
            <h2>Sobre</h2>
            <ul>
              <li>
                <Link href="/sobre">Sobre o projeto</Link>
              </li>
              <li>
                <Link href="/como-fazemos">Como fazemos os artigos</Link>
              </li>
              <li>
                <Link href="/recentes">Arquivo</Link>
              </li>
            </ul>
          </nav>
        </div>
        <p className={styles.disclaimer}>
          Os artigos são feitos com inteligência artificial, com o modelo{' '}
          <a href="https://www.anthropic.com/claude" rel="noreferrer" target="_blank">
            Claude, da Anthropic
          </a>
          . O A Bunch of Dados é uma experiência para brincar com a visualização de dados: não está
          registado na ERC (Entidade Reguladora para a Comunicação Social) nem pretende substituir o
          papel importante que tem o jornalismo.{' '}
          <Link href="/como-fazemos">Como fazemos os artigos</Link>.
        </p>
        <p className={styles.legal}>© 2026 A Bunch of Dados</p>
      </footer>

      <nav aria-label="Navegação no telemóvel" className={styles.tabs}>
        <Link aria-current={active === 'inicio' ? 'page' : undefined} href="/">
          <DieFace face={5} filled={active === 'inicio'} size={24} />
          Início
        </Link>
        <Link aria-current={active === 'categorias' ? 'page' : undefined} href="/categorias">
          {tabIcons.categorias}
          Categorias
        </Link>
        <Link aria-current={active === 'series' ? 'page' : undefined} href="/colecoes">
          {tabIcons.series}
          Séries
        </Link>
        <Link aria-current={active === 'pesquisa' ? 'page' : undefined} href="/pesquisar">
          <SearchIcon />
          Pesquisar
        </Link>
      </nav>
    </div>
  )
}

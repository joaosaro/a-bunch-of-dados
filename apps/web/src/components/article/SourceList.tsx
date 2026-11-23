import Link from 'next/link'
import type { ReactNode } from 'react'

import styles from '@/app/(public)/page.module.css'

type SourceListProps = {
  sources: ReadonlyArray<{ label: string; url: string }>
  /** Quem escreveu e quem reviu, quando o artigo foi feito sobretudo por IA. */
  byline?: { ai: string; editor: string }
  children?: ReactNode
}

export function SourceList({ sources, byline, children }: SourceListProps) {
  return (
    <section className={styles.sources} aria-labelledby="sources-title">
      <h2 id="sources-title">Fontes</h2>
      <ul>
        {sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} rel="noreferrer" target="_blank">
              {source.label}
            </a>
          </li>
        ))}
      </ul>
      {children}
      {byline ? (
        <p>
          Este artigo foi escrito e programado maioritariamente por {byline.ai} (IA). A orientação e a revisão são de{' '}
          {byline.editor}. Pode ter erros: se encontrares algum, diz-nos.{' '}
          <Link href="/sobre#como-fazemos">Saber mais sobre como são feitos os artigos</Link>.
        </p>
      ) : null}
    </section>
  )
}

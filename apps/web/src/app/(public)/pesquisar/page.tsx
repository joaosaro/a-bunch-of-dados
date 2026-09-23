import Link from 'next/link'

import { allPosts } from '../content'
import styles from '../page.module.css'

export default async function PesquisarPage({
  searchParams
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const query = (await searchParams).q?.trim() ?? ''
  const normalizedQuery = query.toLowerCase()
  const results = normalizedQuery
    ? allPosts.filter((post) => `${post.title} ${post.summary} ${post.category}`.toLowerCase().includes(normalizedQuery))
    : allPosts

  return (
    <main className={styles.page}>
      <section className={styles.simplePage}>
        <Link href="/">Voltar ao início</Link>
        <p className={styles.kicker}>Pesquisa</p>
        <h1>{query ? `Resultados para "${query}"` : 'Pesquisar publicações'}</h1>
        <p>{results.length} resultado(s) nas publicações disponíveis.</p>
        <div className={styles.listStack}>
          {results.map((post) => (
            <Link className={styles.listItem} href={post.slug} key={post.title}>
              <p className={styles.meta}>
                <span>{post.category}</span>
                <span>{post.date}</span>
              </p>
              <h2>{post.title}</h2>
              <p>{post.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

import Link from 'next/link'

import { allPosts } from '../content'
import styles from '../page.module.css'

function getPostHref(post: (typeof allPosts)[number]) {
  return 'slug' in post && typeof post.slug === 'string' ? post.slug : '/recentes'
}

export default function RecentesPage() {
  return (
    <main className={styles.page}>
      <section className={styles.simplePage}>
        <Link href="/">Voltar ao início</Link>
        <p className={styles.kicker}>Arquivo</p>
        <h1>Publicações recentes</h1>
        <p>Arquivo cronológico das leituras visuais publicadas.</p>
        <div className={styles.listStack}>
          {allPosts.map((post) => (
            <Link className={styles.listItem} href={getPostHref(post)} key={post.title}>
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

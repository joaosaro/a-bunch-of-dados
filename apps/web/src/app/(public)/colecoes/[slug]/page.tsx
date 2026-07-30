import Link from 'next/link'
import { notFound } from 'next/navigation'

import { allPosts, collections } from '../../content'
import styles from '../../page.module.css'

export default async function ColecaoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const collection = collections.find((item) => item.slug === slug)

  if (!collection) {
    notFound()
  }

  const posts = allPosts.filter((post) => collection.postSlugs.includes(post.slug))

  return (
    <main className={styles.page}>
      <section className={styles.simplePage}>
        <Link href="/colecoes">Voltar a coleções</Link>
        <p className={styles.kicker}>Coleção</p>
        <h1>{collection.title}</h1>
        <p>{collection.description}</p>
        <div className={styles.listStack}>
          {posts.map((post) => (
            <article className={styles.listItem} key={post.title}>
              <p className={styles.meta}>
                <span>{post.category}</span>
                <span>{post.date}</span>
              </p>
              <h2>{post.title}</h2>
              <p>{post.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

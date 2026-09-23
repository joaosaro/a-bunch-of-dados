import Link from 'next/link'
import { notFound } from 'next/navigation'

import { allPosts, categories } from '../../content'
import styles from '../../page.module.css'

export default async function CategoriaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = categories.find((item) => item.slug === slug)

  if (!category) {
    notFound()
  }

  const posts = allPosts.filter((post) => post.category === category.name)

  return (
    <main className={styles.page}>
      <section className={styles.simplePage}>
        <Link href="/categorias">Voltar a categorias</Link>
        <p className={styles.kicker}>Categoria</p>
        <h1>{category.name}</h1>
        <p>{category.count} publicações nesta área editorial.</p>
        <div className={styles.listStack}>
          {posts.map((post) => (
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

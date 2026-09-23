import Link from "next/link";

import { categories, collections, recentPosts } from "../content";
import styles from "../page.module.css";

export default function ExplorarPage() {
  return (
    <main className={styles.page}>
      <section className={styles.simplePage}>
        <Link href="/">Voltar ao início</Link>
        <p className={styles.kicker}>Explorar</p>
        <h1>Encontrar uma história</h1>
        <p>
          Primeira versão da descoberta editorial por tema, coleção e publicação
          recente.
        </p>
        <div className={styles.filterRow}>
          {categories.map((category) => (
            <Link href={`/categorias/${category.slug}`} key={category.slug}>
              {category.name}
            </Link>
          ))}
          {collections.map((collection) => (
            <Link href={`/colecoes/${collection.slug}`} key={collection.slug}>
              {collection.title}
            </Link>
          ))}
        </div>
        <div className={styles.listStack}>
          {recentPosts.map((post) => (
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
  );
}

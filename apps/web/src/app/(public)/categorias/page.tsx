import Link from 'next/link'

import { categories } from '../content'
import styles from '../page.module.css'

export default function CategoriasPage() {
  return (
    <main className={styles.page}>
      <section className={styles.simplePage}>
        <Link href="/">Voltar ao início</Link>
        <p className={styles.kicker}>Temas</p>
        <h1>Categorias</h1>
        <p>Áreas editoriais vivas, criadas a partir das publicações disponíveis.</p>
        <div className={styles.listStack}>
          {categories.map((category) => (
            <Link className={styles.listItem} href={`/categorias/${category.slug}`} key={category.slug}>
              <h2>{category.name}</h2>
              <p>{category.count} publicações</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

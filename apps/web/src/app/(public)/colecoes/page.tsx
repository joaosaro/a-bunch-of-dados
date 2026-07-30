import Link from 'next/link'

import { collections } from '../content'
import styles from '../page.module.css'

export default function ColecoesPage() {
  return (
    <main className={styles.page}>
      <section className={styles.simplePage}>
        <Link href="/">Voltar ao início</Link>
        <p className={styles.kicker}>Sequências editoriais</p>
        <h1>Coleções</h1>
        <p>Leituras agrupadas manualmente para acompanhar um tema ao longo do tempo.</p>
        <div className={styles.listStack}>
          {collections.map((collection) => (
            <Link className={styles.listItem} href={`/colecoes/${collection.slug}`} key={collection.slug}>
              <h2>{collection.title}</h2>
              <p>{collection.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

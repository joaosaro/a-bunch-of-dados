import Link from 'next/link'

import styles from './(public)/page.module.css'

export default function NotFoundPage() {
  return (
    <main className={styles.page}>
      <section className={styles.simplePage}>
        <Link href="/">Voltar ao início</Link>
        <p className={styles.kicker}>404</p>
        <h1>Página não encontrada.</h1>
        <p>A página que procuras pode ter mudado de endereço ou já não estar disponível.</p>
      </section>
    </main>
  )
}

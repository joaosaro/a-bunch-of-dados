'use client'

import Link from 'next/link'

import styles from './(public)/page.module.css'

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main className={styles.page}>
      <section className={styles.simplePage}>
        <Link href="/">Voltar ao início</Link>
        <p className={styles.kicker}>Erro</p>
        <h1>Não foi possível carregar esta página.</h1>
        <p>{error.message || 'Tente novamente ou volte ao início.'}</p>
        <button className={styles.primaryAction} onClick={reset} type="button">
          Tentar novamente
        </button>
      </section>
    </main>
  )
}

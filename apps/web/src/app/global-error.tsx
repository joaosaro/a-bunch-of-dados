'use client'

import styles from './(public)/page.module.css'

import '@/styles/brand-tokens.css'
import './tokens.css'
import './globals.css'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="pt-PT">
      <body>
        <main className={styles.page}>
          <section className={styles.simplePage}>
            <p className={styles.kicker}>Erro</p>
            <h1>Não foi possível carregar a aplicação.</h1>
            <p>{error.message || 'Tente novamente.'}</p>
            <button className={styles.primaryAction} onClick={reset} type="button">
              Tentar novamente
            </button>
          </section>
        </main>
      </body>
    </html>
  )
}

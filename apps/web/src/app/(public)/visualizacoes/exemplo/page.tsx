import Link from 'next/link'

import { ReadershipTrendChart } from './ReadershipTrendChart'
import { monthlyReadership } from './example-data'
import styles from '../../page.module.css'

export default function VisualizationExamplePage() {
  return (
    <main className={styles.page}>
      <article className={styles.simplePage}>
        <Link href="/">Voltar ao início</Link>
        <p className={styles.kicker}>Fundação de visualização</p>
        <h1>Exemplo Observable Plot</h1>
        <p>
          Uma demonstração isolada da infraestrutura partilhada de gráficos, com dados preparados
          no servidor e uma pequena fronteira cliente apenas para renderização responsiva.
        </p>
        <ReadershipTrendChart data={monthlyReadership} />
      </article>
    </main>
  )
}


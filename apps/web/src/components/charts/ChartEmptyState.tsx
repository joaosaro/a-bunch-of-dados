import styles from './PlotChart.module.css'

export function ChartEmptyState({ message = 'Não há dados para mostrar.' }: { message?: string }) {
  return (
    <p className={styles.empty} role="status">
      {message}
    </p>
  )
}


'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createPercentileRatioPlotOptions,
  formatRatio,
  percentileRatios,
  type RatioAnnotation,
  type RatioSeriesInput,
} from '@/lib/charts/create-percentile-ratio-chart'
import { chartColors } from '@/lib/charts/theme'

import { householdPercentiles, wagePercentiles } from './percentile-data'
import styles from '../../page.module.css'

const series: RatioSeriesInput[] = [
  { label: 'Famílias', color: chartColors.comparison, data: householdPercentiles, breaks: [2001] },
  { label: 'Salários', color: chartColors.primary, data: wagePercentiles },
]

const annotations: RatioAnnotation[] = [{ series: 'Famílias', year: 2025, label: 'Novo método' }]

const rows = series.map(({ label, data }) => ({
  label,
  values: new Map(percentileRatios(data).map((d) => [d.year, d.value])),
}))
const years = [...new Set(rows.flatMap(({ values }) => [...values.keys()]))].sort((a, b) => b - a)

export function PercentileRatioChart() {
  const chartOptions = useCallback(
    ({ width }: { width: number }) =>
      createPercentileRatioPlotOptions(series, annotations, { width }),
    [],
  )
  const ariaDescription = rows
    .map(({ label, values }) => {
      const first = Math.min(...values.keys())
      const last = Math.max(...values.keys())

      return `${label}: ${formatRatio(values.get(first) ?? 0)} em ${first} e ${formatRatio(values.get(last) ?? 0)} em ${last}.`
    })
    .join(' ')

  return (
    <ChartContainer
      caption="P90/P10: quantas vezes o percentil 90 é maior do que o percentil 10. Salários: ganho mensal bruto de outubro, trabalhadores por conta de outrem a tempo completo, continente (Quadros de Pessoal, DGCP/MTSSS). Famílias: rendimento disponível por adulto equivalente, ano do inquérito (Eurostat, ilc_di01); quebra de série entre 2001 e 2004; o inquérito de 2025 passou a usar mais dados administrativos."
      description="Quantas vezes o P90 é maior do que o P10. Quanto mais baixo, mais perto estão a base e o topo."
      title="A distância entre a base e o topo está a encolher"
    >
      <PlotChart
        aria-description={ariaDescription}
        aria-label="Rácio P90/P10 dos salários e do rendimento das famílias ao longo do tempo"
        minHeight={300}
        options={chartOptions}
      />
      <details className={styles.percentileTableDetails}>
        <summary>Ver os valores em tabela</summary>
        <div className={styles.tableWrap}>
          <table className={`${styles.dataTable} ${styles.percentileTable}`}>
            <caption>Rácio P90/P10 por ano</caption>
            <thead>
              <tr>
                <th scope="col">Ano</th>
                {rows.map(({ label }) => (
                  <th key={label} scope="col">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {years.map((year) => (
                <tr key={year}>
                  <th scope="row">{year}</th>
                  {rows.map(({ label, values }) => {
                    const value = values.get(year)

                    return <td key={label}>{value === undefined ? '—' : formatRatio(value)}</td>
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </ChartContainer>
  )
}

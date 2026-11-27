'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  annualGroupInflation,
  createInflationGapPlotOptions,
  cumulativeGroupInflation,
  cumulativeInflationGap,
  formatInflation,
  formatPoints,
  incomeQuintiles,
  withGroupsAverage,
} from '@/lib/charts/create-group-inflation-chart'

import { groupInflation } from './group-inflation-data'
import styles from '../../page.module.css'

const range = { fromYear: 2003, toYear: 2024 }
const inflation = withGroupsAverage(groupInflation)

export function GroupInflationChart() {
  const chartOptions = useCallback(
    ({ width }: { width: number }) => createInflationGapPlotOptions(inflation, range, { width }),
    [],
  )
  const cumulative = cumulativeGroupInflation(inflation, range.fromYear, range.toYear)
  const annual = annualGroupInflation(inflation, range.fromYear, range.toYear)
  const gap = cumulativeInflationGap(inflation, range)
  const gapAt = (year: number) => gap.find((datum) => datum.year === year)?.value ?? 0
  const columns = [
    ...incomeQuintiles,
    { group: 'grupos' as const, label: 'Média dos grupos' },
    { group: 'media' as const, label: 'IHPC' },
  ]

  return (
    <ChartContainer
      caption="Estimativa. Inflação de cada quinto de rendimento por adulto equivalente, com o cabaz do Inquérito às Despesas das Famílias (INE, via Eurostat hbs_str_t223) e os preços do IHPC por categoria (Eurostat prc_hicp_aind). A média dos grupos usa o mesmo método; o IHPC oficial tem outros pesos e inclui a despesa de turistas. Anos de rendimento. Não é uma estatística oficial."
      description="Inflação acumulada desde 2003 dos 20% com menos rendimento menos a dos 20% com mais rendimento, em pontos percentuais. Acima de 0, os mais pobres tiveram mais inflação."
      title="Depois de 2011, os preços subiram mais para os 20% com menos rendimento"
    >
      <PlotChart
        aria-description={`Diferença de ${formatPoints(gapAt(2010))} em 2010 e de ${formatPoints(gapAt(range.toYear))} em ${range.toYear}. Inflação acumulada entre 2003 e 2024: ${cumulative.map((datum) => `${datum.label} ${formatInflation(datum.value)}`).join('; ')}.`}
        aria-label="Diferença de inflação acumulada entre os 20% com menos e os 20% com mais rendimento, 2003–2024"
        minHeight={280}
        options={chartOptions}
      />
      <details className={styles.percentileTableDetails}>
        <summary>Ver a inflação de cada grupo, ano a ano e acumulada</summary>
        <div className={styles.tableWrap}>
          <table className={`${styles.dataTable} ${styles.percentileTable}`}>
            <caption>
              Inflação anual por quinto de rendimento (estimativa), ano de rendimento
            </caption>
            <thead>
              <tr>
                <th scope="col">Ano</th>
                {columns.map((column) => (
                  <th key={column.group} scope="col">
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {annual.map((row) => (
                <tr key={row.year}>
                  <th scope="row">{row.year}</th>
                  {columns.map((column) => {
                    const value = row.values[column.group]

                    return (
                      <td key={column.group}>
                        {value === undefined ? '—' : formatInflation(value)}
                      </td>
                    )
                  })}
                </tr>
              ))}
              <tr>
                <th scope="row">2003–2024</th>
                {columns.map((column) => {
                  const value = cumulative.find((datum) => datum.group === column.group)?.value

                  return (
                    <td key={column.group}>{value === undefined ? '—' : formatInflation(value)}</td>
                  )
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </details>
    </ChartContainer>
  )
}

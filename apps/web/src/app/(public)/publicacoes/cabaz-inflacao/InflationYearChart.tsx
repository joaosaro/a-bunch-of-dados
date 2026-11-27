'use client'

import { useCallback, useMemo, useState } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { formatMonth, yearOnYear } from '@/lib/cabaz/monthly'
import {
  createMonthlyInflationPlotOptions,
  type InflationSeries,
} from '@/lib/charts/create-monthly-inflation-chart'

import { aggregateIndices } from './monthly-data'
import { ModeToggle } from '@/components/article/ModeToggle'
import styles from '../../page.module.css'
import { formatRate } from '@/lib/format'

/** Agregados especiais do INE a comparar com o total, por ordem de interesse. */
export const aggregateOptions = [
  {
    code: '002',
    label: 'Subjacente',
    long: 'Inflação subjacente (sem alimentares não transformados nem energia)',
  },
  { code: '007', label: 'Energia', long: 'Produtos energéticos' },
  {
    code: '005',
    label: 'Alimentares não transformados',
    long: 'Produtos alimentares não transformados',
  },
  { code: '006', label: 'Alimentares transformados', long: 'Produtos alimentares transformados' },
  { code: '008', label: 'Bens', long: 'Bens' },
  { code: '009', label: 'Serviços', long: 'Serviços' },
  { code: '001', label: 'Sem habitação', long: 'Total exceto habitação' },
] as const

type Period = 'year' | 'long'

const periodOptions: ReadonlyArray<{ label: string; value: Period }> = [
  { label: 'Este ano e o anterior', value: 'year' },
  { label: 'Desde 2019', value: 'long' },
]

export function InflationYearChart() {
  const [focus, setFocus] = useState<string>('002')
  const [period, setPeriod] = useState<Period>('year')
  const latest = aggregateIndices.end
  const year = latest.slice(0, 4)
  const from = period === 'year' ? `${Number(year) - 1}-01` : '2019-01'
  const option = aggregateOptions.find((item) => item.code === focus) ?? aggregateOptions[0]

  const series = useMemo<InflationSeries[]>(
    () => [
      {
        key: '00',
        label: 'IPC total',
        points: yearOnYear(aggregateIndices, '00', from),
        role: 'reference',
      },
      {
        key: focus,
        label: option.label,
        points: yearOnYear(aggregateIndices, focus, from),
        role: 'focus',
      },
    ],
    [focus, from, option.label],
  )
  const chartOptions = useCallback(
    ({ width }: { width: number }) =>
      createMonthlyInflationPlotOptions(
        series,
        { from: `${year}-01`, to: latest, label: year },
        { width },
      ),
    [series, year, latest],
  )
  const total = series[0]?.points.at(-1)
  const other = series[1]?.points.at(-1)

  return (
    <ChartContainer
      caption={`Taxa de variação homóloga do IPC (mês face ao mesmo mês do ano anterior), calculada a partir dos índices mensais do INE, base 2025, sem ajustamento sazonal. A amarelo, ${year} até ${formatMonth(latest, true)}. Fonte: INE, IPC por agregados especiais (indicador 0014640). Consulta: 22 de outubro de 2026.`}
      controls={
        <div className={styles.explorerControls}>
          <div aria-label="Comparar o total com" className={styles.percentileChips} role="group">
            {aggregateOptions.map((item) => (
              <button
                aria-pressed={item.code === focus}
                className={`${styles.percentileChip} ${item.code === focus ? styles.percentileChipOn : ''}`}
                key={item.code}
                onClick={() => setFocus(item.code)}
                title={item.long}
                type="button"
              >
                {item.label}
              </button>
            ))}
          </div>
          <ModeToggle label="Período" onChange={setPeriod} options={periodOptions} value={period} />
        </div>
      }
      description={`${option.long} (coral) face ao IPC total (tracejado).`}
      title={
        total && other
          ? `Em ${formatMonth(latest, true)}: ${formatRate(total.value)} no total, ${formatRate(other.value)} em ${option.label.toLowerCase()}`
          : 'A inflação mês a mês'
      }
    >
      <PlotChart
        aria-description={series
          .map(
            (item) =>
              `${item.label}: ${item.points.map((point) => `${formatMonth(point.month)} ${formatRate(point.value)}`).join(', ')}`,
          )
          .join('. ')}
        aria-label={`Inflação homóloga mensal do IPC total e de ${option.long}, desde ${formatMonth(from, true)}`}
        minHeight={340}
        options={chartOptions}
      />
    </ChartContainer>
  )
}

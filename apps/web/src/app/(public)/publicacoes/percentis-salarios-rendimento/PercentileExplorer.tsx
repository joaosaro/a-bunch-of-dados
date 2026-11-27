'use client'

import { useCallback, useMemo, useState } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createPercentileTrendsPlotOptions,
  formatPercentileValue,
  percentileColors,
  percentileLabel,
  percentiles,
  preparePercentileTrends,
  type Percentile,
  type PercentileBasis,
  type PercentileChartConfig,
  type PercentileDatum,
} from '@/lib/charts/create-percentile-trends-chart'

import styles from '../../page.module.css'

const basisOptions: ReadonlyArray<{ label: string; value: PercentileBasis }> = [
  { label: 'Crescimento real (índice)', value: 'index' },
  { label: 'Real (descontada a inflação)', value: 'real' },
  { label: 'Nominal', value: 'nominal' },
]

const presets: ReadonlyArray<{ label: string; value: readonly Percentile[] }> = [
  { label: 'P10 · P50 · P90', value: [10, 50, 90] },
  { label: 'Todos', value: percentiles },
]

type PercentileExplorerProps = {
  ariaSubject: string
  caption: string
  data: readonly PercentileDatum[]
  descriptions: Record<PercentileBasis, string>
  indexBaseYear: number
  breaks?: PercentileChartConfig['breaks']
  annotations?: PercentileChartConfig['annotations']
  phases?: PercentileChartConfig['phases']
  tableCaption: Record<PercentileBasis, string>
  titles: Record<PercentileBasis, string>
  yLabel: PercentileChartConfig['yLabel']
}

export function PercentileExplorer({
  ariaSubject,
  caption,
  data,
  descriptions,
  indexBaseYear,
  breaks,
  annotations,
  phases,
  tableCaption,
  titles,
  yLabel,
}: PercentileExplorerProps) {
  const [basis, setBasis] = useState<PercentileBasis>('index')
  const [selected, setSelected] = useState<readonly Percentile[]>([10, 50, 90])

  const config = useMemo<PercentileChartConfig>(
    () => ({ annotations, basis, breaks, indexBaseYear, phases, selected, yLabel }),
    [annotations, basis, breaks, indexBaseYear, phases, selected, yLabel],
  )
  const chartOptions = useCallback(
    ({ width }: { width: number }) => createPercentileTrendsPlotOptions(data, config, { width }),
    [config, data],
  )
  const prepared = useMemo(() => preparePercentileTrends(data, config), [config, data])
  const years = useMemo(
    () => [...new Set(prepared.map((datum) => datum.year))].sort((a, b) => b - a),
    [prepared],
  )
  const valueAt = (year: number, percentile: Percentile) =>
    prepared.find((datum) => datum.year === year && datum.percentile === percentile)?.value

  const ariaDescription = selected
    .map((percentile) => {
      const series = prepared.filter((datum) => datum.percentile === percentile)
      const first = series.at(0)
      const last = series.at(-1)

      return first && last
        ? `P${percentile}: de ${formatPercentileValue(first.value, basis)} em ${first.year} para ${formatPercentileValue(last.value, basis)} em ${last.year}.`
        : ''
    })
    .join(' ')

  const toggle = (percentile: Percentile) =>
    setSelected((current) =>
      current.includes(percentile)
        ? current.filter((item) => item !== percentile)
        : [...current, percentile].sort((a, b) => a - b),
    )

  return (
    <ChartContainer
      caption={caption}
      controls={
        <div className={styles.chartControls}>
          <div aria-label="Valores" className={styles.chartToggle} role="group">
            {basisOptions.map((option) => (
              <button
                aria-pressed={basis === option.value}
                className={basis === option.value ? styles.activeMode : undefined}
                key={option.value}
                onClick={() => setBasis(option.value)}
                type="button"
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className={styles.percentilePicker}>
            <div aria-label="Percentis a mostrar" className={styles.percentileChips} role="group">
              {percentiles.map((percentile) => {
                const isOn = selected.includes(percentile)
                const isLast = isOn && selected.length === 1

                return (
                  <button
                    aria-pressed={isOn}
                    className={
                      isOn
                        ? `${styles.percentileChip} ${styles.percentileChipOn}`
                        : styles.percentileChip
                    }
                    disabled={isLast}
                    key={percentile}
                    onClick={() => toggle(percentile)}
                    title={
                      isLast ? 'Mantenha pelo menos um percentil' : percentileLabel(percentile)
                    }
                    type="button"
                  >
                    <span aria-hidden="true" style={{ background: percentileColors[percentile] }} />
                    P{percentile}
                  </button>
                )
              })}
            </div>
            <div aria-label="Seleções rápidas" className={styles.percentilePresets} role="group">
              {presets.map((preset) => (
                <button key={preset.label} onClick={() => setSelected(preset.value)} type="button">
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      }
      description={descriptions[basis]}
      title={titles[basis]}
    >
      <PlotChart
        aria-description={ariaDescription}
        aria-label={`${ariaSubject}: evolução dos percentis ${selected.map((item) => `P${item}`).join(', ')}`}
        minHeight={380}
        options={chartOptions}
      />
      <details className={styles.percentileTableDetails}>
        <summary>Ver os valores em tabela</summary>
        <div className={styles.tableWrap}>
          <table className={`${styles.dataTable} ${styles.percentileTable}`}>
            <caption>{tableCaption[basis]}</caption>
            <thead>
              <tr>
                <th scope="col">Ano</th>
                {selected.map((percentile) => (
                  <th key={percentile} scope="col">
                    P{percentile}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {years.map((year) => (
                <tr key={year}>
                  <th scope="row">{year}</th>
                  {selected.map((percentile) => {
                    const value = valueAt(year, percentile)

                    return (
                      <td key={percentile}>
                        {value === undefined ? '—' : formatPercentileValue(value, basis)}
                      </td>
                    )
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

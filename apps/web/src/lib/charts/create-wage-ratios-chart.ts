import * as Plot from '@observablehq/plot'

import { formatPercent } from '../format'
import { chartColors } from './theme'
import type { ChartSize } from './types'
import type { WageDatum } from './create-wage-trends-chart'

export type WageRatioDatum = {
  medianAsShareOfMean: number
  minimumAsShareOfMean: number
  minimumAsShareOfMedian: number
  year: number
}

type RatioSeries = 'SMN / mediana' | 'Mediana / média' | 'SMN / média'

const series: ReadonlyArray<{ key: keyof Omit<WageRatioDatum, 'year'>; label: RatioSeries }> = [
  { key: 'minimumAsShareOfMedian', label: 'SMN / mediana' },
  { key: 'medianAsShareOfMean', label: 'Mediana / média' },
  { key: 'minimumAsShareOfMean', label: 'SMN / média' },
]

export function prepareWageRatios(data: readonly WageDatum[]): WageRatioDatum[] {
  return data.flatMap((datum) => {
    if (datum.year < 2002 || datum.median === null || datum.mean === null) {
      return []
    }

    return [
      {
        year: datum.year,
        minimumAsShareOfMedian: datum.minimum / datum.median,
        medianAsShareOfMean: datum.median / datum.mean,
        minimumAsShareOfMean: datum.minimum / datum.mean,
      },
    ]
  })
}

type StackedRatioDatum = {
  component: 'Percentagem observada' | 'Distância até 100%'
  label: string
  ratioLabel: RatioSeries
  value: number
  year: number
}

export function prepareWageRatioStacks(data: readonly WageDatum[]): StackedRatioDatum[] {
  const ratios = prepareWageRatios(data)
  return ratios.flatMap((datum) =>
    series.flatMap((item) => {
      const value = datum[item.key]
      const label = `${item.label} · ${datum.year}`

      return [
        {
          component: 'Percentagem observada' as const,
          label,
          ratioLabel: item.label,
          value,
          year: datum.year,
        },
        {
          component: 'Distância até 100%' as const,
          label,
          ratioLabel: item.label,
          value: 1 - value,
          year: datum.year,
        },
      ]
    }),
  )
}

export function createWageRatiosStackedPlotOptions(
  data: readonly WageDatum[],
  { width }: ChartSize,
): Plot.PlotOptions {
  const chartData = prepareWageRatioStacks(data)
  const narrow = width < 560

  return {
    width,
    height: narrow ? 350 : 390,
    marginTop: 28,
    marginRight: 42,
    marginBottom: 48,
    marginLeft: narrow ? 48 : 56,
    color: {
      domain: ['Percentagem observada', 'Distância até 100%'],
      range: [chartColors.primary, chartColors.grid],
      legend: true,
    },
    x: {
      label: 'Ano',
      tickFormat: (value) => {
        const year = Number(value)
        return year === 2002 || year === 2024 || year % 4 === 0 ? String(year) : ''
      },
      ticks: narrow ? 6 : 12,
    },
    y: {
      domain: [0, 1],
      label: '% da referência',
      tickFormat: (value) => formatPercent(Number(value)),
      ticks: 5,
    },
    fx: {
      domain: series.map((item) => item.label),
      label: null,
    },
    marks: [
      Plot.gridY({ stroke: chartColors.grid }),
      Plot.barY(
        chartData,
        Plot.stackY(
          {},
          {
            x: 'year',
            y: 'value',
            fx: 'ratioLabel',
            fill: 'component',
            inset: narrow ? 1 : 2,
            title: (datum) => `${datum.ratioLabel}, ${datum.year}: ${formatPercent(datum.value)}`,
          },
        ),
      ),
      Plot.tip(
        chartData,
        Plot.pointerX({
          x: 'year',
          y: 'value',
          fx: 'ratioLabel',
          title: (datum) =>
            `${datum.ratioLabel}, ${datum.year}\n${datum.component}: ${formatPercent(datum.value)}`,
        }),
      ),
    ],
  }
}

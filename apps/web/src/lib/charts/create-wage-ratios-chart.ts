import * as Plot from '@observablehq/plot'
import { max, min } from 'd3'

import { createPlotChart } from './create-chart'
import { formatPercent } from './format'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'
import type { WageDatum } from './create-wage-trends-chart'

export type WageRatioDatum = {
  medianAsShareOfMean: number
  minimumAsShareOfMean: number
  minimumAsShareOfMedian: number
  year: number
}

type RatioSeries = 'SMN / mediana' | 'Mediana / média' | 'SMN / média'

type PreparedWageRatio = {
  label: RatioSeries
  shortLabel: string
  value: number
  year: number
}

type RatioPoint = {
  label: RatioSeries
  value: number
  year: number
}

const series: ReadonlyArray<{ key: keyof Omit<WageRatioDatum, 'year'>; label: RatioSeries; shortLabel: string }> = [
  { key: 'minimumAsShareOfMedian', label: 'SMN / mediana', shortLabel: 'SMN / mediana' },
  { key: 'medianAsShareOfMean', label: 'Mediana / média', shortLabel: 'Mediana / média' },
  { key: 'minimumAsShareOfMean', label: 'SMN / média', shortLabel: 'SMN / média' },
]

export function prepareWageRatios(data: readonly WageDatum[]): WageRatioDatum[] {
  return data.flatMap((datum) => {
    if (datum.year < 2002 || datum.median === null || datum.mean === null) return []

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

function prepareRatioSeries(data: readonly WageDatum[]): PreparedWageRatio[] {
  return prepareWageRatios(data).flatMap((datum) =>
    series.map((item) => ({
      label: item.label,
      shortLabel: item.shortLabel,
      value: datum[item.key],
      year: datum.year,
    })),
  )
}

export function createWageRatiosPlotOptions(
  data: readonly WageDatum[],
  { width, compact }: ChartSize,
): Plot.PlotOptions {
  const chartData = prepareRatioSeries(data)
  const startYear = min(chartData, (datum) => datum.year)
  const endYear = max(chartData, (datum) => datum.year)
  const start = chartData.filter((datum) => datum.year === startYear)
  const end = chartData.filter((datum) => datum.year === endYear)
  const points: RatioPoint[] = [...start, ...end]
  const values = points.map((datum) => datum.value)
  const narrow = width < 560
  const margins = chartMargins(width)
  const minValue = Math.floor((min(values) ?? 0.5) * 20) / 20 - 0.01
  const maxValue = Math.ceil((max(values) ?? 0.8) * 20) / 20 + 0.01

  return {
    width,
    height: compact ? 220 : narrow ? 290 : 320,
    ...margins,
    marginLeft: narrow ? 62 : 72,
    marginRight: narrow ? 76 : 112,
    x: {
      domain: [minValue, maxValue],
      label: '% dos ganhos',
      tickFormat: (value) => formatPercent(Number(value)),
      ticks: 5,
    },
    y: {
      domain: series.map((item) => item.label),
      label: null,
    },
    marks: [
      Plot.gridX({ stroke: chartColors.grid }),
      Plot.ruleY(start.map((datum) => ({ ...datum, end: end.find((item) => item.label === datum.label)?.value ?? datum.value })), {
        y: 'label',
        x1: 'value',
        x2: 'end',
        stroke: chartColors.primary,
        strokeOpacity: 0.55,
        strokeWidth: 5,
      }),
      Plot.dot(points, {
        x: 'value',
        y: 'label',
        fill: (datum) => datum.year === startYear ? chartColors.primary : chartColors.comparison,
        r: compact ? 2.5 : 3.5,
        title: (datum) => `${datum.label}, ${datum.year}: ${formatPercent(datum.value)}`,
      }),
      Plot.text(start, {
        x: 'value',
        y: 'label',
        text: (datum) => `${datum.year} · ${formatPercent(datum.value)}`,
        dx: -9,
        fill: chartColors.primary,
        fontWeight: 700,
        textAnchor: 'end',
      }),
      Plot.text(end, {
        x: 'value',
        y: 'label',
        text: (datum) => `${datum.year} · ${formatPercent(datum.value)}`,
        dx: 9,
        fill: chartColors.comparison,
        fontWeight: 700,
        textAnchor: 'start',
      }),
      ...(compact
        ? []
        : [
            Plot.tip(
              points,
              Plot.pointerX({
                x: 'value',
                y: 'label',
                title: (datum) => `${datum.label}\n${datum.year}\n${formatPercent(datum.value)}`,
              }),
            ),
          ]),
    ],
  }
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
        { component: 'Percentagem observada' as const, label, ratioLabel: item.label, value, year: datum.year },
        { component: 'Distância até 100%' as const, label, ratioLabel: item.label, value: 1 - value, year: datum.year },
      ]
    }),
  )
}

export function createWageRatiosStackedPlotOptions(
  data: readonly WageDatum[],
  { width, compact }: ChartSize,
): Plot.PlotOptions {
  const chartData = prepareWageRatioStacks(data)
  const narrow = width < 560

  return {
    width,
    height: compact ? 280 : narrow ? 350 : 390,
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
      Plot.barY(chartData, Plot.stackY({}, {
        x: 'year',
        y: 'value',
        fx: 'ratioLabel',
        fill: 'component',
        inset: narrow ? 1 : 2,
        title: (datum) => `${datum.ratioLabel}, ${datum.year}: ${formatPercent(datum.value)}`,
      })),
      ...(compact
        ? []
        : [
            Plot.tip(
              chartData,
              Plot.pointerX({
                x: 'year',
                y: 'value',
                fx: 'ratioLabel',
                title: (datum) => `${datum.ratioLabel}, ${datum.year}\n${datum.component}: ${formatPercent(datum.value)}`,
              }),
            ),
          ]),
    ],
  }
}

export function createWageRatiosChart(
  data: readonly WageDatum[],
  options: ChartSize,
) {
  return createPlotChart(createWageRatiosPlotOptions(data, options))
}

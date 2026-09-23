import * as Plot from '@observablehq/plot'
import { max } from 'd3'

import { createPlotChart } from './create-chart'
import { formatCurrency } from './format'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

export type WageDatum = {
  year: number
  minimum: number
  median: number | null
  mean: number | null
  minimumReal: number
  medianReal: number | null
  meanReal: number | null
}

export type WageBasis = 'nominal' | 'real'
export type WageFrequency = 'monthly' | 'annual14'

type WageMeasure = 'Salário mínimo' | 'Ganho mediano' | 'Ganho médio'

export type PreparedWageDatum = {
  measure: WageMeasure
  shortLabel: string
  value: number
  year: number
}

const measures: ReadonlyArray<{
  label: WageMeasure
  nominalKey: 'minimum' | 'median' | 'mean'
  realKey: 'minimumReal' | 'medianReal' | 'meanReal'
  shortLabel: string
}> = [
  { label: 'Salário mínimo', nominalKey: 'minimum', realKey: 'minimumReal', shortLabel: 'SMN' },
  { label: 'Ganho mediano', nominalKey: 'median', realKey: 'medianReal', shortLabel: 'Mediana' },
  { label: 'Ganho médio', nominalKey: 'mean', realKey: 'meanReal', shortLabel: 'Média' },
]

const measureColors = [chartColors.muted, chartColors.comparison, '#466eb6']

const contextBand = [{ start: 2010.5, end: 2014.5, label: 'Troika' }]
const contextLines = [
  { year: 2008, label: 'Crise 2008' },
  { year: 2022, label: 'Inflação 2022' },
]

export function prepareWageTrends(
  data: readonly WageDatum[],
  basis: WageBasis,
  frequency: WageFrequency = 'monthly',
): PreparedWageDatum[] {
  const multiplier = frequency === 'annual14' ? 14 : 1

  return data.flatMap((datum) =>
    measures.flatMap((measure) => {
      const value = datum[basis === 'nominal' ? measure.nominalKey : measure.realKey]

      return value === null
        ? []
        : [{ measure: measure.label, shortLabel: measure.shortLabel, value: value * multiplier, year: datum.year }]
    }),
  )
}

export function createWageTrendsPlotOptions(
  data: readonly WageDatum[],
  basis: WageBasis,
  frequency: WageFrequency,
  { width, compact }: ChartSize,
): Plot.PlotOptions {
  const chartData = prepareWageTrends(data, basis, frequency).filter((datum) => datum.year >= 2002)
  const referenceData = chartData.filter((datum) => datum.measure === 'Salário mínimo')
  const earningsData = chartData.filter((datum) => datum.measure !== 'Salário mínimo')
  const latestYear = max(chartData, (datum) => datum.year)
  const latest = chartData.filter((datum) => datum.year === latestYear)
  const latestReference = latest.filter((datum) => datum.measure === 'Salário mínimo')
  const latestEarnings = latest.filter((datum) => datum.measure !== 'Salário mínimo')
  const maxValue = max(chartData, (datum) => datum.value) ?? 1
  const narrow = width < 560
  const margins = chartMargins(width)
  const marks: Plot.Markish[] = [
    Plot.rect(contextBand, {
      x1: 'start',
      x2: 'end',
      y1: 0,
      y2: maxValue,
      fill: chartColors.highlight,
      fillOpacity: 0.18,
      stroke: chartColors.highlight,
      strokeOpacity: 0.35,
    }),
    Plot.ruleX(contextLines, {
      x: 'year',
      stroke: chartColors.highlight,
      strokeDasharray: '3,3',
      strokeOpacity: 0.85,
      strokeWidth: 1.5,
    }),
    Plot.text(contextBand, {
      x: (datum) => (datum.start + datum.end) / 2,
      y: maxValue,
      text: 'label',
      dy: 12,
      fill: chartColors.muted,
      fontSize: narrow ? 10 : 11,
      fontWeight: 700,
      textAnchor: 'middle',
    }),
    Plot.text(contextLines, {
      x: 'year',
      y: maxValue,
      text: 'label',
      dy: 12,
      fill: chartColors.muted,
      fontSize: narrow ? 10 : 11,
      fontWeight: 700,
      textAnchor: 'middle',
    }),
    Plot.gridY({ stroke: chartColors.grid }),
    Plot.lineY(referenceData, {
      x: 'year',
      y: 'value',
      stroke: chartColors.muted,
      strokeDasharray: '5,4',
      strokeWidth: 2,
    }),
    Plot.dot(referenceData, {
      x: 'year',
      y: 'value',
      fill: chartColors.muted,
      r: compact ? 2 : 2.5,
      title: (datum) => `${datum.measure}, ${datum.year}: ${formatCurrency(datum.value)}`,
    }),
    Plot.lineY(earningsData, {
      x: 'year',
      y: 'value',
      z: 'measure',
      stroke: 'measure',
      strokeWidth: 3,
    }),
    Plot.dot(earningsData, {
      x: 'year',
      y: 'value',
      fill: 'measure',
      r: compact ? 2.5 : 3.5,
      title: (datum) => `${datum.measure}, ${datum.year}: ${formatCurrency(datum.value)}`,
    }),
  ]

  if (!compact) {
    marks.push(
      Plot.text(latestEarnings, {
        x: 'year',
        y: 'value',
        text: 'shortLabel',
        dx: 9,
        fill: 'measure',
        fontWeight: 700,
        textAnchor: 'start',
      }),
      Plot.text(latestReference, {
        x: 'year',
        y: 'value',
        text: 'shortLabel',
        dx: 9,
        fill: chartColors.muted,
        fontWeight: 700,
        textAnchor: 'start',
      }),
      Plot.tip(
        chartData,
        Plot.pointerX({
          x: 'year',
          y: 'value',
          fill: 'measure',
          title: (datum) =>
            `${datum.measure}\n${datum.year}\n${formatCurrency(datum.value, 'EUR', { maximumFractionDigits: 1 })}`,
        }),
      ),
    )
  }

  return {
    width,
    height: compact ? 250 : narrow ? 360 : 430,
    ...margins,
    marginLeft: narrow ? 62 : 72,
    marginRight: narrow ? 66 : 100,
    color: {
      domain: measures.map((measure) => measure.label),
      range: measureColors,
      legend: true,
    },
    x: {
      domain: [2002, 2024],
      label: null,
      tickFormat: (value) => String(value),
      ticks: narrow ? 5 : 9,
    },
    y: {
      domain: [0, Math.ceil(maxValue / 200) * 200],
      grid: false,
      label:
        frequency === 'annual14'
          ? basis === 'real'
            ? 'Euros por ano, a preços de outubro de 2024 (14×)'
            : 'Euros por ano (14×)'
          : basis === 'real'
            ? 'Euros, a preços de outubro de 2024'
            : 'Euros por mês',
      tickFormat: (value) => formatCurrency(Number(value)),
      ticks: 6,
    },
    marks,
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createWageTrendsChart(
  data: readonly WageDatum[],
  basis: WageBasis,
  frequency: WageFrequency,
  options: ChartSize,
) {
  return createPlotChart(createWageTrendsPlotOptions(data, basis, frequency, options))
}

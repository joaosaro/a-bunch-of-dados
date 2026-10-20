import * as Plot from '@observablehq/plot'
import { max } from 'd3'

import type { TransactionsYearDatum } from '@/lib/housing/types'

import { createPlotChart } from './create-chart'
import { formatCompactNumber, formatNumber } from './format'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

export type TransactionsMeasure = 'count' | 'value'

type TransactionSegment = {
  year: number
  segment: 'Existentes' | 'Novos'
  value: number
}

const segmentColors = { Existentes: '#466eb6', Novos: '#c99a1e' }

/** Só anos completos: um ano com dois trimestres não é comparável com os outros. */
export function completeYears(data: readonly TransactionsYearDatum[]) {
  return data.filter((datum) => datum.quarters === 4)
}

export function prepareTransactionSegments(data: readonly TransactionsYearDatum[]): TransactionSegment[] {
  return completeYears(data).flatMap((datum) => [
    { year: datum.year, segment: 'Existentes' as const, value: datum.existentes },
    { year: datum.year, segment: 'Novos' as const, value: datum.novos },
  ])
}

export function createTransactionsPlotOptions(
  data: readonly TransactionsYearDatum[],
  measure: TransactionsMeasure,
  { width }: ChartSize,
): Plot.PlotOptions {
  const years = completeYears(data)
  const narrow = width < 560
  const yearDomain = years.map((datum) => datum.year)
  const record = years.reduce((best, datum) =>
    (measure === 'count' ? datum.total > best.total : datum.valueMillions > best.valueMillions) ? datum : best,
  )
  const xAxis = {
    domain: yearDomain,
    label: null,
    // Em ecrãs estreitos, um ano em cada dois para as etiquetas não se tocarem.
    ticks: narrow ? yearDomain.filter((year) => year % 2 === 1) : yearDomain,
    tickFormat: (value: number) => (narrow ? `’${String(value).slice(2)}` : String(value)),
    padding: 0.18,
  }

  if (measure === 'value') {
    const yMax = Math.ceil((max(years, (datum) => datum.valueMillions) ?? 1) / 5000) * 5000

    return {
      width,
      height: narrow ? 320 : 380,
      ...chartMargins(width),
      marginRight: 16,
      x: xAxis,
      y: {
        domain: [0, yMax],
        label: 'Valor das transações, milhões de euros (M€)',
        tickFormat: (value: number) => formatNumber(value, { maximumFractionDigits: 0 }),
        grid: true,
      },
      marks: [
        Plot.barY(years, {
          x: 'year',
          y: 'valueMillions',
          fill: (datum: TransactionsYearDatum) => (datum === record ? chartColors.comparison : '#466eb6'),
          rx: 4,
          tip: true,
          title: (datum: TransactionsYearDatum) =>
            `${datum.year}\n${formatNumber(datum.valueMillions, { maximumFractionDigits: 0 })} M€\nValor médio: ${formatNumber(datum.averageValue, { maximumFractionDigits: 0 })} €`,
        }),
        Plot.text([record], {
          x: 'year',
          y: 'valueMillions',
          text: (datum: TransactionsYearDatum) => `${formatNumber(datum.valueMillions / 1000)} mil M€`,
          dy: -10,
          fill: chartColors.text,
          fontWeight: 800,
          textAnchor: 'end',
        }),
        Plot.ruleY([0], { stroke: chartColors.muted }),
      ],
    }
  }

  const yMax = Math.ceil((max(years, (datum) => datum.total) ?? 1) / 25000) * 25000

  return {
    width,
    height: narrow ? 340 : 400,
    ...chartMargins(width),
    marginRight: 16,
    x: xAxis,
    y: {
      domain: [0, yMax],
      label: 'Casas vendidas por ano',
      tickFormat: (value: number) => formatCompactNumber(value),
      grid: true,
    },
    color: { domain: ['Existentes', 'Novos'], range: [segmentColors.Existentes, segmentColors.Novos], legend: true },
    marks: [
      Plot.barY(
        prepareTransactionSegments(data),
        Plot.stackY({
          x: 'year',
          y: 'value',
          fill: 'segment',
          order: ['Existentes', 'Novos'],
          // Espaço de 2px entre segmentos, para separar sem depender só da cor.
          insetTop: 1,
          insetBottom: 1,
          tip: true,
          title: (datum: TransactionSegment) => `${datum.year}\n${datum.segment}: ${formatNumber(datum.value, { maximumFractionDigits: 0 })}`,
        }),
      ),
      Plot.text([record], {
        x: 'year',
        y: 'total',
        text: (datum: TransactionsYearDatum) =>
          narrow ? formatCompactNumber(datum.total) : formatNumber(datum.total, { maximumFractionDigits: 0 }),
        dx: -4,
        dy: -10,
        fill: chartColors.text,
        fontWeight: 800,
        textAnchor: 'end',
      }),
      Plot.ruleY([0], { stroke: chartColors.muted }),
    ],
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createTransactionsChart(data: readonly TransactionsYearDatum[], measure: TransactionsMeasure, size: ChartSize) {
  return createPlotChart(createTransactionsPlotOptions(data, measure, size))
}

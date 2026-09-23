import * as Plot from '@observablehq/plot'
import { extent, max } from 'd3'

import { createPlotChart } from './create-chart'
import { formatCompactNumber, formatDate, formatNumber } from './format'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

export type MonthlyReadershipDatum = {
  month: string
  readers: number
}

type PreparedReadershipDatum = MonthlyReadershipDatum & {
  date: Date
}

export function prepareReadershipTrend(
  data: readonly MonthlyReadershipDatum[],
): PreparedReadershipDatum[] {
  return data.map((datum) => ({ ...datum, date: new Date(`${datum.month}T00:00:00Z`) }))
}

export function createReadershipTrendPlotOptions(
  data: readonly MonthlyReadershipDatum[],
  { width, compact }: ChartSize,
): Plot.PlotOptions {
  const chartData = prepareReadershipTrend(data)
  const [firstDate, lastDate] = extent(chartData, (datum) => datum.date)
  const maxReaders = max(chartData, (datum) => datum.readers) ?? 1
  const latest = chartData.at(-1)
  const narrow = width < 560
  const margins = chartMargins(width)
  const marks: Plot.Markish[] = [
    Plot.gridY({ stroke: chartColors.grid }),
    Plot.ruleY([0], { stroke: chartColors.muted }),
    Plot.areaY(chartData, {
      x: 'date',
      y: 'readers',
      fill: chartColors.primary,
      fillOpacity: 0.12,
    }),
    Plot.lineY(chartData, {
      x: 'date',
      y: 'readers',
      stroke: chartColors.primary,
      strokeWidth: 3,
    }),
    Plot.dot(chartData, {
      x: 'date',
      y: 'readers',
      fill: chartColors.primary,
      r: compact ? 3 : 4,
      title: (datum) =>
        `${formatDate(datum.date, { month: 'long', year: 'numeric' })}: ${formatNumber(datum.readers)} leitores`,
    }),
  ]

  if (!compact && latest) {
    marks.push(
      Plot.text([latest], {
        x: 'date',
        y: 'readers',
        text: (datum) => formatCompactNumber(datum.readers),
        dx: 9,
        fill: chartColors.text,
        fontWeight: 700,
        textAnchor: 'start',
      }),
      Plot.tip(
        chartData,
        Plot.pointerX({
          x: 'date',
          y: 'readers',
          title: (datum) =>
            `${formatDate(datum.date, { month: 'long', year: 'numeric' })}\n${formatNumber(datum.readers)} leitores`,
        }),
      ),
    )
  }

  return {
    width,
    height: compact ? 240 : narrow ? 330 : 390,
    ...margins,
    marginRight: narrow ? 58 : 78,
    x: {
      domain: firstDate && lastDate ? [firstDate, lastDate] : undefined,
      label: '2026',
      tickFormat: (value) => formatDate(value as Date, { month: 'short' }),
      ticks: narrow ? 4 : 8,
    },
    y: {
      domain: [0, Math.ceil(maxReaders / 10_000) * 10_000],
      label: 'Leitores mensais',
      tickFormat: (value) => formatCompactNumber(Number(value)),
      ticks: 5,
    },
    marks,
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createReadershipTrendChart(
  data: readonly MonthlyReadershipDatum[],
  options: ChartSize,
) {
  return createPlotChart(createReadershipTrendPlotOptions(data, options))
}


import * as Plot from '@observablehq/plot'
import { extent, max } from 'd3'

import { createPlotChart } from './create-chart'
import type { Percentile, PercentileDatum } from './create-percentile-trends-chart'
import { formatNumber } from './format'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

export type RatioSeriesInput = {
  label: string
  color: string
  data: readonly PercentileDatum[]
  /** Years after which the series breaks (the line is not joined across them). */
  breaks?: readonly number[]
}

export type RatioAnnotation = {
  label: string
  series: string
  year: number
}

export type RatioDatum = {
  label: string
  segment: number
  value: number
  year: number
}

export function formatRatio(value: number) {
  return formatNumber(value, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

/** Ratio between two percentiles for every year where both exist (nominal values; the deflator cancels out). */
export function percentileRatios(
  data: readonly PercentileDatum[],
  numerator: Percentile = 90,
  denominator: Percentile = 10,
): Array<{ year: number; value: number }> {
  const byYear = new Map<number, Partial<Record<Percentile, number>>>()

  for (const datum of data) {
    byYear.set(datum.year, { ...byYear.get(datum.year), [datum.percentile]: datum.nominal })
  }

  return [...byYear]
    .flatMap(([year, values]) => {
      const top = values[numerator]
      const bottom = values[denominator]

      return top !== undefined && bottom ? [{ year, value: top / bottom }] : []
    })
    .sort((a, b) => a.year - b.year)
}

export function prepareRatioSeries(series: readonly RatioSeriesInput[]): RatioDatum[] {
  return series.flatMap(({ label, data, breaks = [] }) =>
    percentileRatios(data).map(({ year, value }) => ({
      label,
      segment: breaks.filter((afterYear) => year > afterYear).length,
      value,
      year,
    })),
  )
}

export function createPercentileRatioPlotOptions(
  series: readonly RatioSeriesInput[],
  annotations: readonly RatioAnnotation[],
  { width, compact }: ChartSize,
): Plot.PlotOptions {
  const chartData = prepareRatioSeries(series)
  const [minYear = 2000, maxYear = 2025] = extent(chartData, (datum) => datum.year)
  const maxValue = max(chartData, (datum) => datum.value) ?? 6
  const narrow = width < 560
  const lastPoints = series.flatMap(({ label }) => {
    const points = chartData.filter((datum) => datum.label === label)

    return points.length ? [points[points.length - 1]] : []
  })
  const notes = annotations.flatMap((note) => {
    const point = chartData.find((datum) => datum.label === note.series && datum.year === note.year)

    return point ? [{ ...point, note: note.label }] : []
  })

  return {
    width,
    height: compact ? 260 : narrow ? 320 : 380,
    ...chartMargins(width),
    marginLeft: narrow ? 40 : 48,
    marginRight: narrow ? 64 : 76,
    color: {
      domain: series.map(({ label }) => label),
      range: series.map(({ color }) => color),
      legend: true,
    },
    x: {
      domain: [minYear, maxYear],
      label: null,
      tickFormat: (value) => String(value),
      ticks: narrow ? 5 : 8,
    },
    y: {
      // Ratios start at 1 (P90 = P10), the natural floor for this measure.
      domain: [1, Math.ceil(maxValue)],
      grid: false,
      label: 'P90/P10 (vezes)',
      tickFormat: (value) => formatNumber(Number(value)),
      ticks: 5,
    },
    marks: [
      Plot.gridY({ stroke: chartColors.grid }),
      Plot.lineY(chartData, {
        x: 'year',
        y: 'value',
        z: (datum: RatioDatum) => `${datum.label}-${datum.segment}`,
        stroke: 'label',
        strokeWidth: 2,
      }),
      Plot.dot(chartData, { x: 'year', y: 'value', fill: 'label', r: compact ? 2.5 : 3.5 }),
      Plot.text(lastPoints, {
        x: 'year',
        y: 'value',
        text: (datum: RatioDatum) => `${datum.label}\n${formatRatio(datum.value)}`,
        dx: 8,
        fill: chartColors.text,
        fontWeight: 700,
        textAnchor: 'start',
      }),
      Plot.text(notes, {
        x: 'year',
        y: 'value',
        text: 'note',
        dy: 18,
        fill: chartColors.muted,
        fontSize: narrow ? 10 : 11,
        textAnchor: 'end',
      }),
      ...(compact
        ? []
        : [
            Plot.tip(
              chartData,
              Plot.pointer({
                x: 'year',
                y: 'value',
                title: (datum: RatioDatum) => `${datum.label}, ${datum.year}\nP90/P10: ${formatRatio(datum.value)}`,
              }),
            ),
          ]),
    ],
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createPercentileRatioChart(
  series: readonly RatioSeriesInput[],
  annotations: readonly RatioAnnotation[],
  options: ChartSize,
) {
  return createPlotChart(createPercentileRatioPlotOptions(series, annotations, options))
}

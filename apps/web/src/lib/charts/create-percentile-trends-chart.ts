import * as Plot from '@observablehq/plot'
import { extent, group, max } from 'd3'

import { createPlotChart } from './create-chart'
import { formatCurrency, formatNumber } from './format'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

export const percentiles = [10, 20, 30, 40, 50, 60, 70, 80, 90] as const

export type Percentile = (typeof percentiles)[number]

export type PercentileDatum = {
  year: number
  percentile: Percentile
  nominal: number
  real: number
}

/** `index` = real values rebased to 100 in `indexBaseYear`. */
export type PercentileBasis = 'nominal' | 'real' | 'index'

export type PreparedPercentileDatum = {
  label: string
  percentile: Percentile
  segment: number
  value: number
  year: number
}

export type PercentileChartConfig = {
  basis: PercentileBasis
  selected: readonly Percentile[]
  /** First year of the comparable series; the index starts here. */
  indexBaseYear: number
  /** Years after which the series breaks (lines are not joined across them). */
  breaks?: readonly { afterYear: number; label: string }[]
  /** Years flagged with a note (e.g. a method change) without breaking the line. */
  annotations?: readonly { year: number; label: string }[]
  /** Periods shaded as alternating vertical bands, labelled inside the plot area. */
  phases?: readonly { from: number; to: number; label: string; shortLabel?: string }[]
  yLabel: Record<PercentileBasis, string>
}

/** Ordinal teal ramp, light (P10) to dark (P90), OKLab-interpolated: monotone L, adjacent ΔL ≈ 0.05, light end 3.1:1 on white. */
export const percentileColors: Record<Percentile, string> = {
  10: '#5a9e95',
  20: '#4e8d85',
  30: '#437c75',
  40: '#386c65',
  50: '#2d5c56',
  60: '#234d48',
  70: '#193e3a',
  80: '#0f302c',
  90: '#06221f',
}

export function percentileLabel(percentile: Percentile) {
  return percentile === 50 ? 'P50 (mediana)' : `P${percentile}`
}

export function formatPercentileValue(value: number, basis: PercentileBasis) {
  return basis === 'index' ? formatNumber(value, { maximumFractionDigits: 1 }) : formatCurrency(value)
}

export function preparePercentileTrends(
  data: readonly PercentileDatum[],
  { basis, selected, indexBaseYear, breaks = [] }: Pick<PercentileChartConfig, 'basis' | 'selected' | 'indexBaseYear' | 'breaks'>,
): PreparedPercentileDatum[] {
  const wanted = new Set<Percentile>(selected)
  const base = new Map(
    data.filter((datum) => datum.year === indexBaseYear).map((datum) => [datum.percentile, datum.real]),
  )
  const segmentOf = (year: number) => breaks.filter((item) => year > item.afterYear).length

  return data.flatMap((datum) => {
    if (!wanted.has(datum.percentile)) return []
    if (basis === 'index' && datum.year < indexBaseYear) return []

    const baseValue = base.get(datum.percentile)
    const value =
      basis === 'nominal'
        ? datum.nominal
        : basis === 'real'
          ? datum.real
          : baseValue
            ? (datum.real / baseValue) * 100
            : null

    return value === null
      ? []
      : [{
          label: `P${datum.percentile}`,
          percentile: datum.percentile,
          segment: segmentOf(datum.year),
          value,
          year: datum.year,
        }]
  })
}

/** Nudges end labels apart so that no two sit closer than `minGap` (in data units). */
export function spreadLabels<T extends { value: number }>(items: readonly T[], minGap: number) {
  const sorted = [...items].sort((a, b) => a.value - b.value)
  let previous = -Infinity

  return sorted.map((item) => {
    const labelValue = Math.max(item.value, previous + minGap)
    previous = labelValue

    return { ...item, labelValue }
  })
}

export function createPercentileTrendsPlotOptions(
  data: readonly PercentileDatum[],
  config: PercentileChartConfig,
  { width, compact }: ChartSize,
): Plot.PlotOptions {
  const { annotations = [], basis, breaks = [], indexBaseYear, phases = [], yLabel } = config
  const chartData = preparePercentileTrends(data, config)
  const years = (basis === 'index' ? chartData : data).map((datum) => datum.year)
  const [minYear = indexBaseYear, maxYear = indexBaseYear] = extent(years)
  const [minValue = 0, maxValue = 1] = extent(chartData, (datum) => datum.value)
  const lower = basis === 'index' ? Math.min(minValue, 100) : minValue
  const yDomain = [lower - (maxValue - lower) * 0.06, maxValue + (maxValue - lower) * 0.04]
  const narrow = width < 560
  const margins = chartMargins(width)
  const height = compact ? 260 : narrow ? 380 : 460
  const plotHeight = height - margins.marginTop - margins.marginBottom
  const labelGap = ((yDomain[1] - yDomain[0]) / plotHeight) * 14
  const latestYear = max(chartData, (datum) => datum.year)
  const endLabels = spreadLabels(
    chartData.filter((datum) => datum.year === latestYear),
    labelGap,
  )
  const byYear = Array.from(group(chartData, (datum) => datum.year), ([year, values]) => ({
    year,
    top: max(values, (datum) => datum.value) ?? 0,
    lines: [...values].sort((a, b) => b.percentile - a.percentile),
  }))
  const visibleBreaks = breaks.filter((item) => item.afterYear >= minYear && item.afterYear < maxYear)
  const visibleAnnotations = annotations.filter((item) => item.year >= minYear && item.year <= maxYear)
  const visiblePhases = phases
    .filter((item) => item.to > minYear && item.from < maxYear)
    .map((item, index) => ({
      ...item,
      from: Math.max(item.from, minYear),
      to: Math.min(item.to, maxYear),
      shaded: index % 2 === 0,
    }))
  const phaseBoundaries = visiblePhases.slice(1).map((item) => item.from)

  const marks: Plot.Markish[] = [
    Plot.rect(visiblePhases.filter((item) => item.shaded), {
      // No y: the band spans the full plot height.
      x1: 'from',
      x2: 'to',
      fill: chartColors.grid,
      fillOpacity: 0.45,
    }),
    Plot.gridY({ stroke: chartColors.grid }),
    Plot.ruleX(phaseBoundaries, { stroke: chartColors.muted, strokeOpacity: 0.35 }),
    Plot.text(visiblePhases, {
      x: (item) => (item.from + item.to) / 2,
      frameAnchor: 'top',
      text: (item) => (narrow ? item.shortLabel ?? item.label : item.label),
      dy: 6,
      fill: chartColors.muted,
      fontSize: narrow ? 10 : 11,
      fontWeight: 700,
      lineAnchor: 'top',
      lineWidth: 12,
    }),
    Plot.ruleX(visibleBreaks, {
      x: (item) => item.afterYear + 1.5,
      stroke: chartColors.muted,
      strokeDasharray: '3,3',
      strokeOpacity: 0.7,
    }),
    Plot.text(visibleBreaks, {
      x: (item) => item.afterYear + 1.5,
      y: yDomain[1],
      text: 'label',
      dx: 5,
      dy: 4,
      fill: chartColors.muted,
      fontSize: narrow ? 10 : 11,
      fontWeight: 700,
      lineAnchor: 'top',
      textAnchor: 'start',
    }),
    Plot.ruleX(visibleAnnotations, {
      x: 'year',
      stroke: chartColors.muted,
      strokeDasharray: '1,3',
      strokeOpacity: 0.8,
    }),
    // Bottom corner: the end of the lines usually sits near the top.
    Plot.text(visibleAnnotations, {
      x: 'year',
      y: yDomain[0],
      text: 'label',
      dx: -5,
      dy: -4,
      fill: chartColors.muted,
      fontSize: narrow ? 10 : 11,
      fontWeight: 700,
      lineAnchor: 'bottom',
      textAnchor: 'end',
    }),
    Plot.lineY(chartData, {
      x: 'year',
      y: 'value',
      z: (datum) => `${datum.percentile}-${datum.segment}`,
      stroke: 'label',
      strokeWidth: (datum) => (datum.percentile === 50 ? 3 : 2),
    }),
    Plot.dot(chartData, {
      x: 'year',
      y: 'value',
      fill: 'label',
      r: compact ? 1.5 : 2,
    }),
  ]

  if (basis === 'index') {
    marks.push(Plot.ruleY([100], { stroke: chartColors.muted, strokeOpacity: 0.8 }))
  }

  if (!compact) {
    marks.push(
      Plot.text(endLabels, {
        x: 'year',
        y: 'labelValue',
        text: 'label',
        dx: 8,
        fill: chartColors.text,
        fontWeight: 700,
        textAnchor: 'start',
      }),
      Plot.ruleX(byYear, Plot.pointerX({ x: 'year', stroke: chartColors.muted, strokeOpacity: 0.6 })),
      Plot.tip(
        byYear,
        Plot.pointerX({
          x: 'year',
          y: 'top',
          title: (datum: (typeof byYear)[number]) =>
            [
              String(datum.year),
              ...datum.lines.map((line) => `${line.label}  ${formatPercentileValue(line.value, basis)}`),
            ].join('\n'),
        }),
      ),
    )
  }

  return {
    width,
    height,
    ...margins,
    marginLeft: narrow ? 62 : 74,
    marginRight: narrow ? 44 : 56,
    color: {
      domain: percentiles.map((percentile) => `P${percentile}`),
      range: percentiles.map((percentile) => percentileColors[percentile]),
    },
    x: {
      domain: [minYear, maxYear],
      label: null,
      tickFormat: (value) => String(value),
      ticks: narrow ? 5 : 8,
    },
    y: {
      domain: yDomain,
      grid: false,
      label: yLabel[basis],
      nice: true,
      tickFormat: (value) => formatPercentileValue(Number(value), basis),
      ticks: 6,
    },
    marks,
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createPercentileTrendsChart(
  data: readonly PercentileDatum[],
  config: PercentileChartConfig,
  options: ChartSize,
) {
  return createPlotChart(createPercentileTrendsPlotOptions(data, config, options))
}

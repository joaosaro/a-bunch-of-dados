import * as Plot from '@observablehq/plot'
import { extent, max, min, range } from 'd3'

import { formatMonth, type MonthlyPoint } from '@/lib/cabaz/monthly'

import { createPlotChart } from './create-chart'
import { formatNumber } from './format'
import { spreadLabelPositions } from './housing-theme'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

export type InflationSeries = {
  key: string
  label: string
  points: readonly MonthlyPoint[]
  /** A referência (o IPC total) vai a tinta escura e tracejada; a série em análise a coral. */
  role: 'reference' | 'focus'
}

type PreparedPoint = { key: string; label: string; date: Date; month: string; value: number; role: InflationSeries['role'] }

/** Passo das marcas do eixo (em fração: 0,01 = 1 ponto percentual) para um intervalo de taxas. */
export function tickStep(span: number) {
  return [0.01, 0.02, 0.05, 0.1, 0.2].find((step) => span / step <= 8) ?? 0.5
}

export const formatRate = (value: number, digits = 1) =>
  `${formatNumber(value * 100, { minimumFractionDigits: digits, maximumFractionDigits: digits })}%`

const toDate = (month: string) => new Date(`${month}-01T00:00:00Z`)

export function prepareInflationSeries(series: readonly InflationSeries[]): PreparedPoint[] {
  return series.flatMap((item) =>
    item.points.map((point) => ({
      key: item.key,
      label: item.label,
      date: toDate(point.month),
      month: point.month,
      value: point.value,
      role: item.role,
    })),
  )
}

/** Faixa a destacar (p. ex. o ano corrente), em meses «AAAA-MM». */
export type MonthBand = { from: string; to: string; label: string }

export function createMonthlyInflationPlotOptions(
  series: readonly InflationSeries[],
  band: MonthBand | null,
  { width, compact }: ChartSize,
  /** Séries anuais (pontos «AAAA-01»): eixo e dicas mostram só o ano e a taxa é média anual. */
  { annual = false }: { annual?: boolean } = {},
): Plot.PlotOptions {
  const formatPeriod = (month: string) => (annual ? month.slice(0, 4) : formatMonth(month))
  const points = prepareInflationSeries(series)
  const narrow = width < 560
  const values = points.map((point) => point.value)
  const yMin = Math.min(0, Math.floor(((min(values) ?? 0) * 100) / 2) * 2) / 100
  const yMax = Math.max(0.02, Math.ceil(((max(values) ?? 0) * 100) / 2) * 2) / 100
  const [firstDate, lastDate] = extent(points, (point) => point.date)
  const lastPoints = series.flatMap((item) => {
    const last = item.points.at(-1)
    return last ? [{ ...last, key: item.key, label: item.label, role: item.role, date: toDate(last.month) }] : []
  })
  const height = compact ? 260 : narrow ? 320 : 380
  const marginTop = 30
  const marginBottom = 40
  const plotHeight = height - marginTop - marginBottom
  const toPixel = (value: number) => marginTop + ((yMax - value) / (yMax - yMin)) * plotHeight
  const labelY = spreadLabelPositions(lastPoints.map((point) => toPixel(point.value)), 15)
  const strokeOf = (role: InflationSeries['role']) => (role === 'focus' ? chartColors.comparison : chartColors.text)

  const marks: Plot.Markish[] = []

  if (band && firstDate && lastDate) {
    const from = toDate(band.from)
    const to = new Date(Math.min(toDate(band.to).getTime(), lastDate.getTime()))
    marks.push(
      Plot.rectX([{ from, to }], { x1: 'from', x2: 'to', y1: yMin, y2: yMax, fill: chartColors.highlight, fillOpacity: 0.18 }),
      Plot.text([{ from }], {
        x: 'from',
        y: yMax,
        text: () => band.label,
        dx: 4,
        dy: 10,
        textAnchor: 'start',
        fill: chartColors.muted,
        fontSize: 11,
        fontWeight: 700,
      }),
    )
  }

  marks.push(
    Plot.gridY({ stroke: chartColors.grid }),
    Plot.ruleY([0], { stroke: chartColors.text, strokeOpacity: 0.5 }),
    ...series.map((item) =>
      Plot.lineY(
        points.filter((point) => point.key === item.key),
        {
          x: 'date',
          y: 'value',
          stroke: strokeOf(item.role),
          strokeWidth: item.role === 'focus' ? 2.5 : 2,
          strokeDasharray: item.role === 'reference' ? '5,3' : undefined,
        },
      ),
    ),
    Plot.dot(lastPoints, {
      x: 'date',
      y: 'value',
      r: 4,
      fill: (point: (typeof lastPoints)[number]) => strokeOf(point.role),
      stroke: 'var(--panel, #fff)',
      strokeWidth: 2,
    }),
    Plot.text(
      lastPoints.map((point, index) => ({ ...point, labelY: labelY[index] ?? toPixel(point.value) })),
      {
        x: 'date',
        y: (point: { labelY: number }) => yMax - ((point.labelY - marginTop) / plotHeight) * (yMax - yMin),
        text: (point: { label: string; value: number }) => (narrow ? formatRate(point.value) : `${point.label} ${formatRate(point.value)}`),
        dx: 8,
        textAnchor: 'start',
        fill: chartColors.text,
        fontWeight: 700,
        fontSize: 11,
      },
    ),
  )

  if (!compact) {
    marks.push(
      Plot.tip(
        points,
        Plot.pointerX({
          x: 'date',
          y: 'value',
          title: (point: PreparedPoint) => `${point.label}\n${formatPeriod(point.month)}: ${formatRate(point.value)}`,
        }),
      ),
    )
  }

  return {
    width,
    height,
    ...chartMargins(width),
    marginTop,
    marginBottom,
    marginRight: narrow ? 56 : 190,
    x: { label: null, ticks: narrow ? 4 : 8, tickFormat: (value: Date) => formatPeriod(value.toISOString().slice(0, 7)) },
    y: {
      domain: [yMin, yMax],
      label: annual ? 'Variação média anual' : 'Variação homóloga',
      tickFormat: (value: number) => formatRate(value, 0),
      // Marcas em pontos percentuais redondos, no máximo cerca de oito, para não repetir nem amontoar etiquetas.
      ticks: range(yMin, yMax + 1e-9, tickStep(yMax - yMin)),
    },
    marks,
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createMonthlyInflationChart(
  series: readonly InflationSeries[],
  band: MonthBand | null,
  size: ChartSize,
  options: { annual?: boolean } = {},
) {
  return createPlotChart(createMonthlyInflationPlotOptions(series, band, size, options))
}

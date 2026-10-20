import * as Plot from '@observablehq/plot'
import { group, max } from 'd3'

import { prepareBankValuations, type PreparedPricePoint, type PriceMode } from '@/lib/housing/series'
import { housingPlaces, type BankValuationDatum } from '@/lib/housing/types'

import { createPlotChart } from './create-chart'
import { formatCurrency, formatDate, formatNumber } from './format'
import { placeColors, placeDash, spreadLabelPositions } from './housing-theme'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

const troika = [{ start: new Date('2011-05-01'), end: new Date('2014-05-01'), label: 'Troika' }]

function formatValue(value: number, mode: PriceMode) {
  return mode === 'index' ? formatNumber(value, { maximumFractionDigits: 0 }) : `${formatCurrency(value)}/m²`
}

export function createCityPricesPlotOptions(
  data: readonly BankValuationDatum[],
  mode: PriceMode,
  { width, compact }: ChartSize,
): Plot.PlotOptions {
  const points = prepareBankValuations(data, mode)
  const narrow = width < 560
  const height = compact ? 260 : narrow ? 380 : 440
  const margins = chartMargins(width)
  const marginRight = narrow ? 92 : 128
  const yMax = Math.ceil((max(points, (datum) => datum.value) ?? 1) / (mode === 'index' ? 25 : 500)) * (mode === 'index' ? 25 : 500)
  const yMin = mode === 'index' ? 50 : 0
  const innerHeight = height - margins.marginTop - margins.marginBottom
  const unitsPerPixel = (yMax - yMin) / innerHeight

  const latest = [...group(points, (datum) => datum.place).values()].map((series) => series.at(-1) as PreparedPricePoint)
  const labelY = spreadLabelPositions(
    latest.map((datum) => datum.value),
    15 * unitsPerPixel,
  )
  const labels = latest.map((datum, index) => ({
    ...datum,
    labelY: labelY[index] ?? datum.value,
    text: narrow ? datum.place : `${datum.place} ${formatValue(datum.value, mode)}`,
  }))

  const marks: Plot.Markish[] = [
    Plot.rectX(troika, {
      x1: 'start',
      x2: 'end',
      y1: yMin,
      y2: yMax,
      fill: chartColors.highlight,
      fillOpacity: 0.16,
    }),
    Plot.text(troika, {
      x: (datum) => new Date((datum.start.getTime() + datum.end.getTime()) / 2),
      y: yMax,
      text: 'label',
      dy: 10,
      fill: chartColors.muted,
      fontSize: 11,
      fontWeight: 700,
    }),
    Plot.gridY({ stroke: chartColors.grid }),
  ]

  if (mode === 'index') {
    marks.push(
      Plot.ruleY([100], { stroke: chartColors.muted, strokeOpacity: 0.6 }),
      Plot.ruleX([new Date('2019-08-01')], { stroke: chartColors.muted, strokeDasharray: '2,3' }),
    )
  }

  for (const place of housingPlaces) {
    marks.push(
      Plot.lineY(
        points.filter((datum) => datum.place === place),
        {
          x: 'date',
          y: 'value',
          stroke: placeColors[place],
          strokeDasharray: placeDash[place],
          strokeWidth: place === 'Portugal' ? 1.75 : 2,
        },
      ),
    )
  }

  marks.push(
    Plot.dot(latest, { x: 'date', y: 'value', fill: (datum: PreparedPricePoint) => placeColors[datum.place], r: 4, stroke: 'var(--panel, #fff)', strokeWidth: 2 }),
    Plot.link(labels, { x1: 'date', y1: 'value', x2: 'date', y2: 'labelY', stroke: chartColors.grid }),
    Plot.text(labels, {
      x: 'date',
      y: 'labelY',
      text: 'text',
      dx: 10,
      fill: chartColors.text,
      fontWeight: 700,
      textAnchor: 'start',
    }),
  )

  if (!compact) {
    marks.push(
      Plot.tip(
        points,
        Plot.pointerX({
          x: 'date',
          y: 'value',
          stroke: (datum: PreparedPricePoint) => placeColors[datum.place],
          title: (datum: PreparedPricePoint) =>
            `${datum.place}\n${formatDate(datum.date, { month: 'long', year: 'numeric' })}\n${formatValue(datum.value, mode)}`,
        }),
      ),
    )
  }

  return {
    width,
    height,
    ...margins,
    marginRight,
    marginLeft: narrow ? 56 : 68,
    x: { label: null, ticks: narrow ? 4 : 8, tickFormat: (value: Date) => String(value.getUTCFullYear()) },
    y: {
      domain: [yMin, yMax],
      label: mode === 'index' ? 'Índice, agosto de 2019 = 100' : mode === 'real' ? '€/m², a preços de agosto de 2026' : '€/m²',
      tickFormat: (value: number) => (mode === 'index' ? formatNumber(value) : formatCurrency(value)),
      ticks: 6,
    },
    marks,
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createCityPricesChart(data: readonly BankValuationDatum[], mode: PriceMode, size: ChartSize) {
  return createPlotChart(createCityPricesPlotOptions(data, mode, size))
}

import * as Plot from '@observablehq/plot'

import { housingPlaces, type HousingPlace } from '@/lib/housing/types'

import { createPlotChart } from './create-chart'
import { formatNumber } from './format'
import { placeColors, placeDash, spreadLabelPositions } from './housing-theme'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

export type RentByPlaceRow = { year: number; place: HousingPlace; share: number }

type Point = RentByPlaceRow & { date: Date; value: number }

const pct = (value: number) => `${formatNumber(value, { maximumFractionDigits: 0 })}%`

/** Renda mediana de um contrato novo em % do salário mediano, por local e por ano: uma linha por local. */
export function createRentByPlacePlotOptions(rows: readonly RentByPlaceRow[], { width, compact }: ChartSize): Plot.PlotOptions {
  const narrow = width < 560
  const height = compact ? 260 : narrow ? 340 : 380
  const margins = chartMargins(width)
  const marginRight = narrow ? 96 : 130
  const points: Point[] = rows.map((row) => ({ ...row, date: new Date(Date.UTC(row.year, 6, 1)), value: row.share * 100 }))
  const yMax = Math.ceil((Math.max(...points.map((point) => point.value)) + 5) / 10) * 10
  const unitsPerPixel = yMax / (height - margins.marginTop - margins.marginBottom)
  const lastYear = Math.max(...points.map((point) => point.year))
  const latest = points.filter((point) => point.year === lastYear)
  // Portugal e Coimbra ficam quase no mesmo valor: as etiquetas afastam-se e uma linha fina liga-as ao ponto.
  const labelY = spreadLabelPositions(
    latest.map((point) => point.value),
    15 * unitsPerPixel,
  )
  const labels = latest.map((point, index) => ({
    ...point,
    labelY: labelY[index] ?? point.value,
    text: `${point.place} ${pct(point.value)}`,
  }))

  const marks: Plot.Markish[] = [
    Plot.gridY({ stroke: chartColors.grid }),
    Plot.ruleY([0], { stroke: chartColors.muted }),
    Plot.ruleY([50], { stroke: chartColors.muted, strokeDasharray: '3,3' }),
    ...housingPlaces.map((place) =>
      Plot.lineY(
        points.filter((point) => point.place === place),
        { x: 'date', y: 'value', stroke: placeColors[place], strokeDasharray: placeDash[place], strokeWidth: place === 'Portugal' ? 1.75 : 2.25 },
      ),
    ),
    Plot.dot(points, { x: 'date', y: 'value', fill: (point: Point) => placeColors[point.place], r: 3 }),
    Plot.link(labels, { x1: 'date', y1: 'value', x2: 'date', y2: 'labelY', stroke: chartColors.grid }),
    Plot.text(labels, { x: 'date', y: 'labelY', text: 'text', dx: 10, textAnchor: 'start', fill: chartColors.text, fontWeight: 700 }),
  ]

  if (!compact) {
    marks.push(
      Plot.tip(
        points,
        Plot.pointer({
          x: 'date',
          y: 'value',
          stroke: (point: Point) => placeColors[point.place],
          title: (point: Point) => `${point.place}, ${point.year}\n${pct(point.value)} do salário mediano`,
        }),
      ),
    )
  }

  return {
    width,
    height,
    ...margins,
    marginRight,
    x: {
      label: null,
      ticks: [...new Set(points.map((point) => point.year))].map((year) => new Date(Date.UTC(year, 6, 1))),
      tickFormat: (value: Date) => String(value.getUTCFullYear()),
    },
    y: { domain: [0, yMax], label: 'Renda, % do salário mediano bruto', ticks: 5, tickFormat: (value: number) => `${value}%` },
    marks,
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createRentByPlaceChart(rows: readonly RentByPlaceRow[], size: ChartSize) {
  return createPlotChart(createRentByPlacePlotOptions(rows, size))
}

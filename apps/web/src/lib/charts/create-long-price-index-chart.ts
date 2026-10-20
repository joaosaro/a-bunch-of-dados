import * as Plot from '@observablehq/plot'
import { max, maxIndex, minIndex } from 'd3'

import { formatQuarter } from '@/lib/housing/series'
import type { LongPriceIndexDatum } from '@/lib/housing/types'

import { createPlotChart } from './create-chart'
import { formatNumber } from './format'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

export type LongIndexBasis = 'real' | 'nominal'

type PreparedIndexPoint = {
  date: Date
  quarter: string
  value: number
  basis: LongPriceIndexDatum['basis']
}

export function prepareLongPriceIndex(data: readonly LongPriceIndexDatum[], basis: LongIndexBasis): PreparedIndexPoint[] {
  return data.map((datum) => ({
    date: new Date(datum.date),
    quarter: datum.quarter,
    value: datum[basis],
    basis: datum.basis,
  }))
}

/** Pontos a anotar: último valor, mínimo pós-2008 e máximo anterior a 2014. */
export function findLongIndexHighlights(points: readonly PreparedIndexPoint[]) {
  const before2014 = points.filter((point) => point.date.getUTCFullYear() < 2014)
  const after2008 = points.filter((point) => point.date.getUTCFullYear() >= 2008)

  return {
    previousPeak: before2014[maxIndex(before2014, (point) => point.value)],
    trough: after2008[minIndex(after2008, (point) => point.value)],
    latest: points.at(-1),
  }
}

export function createLongPriceIndexPlotOptions(
  data: readonly LongPriceIndexDatum[],
  basis: LongIndexBasis,
  { width, compact }: ChartSize,
): Plot.PlotOptions {
  const points = prepareLongPriceIndex(data, basis)
  // A ligação entre os dois troços repete o primeiro ponto de transação no troço de oferta.
  const offer = points.filter((point) => point.basis === 'oferta')
  const transaction = points.filter((point) => point.basis === 'transacao')
  const offerWithJoin = transaction[0] ? [...offer, transaction[0]] : offer
  const { previousPeak, trough, latest } = findLongIndexHighlights(points)
  const above = [
    previousPeak && { ...previousPeak, label: `Pico de ${previousPeak.date.getUTCFullYear()}` },
  ].filter((item): item is NonNullable<typeof item> => Boolean(item))
  const below = [
    trough && { ...trough, label: `Mínimo, ${formatQuarter(trough.quarter)}` },
  ].filter((item): item is NonNullable<typeof item> => Boolean(item))
  const current = [
    latest && { ...latest, label: `${formatQuarter(latest.quarter)}: ${formatNumber(latest.value, { maximumFractionDigits: 0 })}` },
  ].filter((item): item is NonNullable<typeof item> => Boolean(item))
  const highlights = [...above, ...below, ...current]
  const narrow = width < 560
  const yMax = Math.ceil((max(points, (point) => point.value) ?? 1) / 50) * 50
  const offerEnd = new Date('2008-01-01')

  const marks: Plot.Markish[] = [
    Plot.rectX([{ start: points[0]?.date, end: offerEnd }], {
      x1: 'start',
      x2: 'end',
      y1: 0,
      y2: yMax,
      fill: chartColors.grid,
      fillOpacity: 0.45,
    }),
    Plot.text([{ x: points[0]?.date }], {
      x: 'x',
      y: yMax,
      text: () => (narrow ? 'Preços pedidos' : 'Até 2007: preços pedidos (anúncios)'),
      dx: 6,
      dy: 10,
      textAnchor: 'start',
      fill: chartColors.muted,
      fontSize: 11,
      fontWeight: 700,
    }),
    Plot.text([{ x: offerEnd }], {
      x: 'x',
      y: yMax,
      text: () => (narrow ? 'Escrituras' : 'Desde 2008: preços de escritura'),
      dx: 6,
      dy: 10,
      textAnchor: 'start',
      fill: chartColors.muted,
      fontSize: 11,
      fontWeight: 700,
    }),
    Plot.gridY({ stroke: chartColors.grid }),
    Plot.ruleY([100], { stroke: chartColors.muted, strokeOpacity: 0.7 }),
    Plot.lineY(offerWithJoin, {
      x: 'date',
      y: 'value',
      stroke: chartColors.primary,
      strokeDasharray: '4,3',
      strokeWidth: 2,
    }),
    Plot.lineY(transaction, { x: 'date', y: 'value', stroke: chartColors.primary, strokeWidth: 2.5 }),
    Plot.dot(highlights, { x: 'date', y: 'value', fill: chartColors.comparison, r: 4.5, stroke: 'var(--panel, #fff)', strokeWidth: 2 }),
    Plot.text(above, { x: 'date', y: 'value', text: 'label', lineAnchor: 'bottom', dy: -10, fill: chartColors.text, fontWeight: 700 }),
    Plot.text(below, { x: 'date', y: 'value', text: 'label', lineAnchor: 'top', dy: 10, fill: chartColors.text, fontWeight: 700 }),
    Plot.text(current, {
      x: 'date',
      y: 'value',
      text: 'label',
      lineAnchor: 'bottom',
      textAnchor: 'end',
      dy: -10,
      fill: chartColors.text,
      fontWeight: 700,
    }),
  ]

  if (!compact) {
    marks.push(
      Plot.tip(
        points,
        Plot.pointerX({
          x: 'date',
          y: 'value',
          title: (point: PreparedIndexPoint) =>
            `${formatQuarter(point.quarter)}\nÍndice: ${formatNumber(point.value, { maximumFractionDigits: 1 })}\n${
              point.basis === 'oferta' ? 'Preços pedidos' : 'Preços de transação'
            }`,
        }),
      ),
    )
  }

  return {
    width,
    height: compact ? 260 : narrow ? 340 : 420,
    ...chartMargins(width),
    marginRight: narrow ? 16 : 24,
    x: { label: null, ticks: narrow ? 5 : 10, tickFormat: (value: Date) => String(value.getUTCFullYear()) },
    y: {
      domain: [0, yMax],
      label: basis === 'real' ? 'Índice real (2010 = 100), descontada a inflação' : 'Índice nominal (2010 = 100)',
      ticks: 6,
    },
    marks,
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createLongPriceIndexChart(data: readonly LongPriceIndexDatum[], basis: LongIndexBasis, size: ChartSize) {
  return createPlotChart(createLongPriceIndexPlotOptions(data, basis, size))
}

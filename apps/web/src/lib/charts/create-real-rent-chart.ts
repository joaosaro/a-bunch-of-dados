import * as Plot from '@observablehq/plot'

import { formatInteger } from '../format'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

export type RealRentYear = { year: number; realRent: number }
export type LawMark = { year: number; label: string; short: string; key?: boolean }

type Point = RealRentYear & { date: Date }

const toDate = (year: number) => new Date(Date.UTC(year, 6, 1))

/**
 * Renda real (IPC das rendas ÷ IPC total, `baseYear` = 100), com as leis marcadas no tempo. Só entram as leis dentro dos
 * anos da série, para o eixo começar e acabar com ela.
 */
export function createRealRentPlotOptions(
  series: readonly RealRentYear[],
  laws: readonly LawMark[],
  { width }: ChartSize,
  baseYear: number,
): Plot.PlotOptions {
  const narrow = width < 560
  const points: Point[] = series.map((row) => ({ ...row, date: toDate(row.year) }))
  const first = points[0]!
  const last = points.at(-1)!
  const shown = laws.filter(
    (law) => law.year >= first.year && law.year <= last.year && (!narrow || law.key),
  )
  const peak = points.reduce((best, point) => (point.realRent > best.realRent ? point : best))
  // Espaço acima do máximo da série para as três filas de etiquetas das leis e para a etiqueta do pico. A fila de cima
  // fica para a lei logo a seguir ao pico (a que lhe fica mais perto), em qualquer largura.
  const yMax = Math.ceil(peak.realRent / 20) * 20 + 60
  const yTicks = [0, 50, 100, 150, 200, 250].filter((tick) => tick <= yMax - 40)
  const afterPeak = Math.max(
    0,
    shown.findIndex((law) => law.year > peak.year),
  )
  const lawLabels = shown.map((law, position) => ({
    ...law,
    date: toDate(law.year),
    y: yMax - ((((position - afterPeak) % 3) + 3) % 3) * 12 - 4,
  }))
  const [firstLabel, ...otherLabels] = lawLabels
  const trough = points.reduce((best, point) => (point.realRent < best.realRent ? point : best))
  // O pico, o mínimo e o último ano; nas pontas do eixo, a etiqueta encosta para dentro.
  const labelled = [
    { ...peak, text: `${peak.year}: ${formatInteger(peak.realRent)}`, anchor: 'bottom' as const },
    {
      ...trough,
      text: `${trough.year}: ${formatInteger(trough.realRent)}`,
      anchor: 'top' as const,
    },
    { ...last, text: `${last.year}: ${formatInteger(last.realRent)}`, anchor: 'bottom' as const },
  ].filter(
    (point, position, all) => all.findIndex((other) => other.year === point.year) === position,
  )
  const textAnchorOf = (point: Point) => {
    if (point.year === first.year) {
      return 'start'
    }
    return point.year === last.year ? 'end' : 'middle'
  }

  const marks: Plot.Markish[] = [
    Plot.gridY({ stroke: chartColors.grid }),
    Plot.ruleY([0], { stroke: chartColors.muted }),
    Plot.ruleY([100], { stroke: chartColors.muted, strokeDasharray: '3,3' }),
    Plot.ruleX(lawLabels, {
      x: 'date',
      y1: 0,
      y2: (law: (typeof lawLabels)[number]) => law.y - 10,
      stroke: chartColors.grid,
      strokeWidth: 1,
    }),
    ...[
      { labels: firstLabel ? [firstLabel] : [], anchor: 'start' as const },
      { labels: otherLabels, anchor: 'middle' as const },
    ].map(({ labels, anchor }) =>
      Plot.text(labels, {
        x: 'date',
        y: 'y',
        text: (law: (typeof lawLabels)[number]) => (narrow ? law.short : law.label),
        textAnchor: anchor,
        fill: chartColors.muted,
        fontSize: 11,
      }),
    ),
    Plot.lineY(points, { x: 'date', y: 'realRent', stroke: chartColors.primary, strokeWidth: 2.5 }),
    Plot.dot(labelled, {
      x: 'date',
      y: 'realRent',
      r: 4.5,
      fill: chartColors.comparison,
      stroke: 'var(--panel, #fff)',
      strokeWidth: 2,
    }),
    ...labelled.map((point) =>
      Plot.text([point], {
        x: 'date',
        y: 'realRent',
        text: 'text',
        lineAnchor: point.anchor,
        dy: point.anchor === 'bottom' ? -10 : 10,
        textAnchor: textAnchorOf(point),
        fill: chartColors.text,
        fontWeight: 700,
      }),
    ),
    // Na ponta direita e por baixo da linha tracejada: nos últimos anos a série está acima de 100 e não lhe toca.
    Plot.text([{ date: last.date, value: 100 }], {
      x: 'date',
      y: 'value',
      text: () => `Nível de ${baseYear}`,
      lineAnchor: 'top',
      dy: 6,
      textAnchor: 'end',
      fill: chartColors.muted,
      fontSize: 11,
    }),
  ]

  marks.push(
    Plot.tip(
      points,
      Plot.pointerX({
        x: 'date',
        y: 'realRent',
        title: (point: Point) =>
          [
            String(point.year),
            `Renda real: ${formatInteger(point.realRent)} (${baseYear} = 100)`,
          ].join('\n'),
      }),
    ),
  )

  return {
    width,
    height: narrow ? 340 : 400,
    ...chartMargins(width),
    marginRight: narrow ? 24 : 40,
    x: {
      label: null,
      ticks: narrow ? 5 : 10,
      tickFormat: (value: Date) => String(value.getUTCFullYear()),
    },
    y: { domain: [0, yMax], label: `Renda real, ${baseYear} = 100`, ticks: yTicks },
    marks,
  }
}

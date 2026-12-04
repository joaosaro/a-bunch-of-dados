import * as Plot from '@observablehq/plot'

import { formatInteger } from '../format'
import { degrees, monthName, type CycleRow } from '../temperatura/temperatura'
import { temperatureColors } from './create-warming-by-month-chart'
import { chartColors } from './theme'
import type { ChartSize } from './types'

export const cycleSeries = [
  { key: 'tmax', label: 'Média das máximas', short: 'Média das\nmáximas', tip: 'Máximas' },
  { key: 'tmed', label: 'Temperatura média', short: 'Temperatura\nmédia', tip: 'Média' },
  { key: 'tmin', label: 'Média das mínimas', short: 'Média das\nmínimas', tip: 'Mínimas' },
] as const

type CycleKey = (typeof cycleSeries)[number]['key']

const strokeOf: Record<CycleKey, string> = {
  tmax: temperatureColors.tmax,
  tmed: chartColors.text,
  tmin: temperatureColors.tmin,
}

/** A dica de um mês, com os três valores; em ecrãs estreitos, nomes curtos para caber. */
export const cycleTitle = (row: CycleRow, narrow = false) =>
  [
    monthName(row.month),
    ...cycleSeries.map(
      (series) => `${narrow ? series.tip : series.label}: ${degrees(row[series.key])}`,
    ),
  ].join('\n')

/** O ano normal: três linhas pelos 12 meses, com a faixa entre máximas e mínimas e a sua largura em dois meses. */
export function createAnnualCyclePlotOptions(
  rows: readonly CycleRow[],
  /** Os meses em que se escreve a largura da faixa. */
  rangeMonths: readonly number[],
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const last = rows.at(-1)!
  const low = Math.floor(Math.min(...rows.map((row) => row.tmin)) / 5) * 5
  const high = Math.ceil(Math.max(...rows.map((row) => row.tmax)) / 5) * 5
  const annotated = rows.filter((row) => rangeMonths.includes(row.month))
  const widestRange = Math.max(...annotated.map((row) => row.range))

  return {
    width,
    height: narrow ? 330 : 390,
    marginTop: 24,
    marginBottom: 30,
    marginLeft: narrow ? 30 : 40,
    marginRight: narrow ? 74 : 130,
    x: {
      domain: [1, 12],
      ticks: narrow ? [1, 3, 5, 7, 9, 11] : rows.map((row) => row.month),
      tickSize: 0,
      tickPadding: 8,
      label: null,
      tickFormat: (value: number) => monthName(value).slice(0, 3),
    },
    y: {
      domain: [low, high],
      label: '°C',
      ticks: 6,
      tickSize: 0,
      tickFormat: (value: number) => formatInteger(value),
    },
    marks: [
      Plot.gridY({ ticks: 6, stroke: chartColors.grid, strokeOpacity: 1 }),
      Plot.areaY(rows, {
        x: 'month',
        y1: 'tmin',
        y2: 'tmax',
        fill: chartColors.muted,
        fillOpacity: 0.12,
      }),
      ...cycleSeries.map((series) =>
        Plot.lineY(rows, {
          x: 'month',
          y: series.key,
          stroke: strokeOf[series.key],
          strokeWidth: 2,
          strokeDasharray: series.key === 'tmed' ? '5,4' : undefined,
        }),
      ),
      ...cycleSeries.map((series) =>
        Plot.dot([last], {
          x: 'month',
          y: series.key,
          r: 4,
          fill: strokeOf[series.key],
          stroke: 'var(--panel, #fff)',
          strokeWidth: 2,
        }),
      ),
      ...cycleSeries.map((series) =>
        Plot.text([last], {
          x: 'month',
          y: series.key,
          text: () => (narrow ? series.short : series.label),
          textAnchor: 'start',
          dx: 8,
          fontSize: 11,
          fontWeight: 700,
          fill: chartColors.text,
        }),
      ),
      // A largura da faixa: um traço de uma linha à outra, com o valor entre a média e as máximas.
      Plot.ruleX(annotated, {
        x: 'month',
        y1: 'tmin',
        y2: 'tmax',
        stroke: chartColors.text,
        strokeWidth: 1,
        markerStart: 'tick',
        markerEnd: 'tick',
      }),
      // No mês mais largo o valor fica por cima das máximas; no outro, por baixo das mínimas, fora das linhas.
      ...[true, false].map((above) =>
        Plot.text(
          annotated.filter((row) => (row.range === widestRange) === above),
          {
            x: 'month',
            y: above ? 'tmax' : 'tmin',
            dy: above ? -12 : 15,
            dx: 6,
            text: (row: CycleRow) =>
              `${monthName(row.month).slice(0, 3)}: ${degrees(row.range)} de diferença`,
            textAnchor: 'end',
            fontSize: 11,
            fontWeight: 700,
            fill: chartColors.text,
            stroke: 'var(--panel, #fff)',
            strokeWidth: 3,
            paintOrder: 'stroke',
          },
        ),
      ),
      Plot.ruleX(rows, Plot.pointerX({ x: 'month', stroke: chartColors.muted })),
      Plot.tip(
        rows,
        Plot.pointerX({
          x: 'month',
          y: 'tmed',
          title: (row: CycleRow) => cycleTitle(row, narrow),
        }),
      ),
    ],
  }
}

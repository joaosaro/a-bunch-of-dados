import * as Plot from '@observablehq/plot'

import { formatDecimal, formatInteger } from '../format'
import { chartColors } from './theme'
import type { ChartSize } from './types'

export type BirthsTfrYear = {
  year: number
  births: number | null
  tfr: number | null
  basis: 'definitiva' | 'transição' | 'nova'
}

/** Uma etiqueta junto a um ano: o texto, de que lado do ponto cresce e a que altura (nível) fica. */
export type YearLabel = {
  year: number
  text: string
  anchor?: 'start' | 'middle' | 'end'
  /** Nascimentos: 0 é o nível mais baixo da faixa livre por cima das barras; 1, o seguinte. */
  level?: number
  /** ISF: por cima ou por baixo do ponto. */
  side?: 'above' | 'below'
}

const halfBar = 0.42
const anchorOffset = { start: 3, middle: 0, end: -3 } as const
const niceMax = (value: number, step: number) => Math.ceil(value / step) * step
const yearTicks = (from: number, to: number, narrow: boolean) => {
  const shortStep = narrow ? 4 : 2
  const step = to - from > 30 ? 10 : shortStep
  const first = Math.ceil(from / step) * step
  const ticks: number[] = []
  for (let year = first; year <= to; year += step) {
    ticks.push(year)
  }
  return ticks
}

/** Painel de cima: nascimentos por ano, barras com o eixo em zero e etiquetas na faixa livre por cima das barras. */
export function createBirthsPlotOptions(
  rows: readonly BirthsTfrYear[],
  { width }: ChartSize,
  { labels }: { labels: readonly YearLabel[] },
): Plot.PlotOptions {
  const narrow = width < 560
  const withBirths = rows.filter(
    (row): row is BirthsTfrYear & { births: number } => row.births !== null,
  )
  const from = rows[0]!.year
  const to = rows.at(-1)!.year
  const max = Math.max(...withBirths.map((row) => row.births))
  const height = narrow ? 276 : 296
  const marginTop = 10
  const marginBottom = 30
  const innerHeight = height - marginTop - marginBottom
  const levelHeight = 30
  const levels = Math.max(...labels.map((label) => label.level ?? 0), 0) + 1
  // A faixa por cima das barras tem de caber nos níveis das etiquetas (cada uma com até duas linhas) e na folga do
  // traço de ligação: yMax − máximo ≥ faixa, com yMax a dar a escala em unidades por pixel.
  const bandPixels = levels * levelHeight + 14
  const yMax = niceMax(max / (1 - bandPixels / innerHeight), 10_000)
  const unitsPerPixel = yMax / innerHeight
  const labelY = (level: number) => yMax - level * levelHeight * unitsPerPixel
  const byYear = new Map(withBirths.map((row) => [row.year, row.births]))
  const placed = labels
    .filter((label) => byYear.has(label.year))
    .map((label) => {
      const level = label.level ?? 0
      const lines = label.text.split('\n').length
      const top = labelY(level)
      return {
        ...label,
        level,
        top,
        bottom: top - (lines * 14 + 3) * unitsPerPixel,
        bar: byYear.get(label.year)!,
      }
    })

  return {
    width,
    height,
    marginTop,
    marginBottom,
    marginLeft: narrow ? 54 : 62,
    marginRight: narrow ? 44 : 56,
    x: {
      domain: [from - 0.5, to + 0.5],
      label: null,
      ticks: yearTicks(from, to, narrow),
      tickFormat: (year: number) => String(year),
    },
    y: {
      domain: [0, yMax],
      label: null,
      ticks: 4,
      grid: true,
      tickFormat: (value: number) => formatInteger(value),
    },
    marks: [
      Plot.rectY(withBirths, {
        x1: (row: BirthsTfrYear) => row.year - halfBar,
        x2: (row: BirthsTfrYear) => row.year + halfBar,
        y1: 0,
        y2: 'births',
        fill: chartColors.primary,
        fillOpacity: 0.85,
      }),
      Plot.ruleX(placed, {
        x: 'year',
        y1: (label: { bar: number }) => label.bar + 3 * unitsPerPixel,
        y2: 'bottom',
        stroke: chartColors.muted,
        strokeDasharray: '2,2',
      }),
      ...(['start', 'middle', 'end'] as const).map((anchor) =>
        Plot.text(
          placed.filter((label) => (label.anchor ?? 'middle') === anchor),
          {
            x: 'year',
            y: 'top',
            text: 'text',
            textAnchor: anchor,
            lineAnchor: 'top',
            dx: anchorOffset[anchor],
            fontSize: 11,
            fontWeight: 700,
            fill: chartColors.text,
            stroke: 'var(--panel, #fff)',
            strokeWidth: 3,
            paintOrder: 'stroke',
          },
        ),
      ),
      Plot.ruleY([0], { stroke: chartColors.muted }),
    ],
  }
}

/**
 * Painel de baixo: o ISF (INE) por ano. A linha é interrompida na quebra de série (até 2020 e desde 2022, duas
 * populações diferentes) e o ano de transição é um ponto oco. Eixo em zero, para se ver a distância aos 2,1.
 */
export function createTfrPlotOptions(
  rows: readonly BirthsTfrYear[],
  { width }: ChartSize,
  {
    labels,
    replacement,
    replacementLabel,
    breakLabel,
  }: {
    labels: readonly YearLabel[]
    replacement: number
    replacementLabel: string
    breakLabel: string
  },
): Plot.PlotOptions {
  const narrow = width < 560
  const withTfr = rows.filter((row): row is BirthsTfrYear & { tfr: number } => row.tfr !== null)
  const from = rows[0]!.year
  const to = rows.at(-1)!.year
  const max = Math.max(...withTfr.map((row) => row.tfr))
  // A folga por cima dos 2,1 separa as duas etiquetas do topo e mantém a escala quando se mostram só anos recentes.
  const yMax = niceMax(Math.max(max * 1.08, replacement * 1.5), 0.5)
  const transition = rows.find((row) => row.basis === 'transição')
  const before = withTfr.filter((row) => row.basis === 'definitiva')
  const after = withTfr.filter((row) => row.basis === 'nova')
  const byYear = new Map(withTfr.map((row) => [row.year, row.tfr]))
  // Junto à margem esquerda, o texto cresce para dentro do gráfico, para não tapar o eixo.
  const nearLeft = (year: number) => year - from < (to - from) * 0.15
  const placed = labels
    .filter((label) => byYear.has(label.year))
    .map((label) => ({
      ...label,
      anchor: nearLeft(label.year) ? ('start' as const) : label.anchor,
      value: byYear.get(label.year)!,
    }))
  const breakOnLeft = transition !== undefined && nearLeft(transition.year)

  return {
    width,
    height: narrow ? 260 : 300,
    marginTop: 12,
    marginBottom: 30,
    marginLeft: narrow ? 54 : 62,
    marginRight: narrow ? 44 : 56,
    x: {
      domain: [from - 0.5, to + 0.5],
      label: null,
      ticks: yearTicks(from, to, narrow),
      tickFormat: (year: number) => String(year),
    },
    y: {
      domain: [0, yMax],
      label: null,
      ticks: 5,
      grid: true,
      tickFormat: (value: number) => formatDecimal(value, 1),
    },
    marks: [
      Plot.ruleY([replacement], {
        stroke: chartColors.muted,
        strokeDasharray: '5,3',
      }),
      Plot.text([replacement], {
        x: () => to + 0.5,
        y: (value: number) => value,
        text: () => replacementLabel,
        textAnchor: 'end',
        lineAnchor: 'bottom',
        dy: -4,
        lineWidth: 10,
        fontSize: 11,
        fill: chartColors.muted,
      }),
      transition
        ? Plot.ruleX([transition.year], {
            stroke: chartColors.comparison,
            strokeWidth: 1.5,
            strokeDasharray: '4,3',
          })
        : null,
      transition
        ? Plot.text([transition.year], {
            x: (year: number) => year,
            y: () => yMax,
            text: () => breakLabel,
            textAnchor: breakOnLeft ? 'start' : 'end',
            lineAnchor: 'top',
            dx: breakOnLeft ? 5 : -5,
            dy: 4,
            lineWidth: narrow ? 8 : 14,
            fontSize: 11,
            fill: chartColors.text,
          })
        : null,
      Plot.line(before, { x: 'year', y: 'tfr', stroke: chartColors.primary, strokeWidth: 2 }),
      Plot.line(after, { x: 'year', y: 'tfr', stroke: chartColors.primary, strokeWidth: 2 }),
      // Ano de transição: ponto oco (o ISF do INE de 2021 não se compara com os dos outros anos).
      Plot.dot(
        withTfr.filter((row) => row.basis === 'transição'),
        {
          x: 'year',
          y: 'tfr',
          r: 4.5,
          fill: 'var(--panel, #fff)',
          stroke: chartColors.primary,
          strokeWidth: 2,
        },
      ),
      Plot.dot(placed, {
        x: 'year',
        y: 'value',
        r: 4.5,
        fill: chartColors.primary,
        stroke: 'var(--panel, #fff)',
        strokeWidth: 1.5,
      }),
      ...(['start', 'middle', 'end'] as const).flatMap((anchor) =>
        (['above', 'below'] as const).map((side) =>
          Plot.text(
            placed.filter(
              (label) => (label.anchor ?? 'middle') === anchor && (label.side ?? 'above') === side,
            ),
            {
              x: 'year',
              y: 'value',
              text: 'text',
              textAnchor: anchor,
              lineAnchor: side === 'below' ? 'top' : 'bottom',
              dy: side === 'below' ? 9 : -9,
              dx: anchorOffset[anchor],
              lineWidth: narrow ? 9 : 14,
              fontSize: 11,
              fontWeight: 700,
              fill: chartColors.text,
              stroke: 'var(--panel, #fff)',
              strokeWidth: 3,
              paintOrder: 'stroke',
            },
          ),
        ),
      ),
      Plot.ruleY([0], { stroke: chartColors.muted }),
    ].filter(Boolean) as Plot.Markish[],
  }
}

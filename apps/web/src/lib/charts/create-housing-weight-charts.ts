import * as Plot from '@observablehq/plot'
import { max } from 'd3'

import { weightsForYear } from '@/lib/cabaz/basket'
import type { ClassWeight } from '@/lib/cabaz/types'

import { formatPct } from './basket-theme'
import { createPlotChart } from './create-chart'
import { formatNumber } from './format'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

/** Componentes da despesa com a casa. Cores validadas para daltonismo; cada segmento tem etiqueta com o valor. */
export const housingParts = {
  imputedRent: { label: 'Renda imputada a quem vive em casa própria', short: 'Renda imputada', color: chartColors.comparison },
  actualRent: { label: 'Rendas pagas pelos inquilinos', short: 'Rendas', color: '#466eb6' },
  energy: { label: 'Eletricidade, gás e combustíveis', short: 'Energia', color: '#c99a1e' },
  other: { label: 'Água, esgotos, lixo, condomínio e manutenção', short: 'Água e outros', color: '#9aa3ab' },
} as const

export type HousingPart = keyof typeof housingParts

export type HousingSegment = { source: string; part: HousingPart; value: number; start: number; end: number }

type HouseholdRow = {
  year: number
  imputedRent: number | null
  actualRent: number | null
  energy: number | null
  water: number | null
  maintenance: number | null
}

/**
 * Duas barras empilhadas para o mesmo ano: a despesa das famílias medida pelo inquérito (com a renda imputada a
 * quem vive em casa própria) e o peso da habitação no cabaz do IPC (só despesa paga em dinheiro).
 */
export function prepareHousingComparison(
  household: HouseholdRow,
  cpi: readonly ClassWeight[],
  labels: { household: string; cpi: string },
): HousingSegment[] {
  const weights = weightsForYear(cpi, household.year)
  const rows: Array<[string, Array<[HousingPart, number]>]> = [
    [
      labels.household,
      [
        ['imputedRent', household.imputedRent ?? 0],
        ['actualRent', household.actualRent ?? 0],
        ['energy', household.energy ?? 0],
        ['other', (household.water ?? 0) + (household.maintenance ?? 0)],
      ],
    ],
    [
      labels.cpi,
      [
        ['actualRent', weights.get('041') ?? 0],
        ['energy', weights.get('045') ?? 0],
        ['other', (weights.get('043') ?? 0) + (weights.get('044') ?? 0)],
      ],
    ],
  ]

  return rows.flatMap(([source, parts]) => {
    let start = 0
    // Os valores chegam em ‰ e saem em % da despesa.
    return parts.map(([part, permille]) => {
      const value = permille / 10
      const segment = { source, part, value, start, end: start + value }
      start += value
      return segment
    })
  })
}

export function createHousingComparisonPlotOptions(
  segments: readonly HousingSegment[],
  { width }: ChartSize,
  /** Totais publicados pela fonte, em %, quando a soma das partes arredondadas não bate certo (p. ex. 32,0 vs 31,9). */
  publishedTotals: Readonly<Record<string, number>> = {},
): Plot.PlotOptions {
  const narrow = width < 560
  const sources = [...new Set(segments.map((segment) => segment.source))]
  const totals = sources.map((source) => {
    const parts = segments.filter((segment) => segment.source === source)
    return { source, end: parts.at(-1)?.end ?? 0, total: publishedTotals[source] ?? parts.reduce((sum, segment) => sum + segment.value, 0) }
  })
  const xMax = Math.ceil(((max(totals, (row) => row.end) ?? 1) + 4) / 5) * 5
  // Só se escreve o valor dentro do segmento quando cabe.
  const fits = (segment: HousingSegment) => (segment.value / xMax) * (width - 40) > 46

  return {
    width,
    height: narrow ? 220 : 200,
    ...chartMargins(width),
    marginLeft: narrow ? 8 : 170,
    marginRight: 16,
    marginTop: narrow ? 36 : 20,
    x: { domain: [0, xMax], label: '% da despesa de consumo', ticks: narrow ? 4 : 7, grid: true, tickFormat: (value: number) => `${value}%` },
    y: { domain: sources, label: null, tickSize: 0, padding: 0.35, axis: narrow ? null : 'left' },
    marks: [
      Plot.rectX(segments, {
        x1: 'start',
        x2: 'end',
        y: 'source',
        fill: (segment: HousingSegment) => housingParts[segment.part].color,
        inset: 1,
      }),
      Plot.text(segments.filter(fits), {
        x: (segment: HousingSegment) => (segment.start + segment.end) / 2,
        y: 'source',
        text: (segment: HousingSegment) => formatPct(segment.value),
        fill: (segment: HousingSegment) => (segment.part === 'energy' || segment.part === 'other' ? chartColors.text : '#ffffff'),
        fontWeight: 800,
        fontSize: 12,
      }),
      Plot.text(totals, {
        x: 'end',
        y: 'source',
        text: (row: { total: number }) => formatPct(row.total),
        dx: 8,
        textAnchor: 'start',
        fill: chartColors.text,
        fontWeight: 800,
      }),
      // Em ecrã estreito o nome de cada barra vai por cima dela.
      ...(narrow
        ? [
            Plot.text(totals, {
              x: 0,
              y: 'source',
              text: 'source',
              dy: -22,
              textAnchor: 'start',
              fill: chartColors.text,
              fontWeight: 700,
              fontSize: 11,
            }),
          ]
        : []),
      Plot.tip(
        segments,
        Plot.pointer({
          x: (segment: HousingSegment) => (segment.start + segment.end) / 2,
          y: 'source',
          title: (segment: HousingSegment) => `${segment.source}\n${housingParts[segment.part].label}: ${formatPct(segment.value)}`,
        }),
      ),
    ],
  }
}

export type TenureRow = { year: number; tenant: number | null }

export function createTenantsPlotOptions(rows: readonly TenureRow[], { width }: ChartSize): Plot.PlotOptions {
  const narrow = width < 560
  const data = rows.filter((row): row is { year: number; tenant: number } => row.tenant !== null)
  const ends = [data[0], data.at(-1)].filter((row): row is { year: number; tenant: number } => Boolean(row))
  const pct = (value: number) => `${formatNumber(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`

  return {
    width,
    height: narrow ? 220 : 240,
    ...chartMargins(width),
    marginRight: 16,
    x: { label: null, type: 'band', tickFormat: (year: number) => (year % (narrow ? 5 : 3) === 1 || year === data.at(-1)?.year ? String(year) : '') },
    y: { domain: [0, 40], label: '% da população', ticks: 4, grid: true },
    marks: [
      Plot.barY(data, { x: 'year', y: 'tenant', fill: '#466eb6', insetLeft: 2, insetRight: 2, rx: 2 }),
      Plot.text(ends, { x: 'year', y: 'tenant', text: (row: { tenant: number }) => pct(row.tenant), dy: -8, fill: chartColors.text, fontWeight: 800 }),
      Plot.ruleY([0], { stroke: chartColors.text, strokeOpacity: 0.5 }),
      Plot.tip(data, Plot.pointerX({ x: 'year', y: 'tenant', title: (row: { year: number; tenant: number }) => `${row.year}\nInquilinos: ${pct(row.tenant)}` })),
    ],
  }
}

/** Framework-agnostic entry points; append the returned element to any DOM node. */
export function createHousingComparisonChart(
  segments: readonly HousingSegment[],
  size: ChartSize,
  publishedTotals: Readonly<Record<string, number>> = {},
) {
  return createPlotChart(createHousingComparisonPlotOptions(segments, size, publishedTotals))
}

export function createTenantsChart(rows: readonly TenureRow[], size: ChartSize) {
  return createPlotChart(createTenantsPlotOptions(rows, size))
}

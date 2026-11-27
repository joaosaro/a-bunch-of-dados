import * as Plot from '@observablehq/plot'

import type { EffortYear } from '@/lib/housing/effort'

import { formatNumber, formatPct } from '../format'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

export type MortgageMode = 'share' | 'rate'

type Point = { year: number; date: Date; value: number; estimate: boolean }

const pct = (value: number) => formatPct(value, 0)
const rate = (value: number) => formatPct(value)

/** Prestação em % do salário médio (ou a taxa de juro), só nos anos com juros dos 12 meses. */
export function prepareMortgageEffort(series: readonly EffortYear[], mode: MortgageMode): Point[] {
  return series.flatMap((row) => {
    const value = mode === 'share' ? row.paymentShareOfMean : row.rate
    if (value === null) {
      return []
    }
    return [
      {
        year: row.year,
        date: new Date(Date.UTC(row.year, 6, 1)),
        value: mode === 'share' ? value * 100 : value,
        estimate: row.wageKind === 'estimativa',
      },
    ]
  })
}

/**
 * `series` usa os preços anunciados antes de `splitYear` e as escrituras do INE depois; `alternative` é a estimativa de
 * preços de escritura antes de `splitYear`. Os juros são os mesmos; muda o preço da casa, por isso só a prestação tem
 * duas versões.
 */
export function createMortgageEffortPlotOptions(
  series: readonly EffortYear[],
  alternative: readonly EffortYear[],
  splitYear: number,
  mode: MortgageMode,
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const points = prepareMortgageEffort(series, mode)
  const alt =
    mode === 'share'
      ? prepareMortgageEffort(alternative, mode).filter((point) => point.year <= splitYear)
      : []
  const band = points.flatMap((point) => {
    const other = alt.find((row) => row.year === point.year)
    return point.year <= splitYear && other
      ? [
          {
            date: point.date,
            low: Math.min(point.value, other.value),
            high: Math.max(point.value, other.value),
          },
        ]
      : []
  })
  const format = mode === 'share' ? pct : rate
  const observed = points.filter((point) => !point.estimate)
  const estimate = points.filter((point) => point.estimate)
  const last = observed.at(-1)
  const peak = observed.reduce((best, point) => (point.value > best.value ? point : best))
  const trough = observed.reduce((best, point) => (point.value < best.value ? point : best))
  const labelled = [
    {
      ...peak,
      text:
        mode === 'share'
          ? `${peak.year}, anúncios: ${format(peak.value)}`
          : `${peak.year}: ${format(peak.value)}`,
      anchor: 'bottom' as const,
      align: 'start' as const,
    },
    {
      ...trough,
      text: `${trough.year}: ${format(trough.value)}`,
      anchor: 'top' as const,
      align: 'middle' as const,
    },
    ...(last && last !== peak
      ? [
          {
            ...last,
            text: `${last.year}: ${format(last.value)}`,
            anchor: 'bottom' as const,
            align: 'end' as const,
          },
        ]
      : []),
  ]
  const yMax = mode === 'share' ? 100 : Math.ceil(peak.value / 2) * 2

  const marks: Plot.Markish[] = [
    Plot.gridY({ stroke: chartColors.grid }),
    Plot.ruleY([0], { stroke: chartColors.muted }),
    Plot.areaY(band, {
      x: 'date',
      y1: 'low',
      y2: 'high',
      fill: chartColors.primary,
      fillOpacity: 0.14,
    }),
    // Antes de splitYear: preços anunciados a cinzento e estimativa de escrituras a tracejado; depois, o INE.
    ...(mode === 'share'
      ? [
          Plot.lineY(
            observed.filter((point) => point.year <= splitYear),
            { x: 'date', y: 'value', stroke: chartColors.muted, strokeWidth: 2 },
          ),
          Plot.lineY(alt, {
            x: 'date',
            y: 'value',
            stroke: chartColors.primary,
            strokeWidth: 2.5,
            strokeDasharray: '5,3',
          }),
          Plot.lineY(
            observed.filter((point) => point.year >= splitYear),
            { x: 'date', y: 'value', stroke: chartColors.primary, strokeWidth: 2.5 },
          ),
        ]
      : [
          Plot.lineY(observed, {
            x: 'date',
            y: 'value',
            stroke: chartColors.text,
            strokeWidth: 2.5,
          }),
        ]),
    Plot.lineY(last && estimate[0] ? [last, estimate[0]] : [], {
      x: 'date',
      y: 'value',
      stroke: chartColors.primary,
      strokeWidth: 1.5,
      strokeDasharray: '2,3',
    }),
    Plot.dot(estimate, {
      x: 'date',
      y: 'value',
      r: 5,
      stroke: chartColors.primary,
      strokeWidth: 2,
      fill: 'var(--panel, #fff)',
    }),
    Plot.dot(labelled, {
      x: 'date',
      y: 'value',
      r: 4.5,
      fill: chartColors.comparison,
      stroke: 'var(--panel, #fff)',
      strokeWidth: 2,
    }),
    ...labelled.map((point) =>
      Plot.text([point], {
        x: 'date',
        y: 'value',
        text: 'text',
        lineAnchor: point.anchor,
        textAnchor: point.align,
        dy: point.anchor === 'bottom' ? -10 : 10,
        fill: chartColors.text,
        fontWeight: 700,
      }),
    ),
  ]

  if (mode === 'share') {
    marks.push(
      Plot.ruleY([50], { stroke: chartColors.muted, strokeDasharray: '3,3' }),
      Plot.text(points.length ? [{ date: points[0]?.date, value: 50 }] : [], {
        x: 'date',
        y: 'value',
        text: () => 'Metade do salário',
        dy: 10,
        textAnchor: 'start',
        fill: chartColors.muted,
        fontSize: 11,
      }),
    )
  }

  marks.push(
    Plot.tip(
      points,
      Plot.pointerX({
        x: 'date',
        y: 'value',
        title: (point: Point) => {
          const row = series.find((datum) => datum.year === point.year)
          const other = alternative.find((datum) => datum.year === point.year)
          return [
            `${point.year}${point.estimate ? ' (estimativa)' : ''}`,
            ...(point.year < splitYear && other?.paymentShareOfMean != null
              ? [`Escrituras (estimativa): ${pct(other.paymentShareOfMean * 100)}`]
              : []),
            `Taxa de juro: ${rate(row?.rate ?? 0)}`,
            `Prestação: ${formatNumber(row?.payment ?? 0, { maximumFractionDigits: 0 })} € por mês`,
            `= ${pct((row?.paymentShareOfMean ?? 0) * 100)} do salário médio`,
          ].join('\n')
        },
      }),
    ),
  )

  return {
    width,
    height: narrow ? 320 : 380,
    ...chartMargins(width),
    marginRight: narrow ? 20 : 32,
    x: {
      label: null,
      ticks: narrow ? 5 : 10,
      tickFormat: (value: Date) => String(value.getUTCFullYear()),
    },
    y: {
      domain: [0, yMax],
      label:
        mode === 'share'
          ? 'Prestação, % do salário bruto mensal'
          : 'Taxa de juro dos novos créditos (%)',
      ticks: 5,
      tickFormat: (value: number) => `${value}%`,
    },
    marks,
  }
}

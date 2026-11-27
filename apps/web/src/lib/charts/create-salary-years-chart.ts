import * as Plot from '@observablehq/plot'

import type { EffortYear } from '@/lib/housing/effort'

import { formatDecimal } from '../format'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

export type SalaryYearsMode = 'mean' | 'median'

type Point = { year: number; date: Date; value: number; estimate: boolean }
type BandPoint = { date: Date; low: number; high: number }

const toDate = (year: number) => new Date(Date.UTC(year, 6, 1))

const toPoints = (
  series: readonly EffortYear[],
  value: (row: EffortYear) => number | null,
): Point[] =>
  series.flatMap((row) => {
    const v = value(row)
    return v === null
      ? []
      : [
          {
            year: row.year,
            date: toDate(row.year),
            value: v,
            estimate: row.wageKind === 'estimativa',
          },
        ]
  })

/**
 * Anos de salário médio (e, desde 2002, mediano) para pagar a mesma casa. `series` usa os preços anunciados antes de
 * `splitYear` (Confidencial Imobiliário) e as escrituras do INE depois; `alternative` é uma estimativa de preços de
 * escritura antes de `splitYear`. A faixa entre as duas mostra a incerteza sobre os anos antigos.
 */
export function prepareSalaryYears(
  series: readonly EffortYear[],
  alternative: readonly EffortYear[],
  splitYear: number,
) {
  const mean = toPoints(series, (row) => row.yearsOfMeanWage)
  const alt = toPoints(alternative, (row) => row.yearsOfMeanWage)
  const band: BandPoint[] = mean.flatMap((point) => {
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
  return { mean, alt, band, median: toPoints(series, (row) => row.yearsOfMedianWage) }
}

export function createSalaryYearsPlotOptions(
  series: readonly EffortYear[],
  alternative: readonly EffortYear[],
  splitYear: number,
  mode: SalaryYearsMode,
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const { mean, alt, band, median } = prepareSalaryYears(series, alternative, splitYear)
  const observedMean = mean.filter((point) => !point.estimate)
  const estimate = mean.filter((point) => point.estimate)
  // O troço anterior ao INE acaba no primeiro ano do INE, para a linha não ter buraco.
  const before = observedMean.filter((point) => point.year <= splitYear)
  const after = observedMean.filter((point) => point.year >= splitYear)
  const altObserved = alt.filter((point) => !point.estimate && point.year <= splitYear)
  const last = observedMean.at(-1)
  const highest = (points: readonly Point[]) =>
    points.reduce((best, point) => (point.value > best.value ? point : best))
  const peak = highest(before)
  const altPeak = highest(altObserved.filter((point) => point.year < splitYear))
  const trough = after.reduce((best, point) => (point.value < best.value ? point : best))
  const showMedian = mode === 'median'
  const yMax = Math.ceil(
    Math.max(
      ...mean.map((point) => point.value),
      ...alt.map((point) => point.value),
      ...(showMedian ? median.map((point) => point.value) : []),
    ) + 1,
  )
  const splitDate = toDate(splitYear)
  const lastMedian = median.at(-1)
  const firstMedian = median[0]
  // O último ano observado e a estimativa partilham uma etiqueta, por baixo, para não chocarem com a linha mediana.
  const endLabel = last
    ? [
        {
          ...(estimate[0] ?? last),
          text: `${last.year}: ${formatDecimal(last.value)}${estimate[0] ? ` · ${estimate[0].year}: ≈${formatDecimal(estimate[0].value)}*` : ''}`,
        },
      ]
    : []

  const marks: Plot.Markish[] = [
    Plot.text([{ x: mean[0]?.date }], {
      x: 'x',
      y: yMax,
      text: () =>
        narrow
          ? 'Antes de 2008: duas versões'
          : 'Antes de 2008: preços anunciados e estimativa de escrituras',
      dx: 6,
      dy: 10,
      textAnchor: 'start',
      fill: chartColors.muted,
      fontSize: 11,
      fontWeight: 700,
    }),
    Plot.gridY({ stroke: chartColors.grid }),
    Plot.ruleY([0], { stroke: chartColors.muted }),
    Plot.ruleX([splitDate], { stroke: chartColors.muted, strokeDasharray: '2,3' }),
    Plot.areaY(band, {
      x: 'date',
      y1: 'low',
      y2: 'high',
      fill: chartColors.primary,
      fillOpacity: 0.14,
    }),
    // Preços anunciados: cinzenta e contínua. Estimativa de escrituras: a cor do INE, a tracejado, porque é estimada.
    Plot.lineY(before, { x: 'date', y: 'value', stroke: chartColors.muted, strokeWidth: 2 }),
    Plot.lineY(altObserved, {
      x: 'date',
      y: 'value',
      stroke: chartColors.primary,
      strokeWidth: 2.5,
      strokeDasharray: '5,3',
    }),
    Plot.lineY(after, { x: 'date', y: 'value', stroke: chartColors.primary, strokeWidth: 2.5 }),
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
    Plot.dot([trough, ...(last ? [last] : []), altPeak], {
      x: 'date',
      y: 'value',
      r: 4.5,
      fill: chartColors.primary,
      stroke: 'var(--panel, #fff)',
      strokeWidth: 2,
    }),
    Plot.dot([peak], {
      x: 'date',
      y: 'value',
      r: 4,
      fill: chartColors.muted,
      stroke: 'var(--panel, #fff)',
      strokeWidth: 2,
    }),
    Plot.text([peak], {
      x: 'date',
      y: 'value',
      text: (point: Point) =>
        narrow
          ? `Anúncios: ${formatDecimal(point.value)}`
          : `${point.year}, preços anunciados: ${formatDecimal(point.value)} anos`,
      lineAnchor: 'bottom',
      textAnchor: 'start',
      dx: -4,
      dy: -10,
      fill: chartColors.text,
      fontWeight: 700,
    }),
    Plot.text([altPeak], {
      x: 'date',
      y: 'value',
      text: (point: Point) =>
        narrow
          ? `Escrituras: ≈${formatDecimal(point.value)}`
          : `escrituras (estimativa): ≈${formatDecimal(point.value)}`,
      lineAnchor: 'top',
      textAnchor: 'start',
      dx: -4,
      dy: 26,
      fill: chartColors.primary,
      fontWeight: 700,
    }),
    Plot.text([trough], {
      x: 'date',
      y: 'value',
      text: (point: Point) => `${point.year}: ${formatDecimal(point.value)}`,
      lineAnchor: 'top',
      dy: 10,
      fill: chartColors.text,
      fontWeight: 700,
    }),
    Plot.text(endLabel, {
      x: 'date',
      y: 'value',
      text: 'text',
      lineAnchor: 'top',
      textAnchor: 'end',
      dy: 14,
      fill: chartColors.text,
      fontWeight: 700,
    }),
  ]

  if (showMedian) {
    marks.push(
      Plot.lineY(median, {
        x: 'date',
        y: 'value',
        stroke: chartColors.comparison,
        strokeWidth: 2.5,
      }),
      Plot.dot(median, {
        x: 'date',
        y: 'value',
        r: 2.5,
        fill: chartColors.comparison,
        symbol: 'square',
      }),
      Plot.text(lastMedian ? [lastMedian] : [], {
        x: 'date',
        y: 'value',
        text: (point: Point) => `${point.year}: ${formatDecimal(point.value)}`,
        dy: -12,
        textAnchor: 'end',
        fill: chartColors.text,
        fontWeight: 700,
      }),
      Plot.text(firstMedian ? [firstMedian] : [], {
        x: 'date',
        y: 'value',
        text: () => 'Salário mediano',
        dy: -12,
        textAnchor: 'start',
        fill: chartColors.comparison,
        fontWeight: 800,
      }),
      Plot.text(after.length > 3 ? [after[1]] : [], {
        x: 'date',
        y: 'value',
        text: () => 'Salário médio',
        dy: 18,
        textAnchor: 'start',
        fill: chartColors.primary,
        fontWeight: 800,
      }),
    )
  }

  marks.push(
    Plot.tip(
      mean,
      Plot.pointerX({
        x: 'date',
        y: 'value',
        title: (point: Point) => {
          const altValue = alt.find((row) => row.year === point.year && row.year < splitYear)
          const medianValue = median.find((row) => row.year === point.year)
          return [
            `${point.year}${point.estimate ? ' (estimativa)' : ''}`,
            point.year < splitYear
              ? `Preços anunciados: ${formatDecimal(point.value)} anos`
              : `Salário médio: ${formatDecimal(point.value)} anos`,
            ...(altValue ? [`Escrituras (estimativa): ${formatDecimal(altValue.value)} anos`] : []),
            ...(showMedian && medianValue
              ? [`Salário mediano: ${formatDecimal(medianValue.value)} anos`]
              : []),
          ].join('\n')
        },
      }),
    ),
  )

  return {
    width,
    height: narrow ? 340 : 420,
    ...chartMargins(width),
    marginRight: narrow ? 20 : 32,
    x: {
      label: null,
      ticks: narrow ? 5 : 10,
      tickFormat: (value: Date) => String(value.getUTCFullYear()),
    },
    y: { domain: [0, yMax], label: 'Anos de salário bruto para pagar a casa', ticks: 6 },
    marks,
  }
}

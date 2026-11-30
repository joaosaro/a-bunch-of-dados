import * as Plot from '@observablehq/plot'

import { formatDecimal, formatInteger } from '../format'
import { chartColors } from './theme'
import type { ChartSize } from './types'

export type MotherYear = {
  year: number
  motherPortuguese: number
  motherForeign: number
  motherForeignShare: number
  motherBornAbroadShare: number | null
}

export type MotherLabels = {
  portuguese: string
  foreign: string
  /** «em 2024» no fim das áreas. */
  endSuffix: string
}

const niceMax = (value: number, step: number) => Math.ceil(value / step) * step

/**
 * Nascimentos por nacionalidade da mãe, áreas empilhadas em números absolutos. O nome de cada grupo está escrito
 * na própria figura, junto à área; o valor de 2024 está à direita.
 */
export function createMothersCountPlotOptions(
  rows: readonly MotherYear[],
  { width }: ChartSize,
  { labels, nameYear }: { labels: MotherLabels; nameYear: number },
): Plot.PlotOptions {
  const narrow = width < 560
  const from = rows[0]!.year
  const to = rows.at(-1)!.year
  const last = rows.at(-1)!
  const total = (row: MotherYear) => row.motherPortuguese + row.motherForeign
  const yMax = niceMax(Math.max(...rows.map(total)) * 1.18, 20_000)
  const stacked = rows.flatMap((row) => [
    { year: row.year, group: 'portuguese', base: 0, top: row.motherPortuguese },
    { year: row.year, group: 'foreign', base: row.motherPortuguese, top: total(row) },
  ])
  const named = rows.find((row) => row.year === nameYear)!
  const fill = (group: string) =>
    group === 'portuguese' ? chartColors.primary : chartColors.comparison

  return {
    width,
    height: narrow ? 290 : 320,
    marginTop: 14,
    marginBottom: 30,
    marginLeft: narrow ? 54 : 62,
    marginRight: narrow ? 60 : 72,
    x: {
      domain: [from, to],
      label: null,
      ticks: narrow ? 4 : 6,
      tickFormat: (year: number) => String(year),
    },
    y: {
      domain: [0, yMax],
      label: null,
      ticks: 5,
      grid: true,
      tickFormat: (value: number) => formatInteger(value),
    },
    marks: [
      Plot.areaY(stacked, {
        x: 'year',
        y1: 'base',
        y2: 'top',
        z: 'group',
        fill: (row: { group: string }) => fill(row.group),
        fillOpacity: 0.6,
        stroke: (row: { group: string }) => fill(row.group),
        strokeWidth: 1,
      }),
      // Nome do grupo: dentro da área para as portuguesas e por cima da área, que é fina, para as estrangeiras.
      Plot.text([named], {
        x: 'year',
        y: (row: MotherYear) => row.motherPortuguese / 2,
        text: () => labels.portuguese,
        fontSize: 12,
        fontWeight: 700,
        fill: chartColors.text,
      }),
      Plot.text([named], {
        x: 'year',
        y: (row: MotherYear) => total(row),
        text: () => labels.foreign,
        lineAnchor: 'bottom',
        dy: -8,
        fontSize: 12,
        fontWeight: 700,
        fill: chartColors.text,
      }),
      Plot.text(
        [
          {
            y: last.motherPortuguese / 2,
            text: `${formatInteger(last.motherPortuguese)}\n${labels.endSuffix}`,
          },
          {
            y: last.motherPortuguese + last.motherForeign / 2,
            text: `${formatInteger(last.motherForeign)}\n${labels.endSuffix}`,
          },
        ],
        {
          x: () => to,
          y: 'y',
          text: 'text',
          textAnchor: 'start',
          dx: 6,
          fontSize: 11,
          fontWeight: 700,
          fill: chartColors.text,
        },
      ),
      Plot.ruleY([0], { stroke: chartColors.muted }),
    ],
  }
}

export type RelationPoint = {
  year: number
  birthsShare: number
  womenShare: number
  basis: 'definitiva' | 'transição' | 'nova'
}
export type RelationLabel = { year: number; text: string; anchor: 'start' | 'end' }

/**
 * Parte dos bebés com mãe estrangeira e parte das estrangeiras nas mulheres de 15 a 49 anos, 2011–2024: duas linhas
 * com o eixo em zero, interrompidas na quebra de série (o ano de transição é um ponto oco). Os nomes estão junto às
 * linhas; nos anos com relação, um traço liga as duas linhas e leva o texto («1,7×»).
 */
export function createMothersRelationPlotOptions(
  points: readonly RelationPoint[],
  { width }: ChartSize,
  {
    names,
    relations,
    nameYear,
    breakLabel,
  }: {
    names: { births: string; women: string }
    relations: readonly RelationLabel[]
    nameYear: number
    breakLabel: string
  },
): Plot.PlotOptions {
  const narrow = width < 560
  const from = points[0]!.year
  const to = points.at(-1)!.year
  const yMax = niceMax(Math.max(...points.map((point) => point.birthsShare)) * 1.1, 10)
  const transition = points.find((point) => point.basis === 'transição')
  const segment = (basis: RelationPoint['basis']) => points.filter((point) => point.basis === basis)
  const named = points.find((point) => point.year === nameYear)!
  const related = relations.map((relation) => ({
    ...relation,
    ...points.find((point) => point.year === relation.year)!,
  }))
  const series = [
    { key: 'birthsShare', stroke: chartColors.comparison, dash: undefined, width: 3 },
    { key: 'womenShare', stroke: chartColors.primary, dash: '7,4', width: 2.5 },
  ] as const

  return {
    width,
    height: narrow ? 290 : 320,
    marginTop: 14,
    marginBottom: 30,
    marginLeft: narrow ? 40 : 46,
    marginRight: narrow ? 52 : 60,
    x: {
      domain: [from, to],
      label: null,
      ticks: narrow ? 4 : 7,
      tickFormat: (year: number) => String(year),
    },
    y: {
      domain: [0, yMax],
      label: null,
      ticks: 5,
      grid: true,
      tickFormat: (value: number) => `${formatInteger(value)}%`,
    },
    marks: [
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
            textAnchor: 'end',
            lineAnchor: 'top',
            dx: -5,
            dy: 4,
            lineWidth: narrow ? 8 : 14,
            fontSize: 11,
            fill: chartColors.text,
          })
        : null,
      ...series.flatMap((item) =>
        (['definitiva', 'nova'] as const).map((basis) =>
          Plot.line(segment(basis), {
            x: 'year',
            y: item.key,
            stroke: item.stroke,
            strokeWidth: item.width,
            strokeDasharray: item.dash,
          }),
        ),
      ),
      ...series.map((item) =>
        Plot.dot(transition ? [transition] : [], {
          x: 'year',
          y: item.key,
          r: 4.5,
          fill: 'var(--panel, #fff)',
          stroke: item.stroke,
          strokeWidth: 2,
        }),
      ),
      Plot.text([named], {
        x: 'year',
        y: 'birthsShare',
        text: () => names.births,
        lineAnchor: 'bottom',
        dy: -8,
        lineWidth: narrow ? 12 : 22,
        fontSize: 12,
        fontWeight: 700,
        fill: chartColors.text,
      }),
      Plot.text([named], {
        x: 'year',
        y: 'womenShare',
        text: () => names.women,
        lineAnchor: 'top',
        dy: 10,
        lineWidth: narrow ? 12 : 22,
        fontSize: 12,
        fontWeight: 700,
        fill: chartColors.text,
      }),
      Plot.ruleX(related, {
        x: 'year',
        y1: 'womenShare',
        y2: 'birthsShare',
        stroke: chartColors.text,
        strokeDasharray: '2,2',
      }),
      ...(['start', 'end'] as const).map((anchor) =>
        Plot.text(
          related.filter((point) => point.anchor === anchor),
          {
            x: 'year',
            y: (point: { womenShare: number; birthsShare: number }) =>
              (point.womenShare + point.birthsShare) / 2,
            text: 'text',
            textAnchor: anchor,
            dx: anchor === 'start' ? 5 : -5,
            fontSize: 12,
            fontWeight: 700,
            fill: chartColors.text,
            stroke: 'var(--panel, #fff)',
            strokeWidth: 3,
            paintOrder: 'stroke',
          },
        ),
      ),
      Plot.ruleY([0], { stroke: chartColors.muted }),
    ].filter(Boolean) as Plot.Markish[],
  }
}

export type WomenShare = { year: number; foreignShare: number }

/**
 * A parte (%) de bebés com mãe de nacionalidade estrangeira, a parte com mãe nascida no estrangeiro (a tracejado,
 * desde 2010; falta 2012) e, de 2022 a 2025, a parte de estrangeiras nas mulheres de 15 a 49 anos (pontilhada). Os
 * nomes das linhas estão na legenda; no gráfico, os valores.
 */
export function createMothersSharePlotOptions(
  rows: readonly MotherYear[],
  women: readonly WomenShare[],
  { width }: ChartSize,
  { pointYears, lastYear }: { pointYears: readonly number[]; lastYear: number },
): Plot.PlotOptions {
  const narrow = width < 560
  const from = rows[0]!.year
  const last = rows.at(-1)!
  const lastWomen = women.at(-1)!
  const bornAbroad = rows.map((row) => ({ year: row.year, value: row.motherBornAbroadShare }))
  const foreign = rows.map((row) => ({ year: row.year, value: row.motherForeignShare }))
  const pct = (value: number) => `${formatDecimal(value, 1)}%`
  const yMax = niceMax(Math.max(last.motherBornAbroadShare ?? 0, lastWomen.foreignShare) * 1.12, 10)

  return {
    width,
    height: narrow ? 290 : 320,
    marginTop: 14,
    marginBottom: 30,
    marginLeft: narrow ? 40 : 46,
    marginRight: narrow ? 52 : 60,
    x: {
      domain: [from, lastYear],
      label: null,
      ticks: narrow ? 4 : 6,
      tickFormat: (year: number) => String(year),
    },
    y: {
      domain: [0, yMax],
      label: null,
      ticks: 5,
      grid: true,
      tickFormat: (value: number) => `${formatInteger(value)}%`,
    },
    marks: [
      Plot.line(bornAbroad, {
        x: 'year',
        y: 'value',
        stroke: chartColors.text,
        strokeWidth: 2,
        strokeDasharray: '7,4',
      }),
      Plot.line(foreign, {
        x: 'year',
        y: 'value',
        stroke: chartColors.comparison,
        strokeWidth: 3,
      }),
      Plot.line(women, {
        x: 'year',
        y: 'foreignShare',
        stroke: chartColors.primary,
        strokeWidth: 2.5,
        strokeDasharray: '2,3',
      }),
      Plot.dot(
        foreign.filter((row) => pointYears.includes(row.year)),
        { x: 'year', y: 'value', r: 4, fill: chartColors.comparison },
      ),
      Plot.text(
        foreign.filter((row) => pointYears.includes(row.year)),
        {
          x: 'year',
          y: 'value',
          text: (row: { value: number }) => pct(row.value),
          lineAnchor: 'top',
          dy: 8,
          fontSize: 11,
          fontWeight: 700,
          fill: chartColors.text,
          stroke: 'var(--panel, #fff)',
          strokeWidth: 3,
          paintOrder: 'stroke',
        },
      ),
      Plot.text(
        [
          {
            x: last.year,
            y: last.motherBornAbroadShare ?? 0,
            text: pct(last.motherBornAbroadShare ?? 0),
          },
          { x: last.year, y: last.motherForeignShare, text: pct(last.motherForeignShare) },
          { x: lastWomen.year, y: lastWomen.foreignShare, text: pct(lastWomen.foreignShare) },
        ],
        {
          x: 'x',
          y: 'y',
          text: 'text',
          textAnchor: 'start',
          dx: 6,
          fontSize: 11,
          fontWeight: 700,
          fill: chartColors.text,
        },
      ),
      Plot.ruleY([0], { stroke: chartColors.muted }),
    ],
  }
}

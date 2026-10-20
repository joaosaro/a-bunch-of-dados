import * as Plot from '@observablehq/plot'
import { createPlotChart } from './create-chart'
import { percentileColors, type Percentile, type PercentileDatum } from './create-percentile-trends-chart'
import { formatNumber } from './format'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

/**
 * `grupos` is the average of the five quintiles, built with the same method (household budget
 * weights × HICP prices by category); `media` is the official all-items HICP, whose weights and
 * coverage differ (national accounts, spending by non-residents included).
 */
export type InflationGroup = 'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'grupos' | 'media'

export type Quintile = Exclude<InflationGroup, 'grupos' | 'media'>

export type GroupInflationDatum = {
  /** Income year (the year the prices were paid). */
  year: number
  group: InflationGroup
  /** Price index, any base. */
  index: number
}

/** Household income quintiles, named by the percentile range they cover. Colours follow the matching percentile. */
export const incomeQuintiles: ReadonlyArray<{ group: Quintile; label: string; color: string }> = [
  { group: 'q1', label: 'P0–P20', color: percentileColors[10] },
  { group: 'q2', label: 'P20–P40', color: percentileColors[30] },
  { group: 'q3', label: 'P40–P60', color: percentileColors[50] },
  { group: 'q4', label: 'P60–P80', color: percentileColors[70] },
  { group: 'q5', label: 'P80–P100', color: percentileColors[90] },
]

export type CumulativeInflation = {
  group: InflationGroup
  label: string
  color: string
  value: number
}

/** Reference series drawn after the quintiles. */
const referenceGroups = [
  { group: 'grupos' as const, label: 'Média dos grupos', color: chartColors.muted },
  { group: 'media' as const, label: 'IHPC', color: chartColors.grid },
]

/**
 * Adds the `grupos` series: each year's price change is the simple mean of the five quintiles'
 * changes, chained from the first year where all five exist.
 */
export function withGroupsAverage(data: readonly GroupInflationDatum[]): GroupInflationDatum[] {
  const years = [...new Set(data.map((datum) => datum.year))].sort((a, b) => a - b)
  const averages: GroupInflationDatum[] = []
  let index: number | undefined

  for (const year of years) {
    const changes = incomeQuintiles.map(({ group }) => {
      const current = indexAt(data, group, year)
      const previous = indexAt(data, group, year - 1)

      return current && previous ? current / previous : undefined
    })
    const complete = incomeQuintiles.every(({ group }) => indexAt(data, group, year) !== undefined)
    if (!complete) continue

    const ratios = changes.filter((change): change is number => change !== undefined)
    index = index === undefined || ratios.length < changes.length
      ? 100
      : index * (ratios.reduce((sum, change) => sum + change, 0) / ratios.length)
    averages.push({ year, group: 'grupos', index })
  }

  return [...data.filter((datum) => datum.group !== 'grupos'), ...averages]
}

function indexAt(data: readonly GroupInflationDatum[], group: InflationGroup, year: number) {
  return data.find((datum) => datum.group === group && datum.year === year)?.index
}

/** Cumulative inflation (%) between two income years, per quintile plus the reference series. */
export function cumulativeGroupInflation(
  data: readonly GroupInflationDatum[],
  fromYear: number,
  toYear: number,
): CumulativeInflation[] {
  const groups = [...incomeQuintiles, ...referenceGroups]

  return groups.flatMap(({ group, label, color }) => {
    const start = indexAt(data, group, fromYear)
    const end = indexAt(data, group, toYear)

    return start && end ? [{ group, label, color, value: (end / start - 1) * 100 }] : []
  })
}

/** Year-on-year inflation (%) per group, newest year first. */
export function annualGroupInflation(data: readonly GroupInflationDatum[], fromYear: number, toYear: number) {
  const years = [...new Set(data.map((datum) => datum.year))]
    .filter((year) => year > fromYear && year <= toYear)
    .sort((a, b) => b - a)

  return years.map((year) => ({
    year,
    values: Object.fromEntries(
      (['q1', 'q2', 'q3', 'q4', 'q5', 'grupos', 'media'] as const).map((group) => {
        const current = indexAt(data, group, year)
        const previous = indexAt(data, group, year - 1)

        return [group, current && previous ? (current / previous - 1) * 100 : undefined]
      }),
    ) as Record<InflationGroup, number | undefined>,
  }))
}

export type GroupAdjustedGrowth = {
  percentile: Percentile
  group: Quintile
  nominal: number
  realAverage: number
  realGroupsAverage: number | undefined
  realGroup: number
}

/**
 * Growth (%) of selected percentiles between two survey years: nominal, deflated with the average
 * price index (`real`), with the average of the quintiles (`grupos`, if present) and with the
 * matching quintile's own inflation. Survey year t
 * measures income of year t − 1, so the deflator is read for t − 1.
 */
export function groupAdjustedGrowth(
  percentileData: readonly PercentileDatum[],
  inflationData: readonly GroupInflationDatum[],
  pairs: ReadonlyArray<{ percentile: Percentile; group: Quintile }>,
  fromSurvey: number,
  toSurvey: number,
): GroupAdjustedGrowth[] {
  const find = (year: number, percentile: Percentile) =>
    percentileData.find((datum) => datum.year === year && datum.percentile === percentile)

  return pairs.flatMap(({ percentile, group }) => {
    const start = find(fromSurvey, percentile)
    const end = find(toSurvey, percentile)
    const deflated = (series: InflationGroup) => {
      const startIndex = indexAt(inflationData, series, fromSurvey - 1)
      const endIndex = indexAt(inflationData, series, toSurvey - 1)

      return start && end && startIndex && endIndex
        ? (end.nominal / endIndex / (start.nominal / startIndex) - 1) * 100
        : undefined
    }
    const realGroup = deflated(group)

    if (!start || !end || realGroup === undefined) return []

    return [{
      percentile,
      group,
      nominal: (end.nominal / start.nominal - 1) * 100,
      realAverage: (end.real / start.real - 1) * 100,
      realGroupsAverage: deflated('grupos'),
      realGroup,
    }]
  })
}

export function formatInflation(value: number) {
  // `|| 0` turns a rounded −0 into 0, so tiny negatives print as "0,0%".
  const rounded = Math.round(value * 10) / 10 || 0

  return `${formatNumber(rounded, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`
}

export type InflationGapDatum = {
  year: number
  /** Cumulative inflation of `high` minus that of `low` since `fromYear`, in percentage points. */
  value: number
}

/** Gap in cumulative inflation between two groups, year by year, starting at 0 in `fromYear`. */
export function cumulativeInflationGap(
  data: readonly GroupInflationDatum[],
  { fromYear, toYear, high = 'q1', low = 'q5' }: { fromYear: number; toYear: number; high?: InflationGroup; low?: InflationGroup },
): InflationGapDatum[] {
  const highStart = indexAt(data, high, fromYear)
  const lowStart = indexAt(data, low, fromYear)
  if (!highStart || !lowStart) return []

  return [...new Set(data.map((datum) => datum.year))]
    .filter((year) => year >= fromYear && year <= toYear)
    .sort((a, b) => a - b)
    .flatMap((year) => {
      const highIndex = indexAt(data, high, year)
      const lowIndex = indexAt(data, low, year)

      return highIndex && lowIndex ? [{ year, value: (highIndex / highStart - lowIndex / lowStart) * 100 }] : []
    })
}

export function formatPoints(value: number) {
  const rounded = Math.round(value * 10) / 10 || 0
  const sign = rounded > 0 ? '+' : ''

  return `${sign}${formatNumber(rounded, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} p.p.`
}

export function createInflationGapPlotOptions(
  data: readonly GroupInflationDatum[],
  range: { fromYear: number; toYear: number },
  { width, compact }: ChartSize,
): Plot.PlotOptions {
  const gap = cumulativeInflationGap(data, range)
  const values = gap.map((datum) => datum.value)
  const lower = Math.floor(Math.min(0, ...values)) - 0.5
  const upper = Math.ceil(Math.max(0, ...values)) + 0.5
  const narrow = width < 560
  const last = gap.at(-1)

  return {
    width,
    height: compact ? 240 : narrow ? 280 : 320,
    ...chartMargins(width),
    marginLeft: narrow ? 44 : 52,
    marginRight: narrow ? 64 : 80,
    x: {
      domain: [range.fromYear, range.toYear],
      label: null,
      tickFormat: (value) => String(value),
      ticks: narrow ? 5 : 8,
    },
    y: {
      domain: [lower, upper],
      grid: false,
      label: 'Diferença acumulada (pontos percentuais)',
      tickFormat: (value) => formatNumber(Number(value)),
      ticks: 6,
    },
    marks: [
      Plot.gridY({ stroke: chartColors.grid }),
      Plot.ruleY([0], { stroke: chartColors.muted }),
      Plot.areaY(gap, { x: 'year', y: 'value', fill: chartColors.primary, fillOpacity: 0.12 }),
      Plot.lineY(gap, { x: 'year', y: 'value', stroke: chartColors.primary, strokeWidth: 2 }),
      Plot.dot(gap, { x: 'year', y: 'value', fill: chartColors.primary, r: compact ? 2.5 : 3.5 }),
      Plot.text(last ? [last] : [], {
        x: 'year',
        y: 'value',
        text: (datum: InflationGapDatum) => formatPoints(datum.value),
        dx: 8,
        fill: chartColors.text,
        fontWeight: 700,
        textAnchor: 'start',
      }),
      // Narrow charts rely on the description for this reading note.
      Plot.text(narrow ? [] : [{ year: range.fromYear + 1, value: lower }], {
        x: 'year',
        y: 'value',
        text: () => 'Abaixo de 0: os 20% de cima tiveram mais inflação',
        dy: -8,
        fill: chartColors.muted,
        fontSize: 11,
        lineAnchor: 'bottom',
        lineWidth: 30,
        textAnchor: 'start',
      }),
      ...(compact
        ? []
        : [
            Plot.ruleX(gap, Plot.pointerX({ x: 'year', stroke: chartColors.muted, strokeOpacity: 0.6 })),
            Plot.tip(
              gap,
              Plot.pointerX({
                x: 'year',
                y: 'value',
                title: (datum: InflationGapDatum) => `${range.fromYear}–${datum.year}\n${formatPoints(datum.value)}`,
              }),
            ),
          ]),
    ],
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createInflationGapChart(
  data: readonly GroupInflationDatum[],
  range: { fromYear: number; toYear: number },
  options: ChartSize,
) {
  return createPlotChart(createInflationGapPlotOptions(data, range, options))
}

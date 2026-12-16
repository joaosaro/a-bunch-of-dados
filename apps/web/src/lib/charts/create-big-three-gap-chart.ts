import * as Plot from '@observablehq/plot'

import type { BigThree } from '../campeonatos/campeonatos'
import { formatRate } from '../format'
import { clubColors, clubText } from './club-colors'
import { chartColors } from './theme'
import { tipSize } from './tips'
import type { ChartSize } from './types'

export type GapRow = { season: string; year: number; games: number; won: number; wonShare: number }
/** A parte de jogos ganhos num período, entre o ano da primeira e o da última época. `owner` null: sem dono. */
export type GapPeriod = { from: number; to: number; share: number; owner: BigThree | null }

const ink = 'var(--color-neutral-900, #151b24)'
const grey = 'var(--color-neutral-500, #7e838c)'
/** Espaço mínimo entre os anos escritos por baixo do eixo, em píxeis. */
const tickSpace = 62

/** Dos anos pedidos, por ordem, os que cabem sem se tocarem. */
export function fittingYears(years: readonly number[], pixelsPerYear: number) {
  return years.reduce<number[]>(
    (kept, year) =>
      kept.length === 0 || (year - kept.at(-1)!) * pixelsPerYear >= tickSpace
        ? [...kept, year]
        : kept,
    [],
  )
}

/**
 * A parte dos jogos contra os outros clubes que os três grandes ganharam: um ponto por época e um traço por período, com
 * a percentagem escrita. As eras têm a cor e o nome do clube e uma faixa clara, como a sombra da cobra; os períodos sem
 * dono ficam em cinzento, menos o último, que é a resposta e o único com «Sem dono» escrito. As etiquetas das eras vão
 * por baixo dos pontos e as dos períodos sem dono por cima: alternam sempre, e assim cabem num telemóvel. Eixo de 0 a
 * 100%.
 */
export function createBigThreeGapPlotOptions(
  {
    rows,
    periods,
    tickYears,
  }: { rows: readonly GapRow[]; periods: readonly GapPeriod[]; tickYears: readonly number[] },
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const ticks = [0, 0.25, 0.5, 0.75, 1]
  const first = rows[0]!
  const last = rows.at(-1)!
  const margin = { left: narrow ? 46 : 48, right: narrow ? 18 : 24 }
  const pixelsPerYear = (width - margin.left - margin.right) / rows.length
  const current = periods.at(-1)!
  const isCurrent = (year: number) => year >= current.from
  const barColor = (period: GapPeriod) => {
    if (period === current) {
      return ink
    }
    return period.owner ? clubColors[period.owner] : grey
  }
  const middle = (period: GapPeriod) => (period.from + period.to) / 2
  const start = (period: GapPeriod) => period.from - 0.5
  const end = (period: GapPeriod) => period.to + 0.5
  const eras = periods.filter((period) => period.owner !== null)
  const ownerless = periods.filter((period) => period.owner === null && period !== current)
  const text = {
    x: middle,
    lineHeight: 1.25,
    fontSize: narrow ? 11.5 : 13,
    stroke: 'var(--panel, #fff)',
    strokeWidth: 4,
  }
  return {
    width,
    height: narrow ? 330 : 380,
    marginTop: 34,
    marginRight: margin.right,
    marginBottom: 34,
    marginLeft: margin.left,
    x: {
      domain: [first.year - 0.5, last.year + 0.5],
      ticks: fittingYears(tickYears, pixelsPerYear),
      tickFormat: (year: number) => rows.find((row) => row.year === year)?.season ?? '',
      tickSize: 0,
      label: null,
    },
    y: {
      domain: [0, 1],
      ticks,
      tickFormat: (value: number) => formatRate(value, 0),
      tickSize: 0,
      label: null,
    },
    marks: [
      Plot.rect(eras, {
        x1: start,
        x2: end,
        y1: 0,
        y2: 1,
        fill: (period: GapPeriod) => clubColors[period.owner!],
        fillOpacity: 0.09,
      }),
      Plot.ruleY(ticks, { stroke: chartColors.grid }),
      Plot.dot(rows, {
        x: 'year',
        y: 'wonShare',
        r: narrow ? 1.9 : 3,
        fill: (row: GapRow) => (isCurrent(row.year) ? ink : grey),
        fillOpacity: (row: GapRow) => (isCurrent(row.year) ? 0.75 : 0.6),
      }),
      Plot.link(periods, {
        x1: (period: GapPeriod) => period.from - 0.4,
        x2: (period: GapPeriod) => period.to + 0.4,
        y1: 'share',
        y2: 'share',
        stroke: barColor,
        strokeWidth: (period: GapPeriod) => (period === current ? 6 : 4),
      }),
      Plot.text(eras, {
        ...text,
        y: 0.5,
        lineAnchor: 'top',
        text: (period: GapPeriod) => `${period.owner!}\n${formatRate(period.share)}`,
        fontWeight: 600,
        fill: (period: GapPeriod) => clubText[period.owner!],
      }),
      Plot.text(ownerless, {
        ...text,
        y: 0.94,
        lineAnchor: 'bottom',
        text: (period: GapPeriod) => formatRate(period.share),
        fontWeight: 600,
        fill: chartColors.muted,
      }),
      Plot.text([current], {
        ...text,
        y: 0.94,
        lineAnchor: 'bottom',
        text: (period: GapPeriod) => `Sem dono\n${formatRate(period.share)}`,
        fontSize: narrow ? 12.5 : 16,
        fontWeight: 800,
        fill: ink,
      }),
      Plot.tip(
        rows,
        Plot.pointerX({
          x: 'year',
          y: 'wonShare',
          ...tipSize(narrow),
          title: (row: GapRow) =>
            `${row.season}\n${formatRate(row.wonShare)}: ${row.won} vitórias em ${row.games} jogos`,
        }),
      ),
    ],
  }
}

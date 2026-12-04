import * as Plot from '@observablehq/plot'

import { monthName, signedDecimal, type PeriodChange } from '../temperatura/temperatura'
import { patternDefsMark, patternFill } from './patterns'
import { chartColors } from './theme'
import type { ChartSize } from './types'

// Coral e azul validados para daltonismo sobre fundo claro; as mínimas levam também riscado, nunca só cor.
export const temperatureColors = { tmax: '#e0654c', tmin: '#3d6ab0' } as const

export const warmingPatternId = 'temperatura-minimas-riscado'

export type WarmingSeries = 'tmax' | 'tmin'

/** Uma barra com o valor escrito. `month` 0 é o par do ano. */
export type WarmingLabel = { month: number; series: WarmingSeries }

export type WarmingBar = {
  month: number
  series: WarmingSeries
  value: number
  x1: number
  x2: number
}

/** O par do ano fica depois de dezembro, com um intervalo. */
export const yearPosition = 13.4
const halfPair = 0.42

export const positionOfMonth = (month: number) => (month === 0 ? yearPosition : month)

export function warmingBars(rows: readonly PeriodChange[]): WarmingBar[] {
  return rows.flatMap((row) => {
    const center = positionOfMonth(row.month)
    return [
      { month: row.month, series: 'tmax', value: row.tmax, x1: center - halfPair, x2: center },
      { month: row.month, series: 'tmin', value: row.tmin, x1: center, x2: center + halfPair },
    ] satisfies WarmingBar[]
  })
}

const tickLabel = (position: number, narrow: boolean) => {
  if (position === yearPosition) {
    return 'Ano'
  }
  const name = monthName(position)
  return narrow ? name.charAt(0).toUpperCase() : name.slice(0, 3)
}

/** A dica de um mês; em ecrãs estreitos, nomes curtos para caber. */
const barTitle = (rows: readonly PeriodChange[], narrow: boolean) => (bar: WarmingBar) => {
  const row = rows.find((item) => item.month === bar.month)!
  const period = bar.month === 0 ? 'Ano' : monthName(bar.month)
  const [max, min] = narrow ? ['Máximas', 'Mínimas'] : ['Média das máximas', 'Média das mínimas']
  return `${period}\n${max}: ${signedDecimal(row.tmax)} °C\n${min}: ${signedDecimal(row.tmin)} °C`
}

/** Barras emparelhadas por mês: quanto subiram a média das máximas e a das mínimas entre dois períodos. */
export function createWarmingByMonthPlotOptions(
  rows: readonly PeriodChange[],
  labels: readonly WarmingLabel[],
  domain: [number, number],
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const bars = warmingBars(rows)
  const labelled = bars.filter((bar) =>
    labels.some((label) => label.month === bar.month && label.series === bar.series),
  )
  const fill = (bar: WarmingBar) =>
    bar.series === 'tmax' ? temperatureColors.tmax : patternFill(warmingPatternId)
  const positions = [...new Set(rows.map((row) => positionOfMonth(row.month)))]

  return {
    width,
    height: narrow ? 300 : 360,
    marginTop: 24,
    marginBottom: 30,
    marginLeft: narrow ? 36 : 40,
    marginRight: 16,
    x: {
      domain: [1 - 0.6, yearPosition + 0.6],
      ticks: positions,
      tickSize: 0,
      tickPadding: 8,
      label: null,
      tickFormat: (value: number) => tickLabel(value, narrow),
    },
    y: {
      domain,
      label: '°C',
      ticks: 7,
      tickSize: 0,
      tickFormat: (value: number) => signedDecimal(value),
    },
    color: { type: 'identity' },
    marks: [
      patternDefsMark([{ id: warmingPatternId, kind: 'hatch', color: temperatureColors.tmin }]),
      Plot.gridY({ stroke: chartColors.grid, strokeOpacity: 1 }),
      Plot.ruleX([(12 + yearPosition) / 2], { stroke: chartColors.grid }),
      Plot.rect(bars, {
        x1: 'x1',
        x2: 'x2',
        y1: 0,
        y2: 'value',
        fill,
        stroke: (bar: WarmingBar) => temperatureColors[bar.series],
        strokeWidth: 1,
        insetLeft: 0.5,
        insetRight: 0.5,
      }),
      Plot.ruleY([0], { stroke: chartColors.text }),
      ...([true, false] as const).flatMap((above) =>
        (['tmax', 'tmin'] as const).map((series) =>
          Plot.text(
            labelled.filter((bar) => bar.series === series && bar.value >= 0 === above),
            {
              // No par do ano, cada valor cresce para fora, para não tocar no vizinho.
              x: (bar: WarmingBar) => (bar.x1 + bar.x2) / 2,
              y: 'value',
              text: (bar: WarmingBar) => signedDecimal(bar.value),
              textAnchor: 'middle',
              dx: series === 'tmax' ? -2 : 4,
              dy: above ? -9 : 10,
              fontSize: narrow ? 11 : 12,
              fontWeight: 700,
              fill: chartColors.text,
              stroke: 'var(--panel, #fff)',
              strokeWidth: 3,
              paintOrder: 'stroke',
            },
          ),
        ),
      ),
      Plot.tip(
        bars,
        Plot.pointerX({
          x: (bar: WarmingBar) => positionOfMonth(bar.month),
          y: 'value',
          title: barTitle(rows, narrow),
        }),
      ),
    ],
  }
}

import * as Plot from '@observablehq/plot'
import { scaleLinear } from 'd3'

import { crossesZero, periodText, signedWhole, type RainTrend } from '../chuva/chuva'
import { chartColors } from './theme'
import { tipSize } from './tips'
import type { ChartSize } from './types'

export type TrendGroup = { title: string; trends: readonly RainTrend[] }

/** Uma linha do gráfico: um título de grupo ou uma janela, na posição vertical `row`. */
export type TrendRow =
  | { kind: 'group'; row: number; title: string }
  | { kind: 'window'; row: number; trend: RainTrend; label: string; crosses: boolean }

export const trendLabels = {
  zero: 'sem tendência',
  crosses: 'não se distingue de zero',
  unit: 'mm por década',
} as const

/** As linhas, de cima para baixo: o título de cada grupo e as suas janelas, com uma linha vazia entre grupos. */
export function trendRows(groups: readonly TrendGroup[]): TrendRow[] {
  const rows: TrendRow[] = []
  let row = 0
  groups.forEach((group, index) => {
    if (index > 0) {
      row += 0.6
    }
    rows.push({ kind: 'group', row, title: group.title })
    row += 1
    for (const trend of group.trends) {
      rows.push({
        kind: 'window',
        row,
        trend,
        label: periodText(trend.from, trend.to),
        crosses: crossesZero(trend),
      })
      row += 1
    }
  })
  return rows
}

/**
 * O eixo, comum a todas as janelas (uma escala, uma unidade): dos limites das margens de erro, com o zero sempre dentro,
 * arredondado a valores redondos. As janelas curtas, muito incertas, ficam com barras enormes ao lado das longas: é
 * essa a comparação que o gráfico mostra.
 */
export function trendDomain(trends: readonly RainTrend[]): [number, number] {
  const low = Math.min(0, ...trends.map((trend) => trend.ci95Low))
  const high = Math.max(0, ...trends.map((trend) => trend.ci95High))
  const [from, to] = scaleLinear().domain([low, high]).nice(6).domain() as [number, number]
  return [from, to]
}

/** As marcas do eixo: valores redondos, menos no telemóvel. */
export const trendTicks = (domain: [number, number], narrow: boolean) =>
  scaleLinear()
    .domain(domain)
    .ticks(narrow ? 4 : 6)

/** O valor escrito de uma janela: «−18». */
export const trendValue = (trend: RainTrend) => signedWhole(trend.slopePerDecade)

/** A cor de uma janela: a resposta (distingue-se de zero) a cor, o resto cinzento. */
export const trendColour = (crosses: boolean) => (crosses ? 'var(--muted)' : chartColors.primary)

/**
 * V3: o declive de cada janela, em mm por década, com a margem de erro (intervalo de confiança a 95%), todas na mesma
 * escala. O nome da janela vai numa coluna à esquerda, o valor numa coluna à direita e o ponto no meio: cheio e a cor
 * quando a barra não toca no zero (a tendência distingue-se de zero), oco e cinzento quando toca. A linha do zero tem
 * rótulo.
 */
export function createTrendWindowsPlotOptions(
  groups: readonly TrendGroup[],
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const rows = trendRows(groups)
  const windows = rows.filter(
    (row): row is Extract<TrendRow, { kind: 'window' }> => row.kind === 'window',
  )
  const titles = rows.filter(
    (row): row is Extract<TrendRow, { kind: 'group' }> => row.kind === 'group',
  )
  const domain = trendDomain(windows.map((row) => row.trend))
  const rowHeight = narrow ? 34 : 38
  const lastRow = rows.at(-1)!.row
  const margin = { top: 44, right: narrow ? 48 : 52, bottom: 40, left: narrow ? 82 : 104 }
  const fontSize = narrow ? 11 : 12
  const ticks = trendTicks(domain, narrow)
  const filled = windows.filter((row) => !row.crosses)
  const hollow = windows.filter((row) => row.crosses)
  const slope = (row: (typeof windows)[number]) => row.trend.slopePerDecade
  const low = (row: (typeof windows)[number]) => row.trend.ci95Low
  const high = (row: (typeof windows)[number]) => row.trend.ci95High

  return {
    width,
    height: margin.top + margin.bottom + (lastRow + 1) * rowHeight,
    marginTop: margin.top,
    marginRight: margin.right,
    marginBottom: margin.bottom,
    marginLeft: margin.left,
    x: {
      domain,
      ticks,
      tickFormat: (value: number) => signedWhole(value),
      label: `${trendLabels.unit} →`,
      labelAnchor: 'right',
      tickSize: 0,
    },
    y: { domain: [lastRow + 0.5, -0.5], axis: null },
    marks: [
      Plot.gridX({ ticks, stroke: chartColors.grid, strokeOpacity: 1 }),
      // O zero: a referência, com rótulo por cima.
      Plot.ruleX([0], { stroke: chartColors.text, strokeWidth: 1.5 }),
      Plot.text([trendLabels.zero], {
        x: 0,
        frameAnchor: 'top',
        text: (label: string) => label,
        textAnchor: 'middle',
        dy: -30,
        fontSize: fontSize - 1,
        fontWeight: 700,
        fill: chartColors.text,
      }),
      // Os títulos dos grupos, na coluna da esquerda, por cima dos nomes das janelas.
      Plot.text(titles, {
        frameAnchor: 'left',
        y: 'row',
        text: 'title',
        textAnchor: 'start',
        dx: -(margin.left - 4),
        fontSize: fontSize + 1,
        fontWeight: 800,
        fill: chartColors.text,
      }),
      Plot.ruleY(windows, {
        y: 'row',
        x1: low,
        x2: high,
        stroke: (row: (typeof windows)[number]) => trendColour(row.crosses),
        strokeWidth: 3,
        strokeLinecap: 'round',
      }),
      Plot.dot(filled, {
        x: slope,
        y: 'row',
        r: 6,
        fill: chartColors.primary,
        stroke: 'var(--panel, #fff)',
        strokeWidth: 2,
      }),
      Plot.dot(hollow, {
        x: slope,
        y: 'row',
        r: 5,
        fill: 'var(--panel, #fff)',
        stroke: 'var(--muted)',
        strokeWidth: 2.5,
      }),
      // A coluna da esquerda: o período de cada janela, sempre no mesmo sítio.
      Plot.text(windows, {
        frameAnchor: 'left',
        y: 'row',
        text: 'label',
        textAnchor: 'start',
        dx: -(margin.left - 4),
        fontSize,
        fill: chartColors.text,
      }),
      // A coluna da direita: o valor, sempre no mesmo sítio, sem passar por cima das barras.
      Plot.text(windows, {
        frameAnchor: 'right',
        y: 'row',
        text: (row: (typeof windows)[number]) => trendValue(row.trend),
        textAnchor: 'start',
        dx: 10,
        fontSize,
        fontWeight: 800,
        fill: chartColors.text,
      }),
      Plot.tip(
        windows,
        Plot.pointer({
          x: slope,
          y: 'row',
          ...tipSize(narrow),
          title: (row: (typeof windows)[number]) =>
            `${row.label} (${row.trend.n} anos)\n${trendValue(row.trend)} ${trendLabels.unit}\nMargem de erro: ${signedWhole(row.trend.ci95Low)} a ${signedWhole(row.trend.ci95High)}${row.crosses ? `\n${trendLabels.crosses}` : ''}`,
        }),
      ),
    ],
  }
}

import * as Plot from '@observablehq/plot'
import { max, min } from 'd3'

import type { EverydayChange } from '@/lib/cabaz/everyday'

import { changeColors } from './basket-theme'
import { createPlotChart } from './create-chart'
import { formatRate } from './create-monthly-inflation-chart'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

/** «+89%», «−0,8%» ou «0%»: com sinal, sem «-0%» quando o valor arredonda a zero. */
export function signedRate(value: number, digits: number) {
  const rounded = Number((value * 100).toFixed(digits))
  if (rounded === 0) return formatRate(0, digits)
  return `${rounded > 0 ? '+' : ''}${formatRate(value, digits)}`
}

/**
 * Barras horizontais com a variação de preço de cada coisa entre dois anos, da que mais subiu para a que mais
 * desceu, e uma linha tracejada com a do cabaz todo. Coral acima de zero, azul abaixo; o valor vai sempre escrito.
 */
export function createEverydayPricesPlotOptions(
  rows: readonly EverydayChange[],
  total: number,
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const changes = [...rows.map((row) => row.change), total, 0]
  // Em períodos curtos as variações são pequenas: uma casa decimal para não aparecer «0%» em tudo.
  const digits = Math.max(...changes.map((value) => Math.abs(value))) < 0.3 ? 1 : 0
  const signed = (value: number) => signedRate(value, digits)
  const lo = Math.min(0, Math.floor(((min(changes) ?? 0) - 0.05) * 10) / 10)
  const hi = Math.ceil(((max(changes) ?? 0) + 0.12) * 10) / 10
  const marginTop = 34

  return {
    width,
    height: rows.length * (narrow ? 26 : 25) + marginTop + 40,
    ...chartMargins(width),
    marginLeft: narrow ? 150 : 190,
    marginRight: 12,
    marginTop,
    x: {
      domain: [lo, hi],
      label: 'Variação do preço',
      tickFormat: (value: number) => formatRate(value, 0),
      ticks: narrow ? 4 : 7,
      grid: true,
    },
    y: { domain: rows.map((row) => row.label), label: null, tickSize: 0, padding: 0.22 },
    marks: [
      Plot.barX(rows, {
        x: 'change',
        y: 'label',
        fill: (row: EverydayChange) => (row.change >= 0 ? changeColors.up : changeColors.down),
        rx: 3,
      }),
      Plot.ruleX([0], { stroke: chartColors.text, strokeOpacity: 0.6 }),
      Plot.ruleX([total], { stroke: chartColors.text, strokeDasharray: '5,3', strokeWidth: 1.5 }),
      Plot.text([total], {
        x: (value: number) => value,
        frameAnchor: 'top',
        dy: -18,
        text: (value: number) => `Cabaz todo ${signed(value)}`,
        fill: chartColors.text,
        fontWeight: 800,
        fontSize: 12,
      }),
      // Subidas: valor à direita da barra. Descidas: valor à direita do zero, para não colar aos nomes.
      // O contorno branco mantém o valor legível quando passa por cima da linha do cabaz.
      Plot.text(rows, {
        x: (row: EverydayChange) => Math.max(0, row.change),
        y: 'label',
        text: (row: EverydayChange) => signed(row.change),
        dx: 5,
        textAnchor: 'start',
        fill: chartColors.text,
        stroke: 'var(--panel, #fff)',
        strokeWidth: 3,
        paintOrder: 'stroke',
        fontSize: 11,
        fontWeight: 700,
      }),
      Plot.tip(
        rows,
        Plot.pointerY({
          x: 'change',
          y: 'label',
          title: (row: EverydayChange) => `${row.label}: ${signed(row.change)}\nCategoria do INE: ${row.officialName}`,
        }),
      ),
    ],
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createEverydayPricesChart(rows: readonly EverydayChange[], total: number, size: ChartSize) {
  return createPlotChart(createEverydayPricesPlotOptions(rows, total, size))
}

import * as Plot from '@observablehq/plot'

import { formatNumber } from '../format'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

export type DiplomaVersions = { diploma: string; year: number; total: number; revocations: number }

type Bar = DiplomaVersions & { short: string; highlight: boolean }

const shortName = (diploma: string) =>
  diploma
    .replace(/, de \d{2}\/\d{2}$/, '')
    .replace('Lei n.º ', 'Lei ')
    .replace('DL n.º ', 'DL ')
    .replace('Retificação n.º ', 'Ret. ')
    .replace('Rect. n.º ', 'Ret. ')

/**
 * Quantas versões de artigos escreveu cada diploma (textos novos, reescritos ou revogados), uma barra por ano,
 * empilhada quando há vários diplomas no mesmo ano. `highlight` destaca um diploma (a Lei Cristas).
 */
/** Onde fica o rótulo em relação ao início da barra (que ocupa 0,85 de um ano), segundo o alinhamento do texto. */
const labelOffset = { start: 0, middle: 0.42, end: 0.85 } as const

export function createLawChurnPlotOptions(
  rows: readonly DiplomaVersions[],
  highlight: string,
  labelled: ReadonlyArray<{ diploma: string; anchor: 'start' | 'middle' | 'end' }>,
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const bars: Bar[] = rows.map((row) => ({
    ...row,
    short: shortName(row.diploma),
    highlight: row.diploma === highlight,
  }))
  const first = Math.min(...rows.map((row) => row.year))
  const last = Math.max(...rows.map((row) => row.year))
  const yearTotals = new Map<number, number>()
  for (const row of rows) {
    yearTotals.set(row.year, (yearTotals.get(row.year) ?? 0) + row.total)
  }
  const labels = bars.flatMap((bar) => {
    const label = labelled.find((item) => item.diploma === bar.diploma)
    return label
      ? [{ ...bar, top: yearTotals.get(bar.year) ?? bar.total, anchor: label.anchor }]
      : []
  })

  return {
    width,
    height: narrow ? 300 : 340,
    ...chartMargins(width),
    marginRight: narrow ? 16 : 28,
    x: {
      domain: [first - 0.5, last + 1.5],
      label: null,
      ticks: narrow ? 5 : 9,
      tickFormat: (year: number) => String(year),
    },
    y: { label: 'Versões de artigos', grid: true, ticks: 5 },
    marks: [
      Plot.ruleY([0], { stroke: chartColors.muted }),
      Plot.rectY(
        bars,
        Plot.stackY({
          x1: (bar: Bar) => bar.year,
          x2: (bar: Bar) => bar.year + 0.85,
          y: 'total',
          fill: (bar: Bar) => (bar.highlight ? chartColors.primary : chartColors.muted),
          fillOpacity: (bar: Bar) => (bar.highlight ? 1 : 0.55),
          stroke: 'var(--panel, #fff)',
          strokeWidth: 1,
          title: (bar: Bar) =>
            `${bar.diploma}\n${formatNumber(bar.total, { maximumFractionDigits: 0 })} versões de artigos${
              bar.revocations
                ? `, das quais ${formatNumber(bar.revocations, { maximumFractionDigits: 0 })} revogações`
                : ''
            }`,
        }),
      ),
      // Plot não aceita alinhamento nem peso de letra por ponto: um grupo de etiquetas por combinação.
      ...(['start', 'middle', 'end'] as const).flatMap((anchor) =>
        [false, true].map((highlighted) =>
          Plot.text(
            labels.filter((bar) => bar.anchor === anchor && bar.highlight === highlighted),
            {
              x: (bar: (typeof labels)[number]) => bar.year + labelOffset[anchor],
              y: 'top',
              text: (bar: (typeof labels)[number]) =>
                `${bar.short}: ${formatNumber(bar.total, { maximumFractionDigits: 0 })}`,
              dy: -8,
              lineAnchor: 'bottom',
              textAnchor: anchor,
              fill: chartColors.text,
              fontWeight: highlighted ? 700 : 400,
              fontSize: narrow ? 10 : 11,
            },
          ),
        ),
      ),
    ],
  }
}

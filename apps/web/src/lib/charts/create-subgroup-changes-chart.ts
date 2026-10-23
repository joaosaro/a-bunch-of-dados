import * as Plot from '@observablehq/plot'
import { max } from 'd3'

import type { SubgroupChange } from '@/lib/cabaz/types'

import { changeColors, formatPct, formatPointChange } from './basket-theme'
import { createPlotChart } from './create-chart'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

export type SubgroupRow = SubgroupChange & { label: string; change: number }

export function prepareSubgroupChanges(
  data: readonly SubgroupChange[],
  labels: Readonly<Record<string, string>>,
): SubgroupRow[] {
  return data
    // Os pesos vêm em ‰; aqui passam a % do cabaz e a diferença a pontos percentuais.
    .map((datum) => ({
      ...datum,
      from: datum.from / 10,
      to: datum.to / 10,
      label: labels[datum.code] ?? datum.name,
      change: (datum.to - datum.from) / 10,
    }))
    .sort((a, b) => b.change - a.change)
}

export function createSubgroupChangesPlotOptions(
  data: readonly SubgroupChange[],
  labels: Readonly<Record<string, string>>,
  fromYear: number,
  toYear: number,
  { width }: ChartSize,
): Plot.PlotOptions {
  const rows = prepareSubgroupChanges(data, labels)
  const narrow = width < 560
  const extent = Math.ceil((max(rows, (row) => Math.abs(row.change)) ?? 0.1) * 2) / 2 + 0.5

  return {
    width,
    height: rows.length * (narrow ? 30 : 28) + 60,
    ...chartMargins(width),
    marginLeft: narrow ? 150 : 210,
    marginRight: 16,
    marginTop: 30,
    x: {
      domain: [-extent, extent],
      label: `Diferença de peso, ${fromYear}–${toYear} (pontos percentuais)`,
      ticks: narrow ? 3 : 5,
      tickFormat: (value: number) => formatPointChange(value, 1),
      grid: true,
    },
    y: { domain: rows.map((row) => row.label), label: null, tickSize: 0, padding: 0.25 },
    marks: [
      Plot.barX(rows, {
        x: 'change',
        y: 'label',
        fill: (row: SubgroupRow) => (row.change >= 0 ? changeColors.up : changeColors.down),
        rx: 3,
        insetTop: 1,
        insetBottom: 1,
      }),
      Plot.ruleX([0], { stroke: chartColors.text, strokeOpacity: 0.6 }),
      // dx e textAnchor são constantes no Plot: uma marca para as subidas, outra para as descidas.
      ...([
        [rows.filter((row) => row.change >= 0), 5, 'start'],
        [rows.filter((row) => row.change < 0), -5, 'end'],
      ] as const).map(([subset, dx, textAnchor]) =>
        Plot.text(subset, {
          x: 'change',
          y: 'label',
          text: (row: SubgroupRow) => formatPointChange(row.change),
          dx,
          textAnchor,
          fill: chartColors.text,
          fontSize: 11,
          fontWeight: 700,
        }),
      ),
      Plot.tip(
        rows,
        Plot.pointerY({
          x: 'change',
          y: 'label',
          title: (row: SubgroupRow) =>
            `${row.name} (${row.code})\n${fromYear}: ${formatPct(row.from, 2)} do cabaz\n${toYear}: ${formatPct(row.to, 2)} do cabaz`,
        }),
      ),
    ],
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createSubgroupChangesChart(
  data: readonly SubgroupChange[],
  labels: Readonly<Record<string, string>>,
  fromYear: number,
  toYear: number,
  size: ChartSize,
) {
  return createPlotChart(createSubgroupChangesPlotOptions(data, labels, fromYear, toYear, size))
}

import type * as Plot from '@observablehq/plot'
import { arc, create, interpolateRgb, pie, scaleDiverging, select } from 'd3'

import { changeColors, formatPct } from './basket-theme'
import { createPlotChart } from './create-chart'
import { formatCurrency, formatNumber } from './format'
import { chartColors } from './theme'
import type { ChartSize } from './types'

export type DonutSlice = {
  code: string
  label: string
  /** Fatia do cabaz, 0–1. */
  share: number
  /** Variação de preço da classe no período (0,05 = +5%), ou null se não houver. */
  change: number | null
}

export type DonutCentre = { label: string; value: string; note: string }

/** Cor de cada fatia: azul se os preços desceram, coral tanto mais escuro quanto mais subiram. */
export function donutColorScale(slices: readonly DonutSlice[]) {
  const extent = Math.max(0.01, ...slices.map((slice) => Math.abs(slice.change ?? 0)))
  return scaleDiverging<string>()
    .domain([-extent, 0, extent])
    .interpolator((t) => (t < 0.5 ? interpolateRgb(changeColors.down, '#ece7dd')(t * 2) : interpolateRgb('#ece7dd', '#d75f4b')((t - 0.5) * 2)))
}

/**
 * Bolo do cabaz pessoal: uma fatia por classe, do tamanho da despesa, com a cor da subida de preços. A fatia
 * `active` (a que se está a mexer) sai um pouco para fora. O centro mostra o resultado.
 */
export function createBasketDonutPlotOptions(
  slices: readonly DonutSlice[],
  { width }: ChartSize,
  { active, budget, centre }: { active?: string | null; budget?: number; centre: DonutCentre },
): Plot.PlotOptions {
  const size = Math.min(width, 340)
  const outer = size / 2 - 8
  const inner = outer * 0.62
  const color = donutColorScale(slices)
  const arcs = pie<DonutSlice>()
    .value((slice) => slice.share)
    .sort(null)(slices.filter((slice) => slice.share > 0))
  const path = arc<(typeof arcs)[number]>().innerRadius(inner).cornerRadius(2).padAngle(0.006)

  return {
    width,
    height: size,
    margin: 0,
    marks: [
      () => {
        const svg = create('svg:g').attr('transform', `translate(${width / 2},${size / 2})`)

        svg
          .selectAll('path')
          .data(arcs)
          .join('path')
          .attr('d', (datum) => path.outerRadius(datum.data.code === active ? outer + 6 : outer - 2)(datum))
          .attr('fill', (datum) => (datum.data.change === null ? chartColors.muted : color(datum.data.change)))
          .attr('stroke', (datum) => (datum.data.code === active ? chartColors.text : '#ffffff'))
          .attr('stroke-width', (datum) => (datum.data.code === active ? 2 : 1))

        const text = svg.append('g').attr('text-anchor', 'middle').attr('fill', chartColors.text).attr('pointer-events', 'none')
        const label = text.append('text').attr('y', -outer * 0.22).attr('font-size', 12).attr('font-weight', 800)
        const value = text
          .append('text')
          .attr('y', outer * 0.12)
          .attr('font-size', Math.round(outer * 0.3))
          .attr('font-family', 'Georgia, "Times New Roman", serif')
        const note = text.append('text').attr('y', outer * 0.34).attr('font-size', 12).attr('fill', chartColors.muted)
        const show = (content: DonutCentre) => {
          label.text(content.label)
          value.text(content.value)
          note.text(content.note)
        }
        show(centre)

        // Ao passar o rato (ou tocar) numa fatia, o centro mostra a classe; ao sair, volta ao resultado.
        svg
          .selectAll<SVGPathElement, (typeof arcs)[number]>('path')
          .style('cursor', 'default')
          .on('pointerenter', function (_, datum) {
            const { label: name, share, change } = datum.data
            show({
              label: name,
              value: `${formatNumber(share * 100, { maximumFractionDigits: share >= 0.1 ? 0 : 1 })}%`,
              note: [
                budget ? formatCurrency(share * budget) : null,
                change === null ? null : `preços ${change > 0 ? '+' : ''}${formatPct(change * 100)}`,
              ]
                .filter(Boolean)
                .join(' · '),
            })
            select(this).attr('d', path.outerRadius(outer + 6)(datum)).attr('stroke', chartColors.text).attr('stroke-width', 2).raise()
          })
          .on('pointerleave', function (_, datum) {
            show(centre)
            const on = datum.data.code === active
            select(this)
              .attr('d', path.outerRadius(on ? outer + 6 : outer - 2)(datum))
              .attr('stroke', on ? chartColors.text : '#ffffff')
              .attr('stroke-width', on ? 2 : 1)
          })

        return svg.node() as SVGGElement
      },
    ],
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createBasketDonutChart(
  slices: readonly DonutSlice[],
  size: ChartSize,
  options: { active?: string | null; budget?: number; centre: DonutCentre },
) {
  return createPlotChart(createBasketDonutPlotOptions(slices, size, options))
}

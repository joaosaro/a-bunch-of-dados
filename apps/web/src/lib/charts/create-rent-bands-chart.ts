import * as Plot from '@observablehq/plot'

import type { BandGroup } from '@/lib/oldrents/oldrents'

import { formatPct } from '../format'
import { blueRamp, blueRampText, chartColors } from './theme'
import type { ChartSize } from './types'

export type RentSplitBar = {
  /** «Contratos até 1990». */
  title: string
  /** Os grupos de renda, do mais barato ao mais caro, com a parte de cada um (somam 100). */
  groups: readonly BandGroup[]
  /** Colchete por baixo da barra, do zero ao limiar: a parte abaixo dele e o texto («78,9% abaixo de 200 €»). */
  below: { share: number; text: string }
  /** Texto da marca a meio da barra (50%), onde cai o contrato do meio: «mediana: 100 a 149,99 €». */
  medianText: string
}

/** Frase para leitores de ecrã: cada barra, a parte de cada grupo de renda, o limiar e a mediana. */
export function describeRentBands(bars: readonly RentSplitBar[]) {
  return bars
    .map(
      (bar) =>
        `${bar.title}: ${bar.groups.map((group) => `${group.label}, ${formatPct(group.share)}`).join('; ')}. ${bar.below.text}; ${bar.medianText}.`,
    )
    .join(' ')
}

const barHeight = 30
const labelSize = 12
/** Largura média de um algarismo a negrito, em píxeis, para saber se a percentagem cabe no segmento. */
const charWidth = 7.2

type Segment = BandGroup & { bar: RentSplitBar; index: number; x1: number; x2: number; top: number }

/**
 * Uma barra de 100% por grupo de contratos, dividida pelos grupos de renda com uma rampa de azul (mais caro, mais
 * escuro) e 2 px de intervalo entre segmentos. A percentagem vai dentro do segmento quando cabe (as outras ficam na
 * tabela ao lado). Por baixo, um colchete do zero ao limiar com a parte abaixo dele; por cima, um triângulo a meio da
 * barra (50%) diz em que escalão cai a mediana. Não depende de React.
 */
export function createRentBandsPlotOptions(
  bars: readonly RentSplitBar[],
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const marginLeft = narrow ? 12 : 18
  const marginRight = narrow ? 12 : 18
  const innerWidth = width - marginLeft - marginRight

  let cursor = 6
  const rows = bars.map((bar) => {
    const titleY = cursor
    const top = cursor + 36
    const bottom = top + barHeight
    const bracketY = bottom + 8
    cursor = bracketY + 40
    return { bar, titleY, top, bottom, bracketY }
  })
  const height = cursor - 16

  const segments: Segment[] = rows.flatMap(({ bar, top }) => {
    let start = 0
    return bar.groups.map((group, index) => {
      const segment = { ...group, bar, index, x1: start, x2: start + group.share, top }
      start += group.share
      return segment
    })
  })
  const fits = (segment: Segment) =>
    (segment.share / 100) * innerWidth >= formatPct(segment.share).length * charWidth + 10
  const labelled = segments.filter(fits)
  const labelMark = (dark: boolean) =>
    Plot.text(
      labelled.filter((segment) => (blueRampText[segment.index] === chartColors.text) === dark),
      {
        x: (segment: Segment) => (segment.x1 + segment.x2) / 2,
        y: (segment: Segment) => segment.top + barHeight / 2,
        text: (segment: Segment) => formatPct(segment.share),
        fontSize: labelSize,
        fontWeight: 700,
        fill: dark ? chartColors.text : '#ffffff',
      },
    )

  return {
    width,
    height,
    marginTop: 0,
    marginBottom: 0,
    marginLeft,
    marginRight,
    x: { domain: [0, 100], axis: null },
    y: { type: 'identity', axis: null },
    marks: [
      Plot.text(rows, {
        x: 0,
        y: 'titleY',
        text: (row: (typeof rows)[number]) => row.bar.title,
        textAnchor: 'start',
        lineAnchor: 'top',
        fontSize: 14,
        fontWeight: 700,
        fill: chartColors.text,
      }),
      Plot.rect(segments, {
        x1: 'x1',
        x2: 'x2',
        y1: 'top',
        y2: (segment: Segment) => segment.top + barHeight,
        insetLeft: 1,
        insetRight: 1,
        rx: 4,
        fill: (segment: Segment) => blueRamp[segment.index % blueRamp.length],
        title: (segment: Segment) =>
          `${segment.bar.title}, ${segment.label}: ${formatPct(segment.share)}`,
      }),
      labelMark(true),
      labelMark(false),
      // A mediana: um triângulo a meio da barra, com o escalão escrito à direita.
      Plot.dot(rows, {
        x: 50,
        y: (row: (typeof rows)[number]) => row.top - 8,
        symbol: 'triangle',
        r: 4.5,
        rotate: 180,
        fill: chartColors.text,
      }),
      Plot.text(rows, {
        x: 50,
        y: (row: (typeof rows)[number]) => row.top - 9,
        dx: 9,
        text: (row: (typeof rows)[number]) => row.bar.medianText,
        textAnchor: 'start',
        fontSize: labelSize,
        fill: chartColors.text,
      }),
      // O colchete do zero ao limiar e a parte abaixo dele.
      Plot.ruleY(rows, {
        x1: 0,
        x2: (row: (typeof rows)[number]) => row.bar.below.share,
        y: 'bracketY',
        stroke: chartColors.text,
        strokeWidth: 1,
      }),
      Plot.ruleX(
        rows.flatMap((row) => [0, row.bar.below.share].map((x) => ({ x, row }))),
        {
          x: 'x',
          y1: (item: { row: (typeof rows)[number] }) => item.row.bottom + 3,
          y2: (item: { row: (typeof rows)[number] }) => item.row.bracketY,
          stroke: chartColors.text,
          strokeWidth: 1,
        },
      ),
      Plot.text(rows, {
        x: 0,
        y: (row: (typeof rows)[number]) => row.bracketY + 5,
        text: (row: (typeof rows)[number]) => row.bar.below.text,
        textAnchor: 'start',
        lineAnchor: 'top',
        fontSize: labelSize,
        fontWeight: 700,
        fill: chartColors.text,
      }),
    ],
  }
}

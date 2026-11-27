import * as Plot from '@observablehq/plot'

import { chartColors } from './theme'
import type { ChartSize } from './types'

/**
 * Um percurso do despejo e a duração média que se conhece para ele. `from`/`to` em meses: um intervalo quando a média
 * variou com o ano (por exemplo, 2,7 a 4,0 meses em 2014–2017), uma barra quando há um só valor (`from` ausente).
 */
export type EvictionRoute = {
  label: string
  to: number
  from?: number
  /** Texto do valor, escrito no fim da barra («9,6 meses (293 dias), média»). */
  valueLabel: string
  /** Depois da barra, a tracejado, o troço que nenhum número mede (até à entrega da casa). */
  open: boolean
  /** Marca extra na barra (por exemplo, a média de anos anteriores). */
  mark?: { at: number; label: string }
}

export type EvictionRoutesOptions = {
  /** Eixo alargado até aos anos que alguns proprietários dizem que demora, com a faixa dessa afirmação. */
  expanded: boolean
  /** Faixa dos «três a cinco anos», em meses, e o seu rótulo. */
  claim: { from: number; to: number; label: string }
  /** Fim do eixo no modo normal, em meses. */
  domainMax: number
}

type Row = EvictionRoute & {
  labelY: number
  barY: number
  valueY: number
  markY: number
  noteY: number
}

const fontSize = 12
/** Largura média de uma letra, em ems, para estimar quantas linhas ocupa um rótulo (por excesso). */
const charEm = 0.6

/** Linhas que um rótulo ocupa, numa estimativa por excesso da largura das letras. */
const linesFor = (text: string, innerWidth: number) =>
  Math.max(1, Math.ceil((text.length * fontSize * charEm) / innerWidth))

/**
 * Barras de percurso numa régua comum de meses: cada linha começa no pedido (ou na entrada do processo) e acaba onde
 * acaba a medida. O medido vai a cheio; o que nenhum número mede vai a tracejado. Por baixo de cada barra, o valor e,
 * quando há tracejado, o que ele quer dizer, escritos por extenso (legíveis a 360 px).
 */
export function createEvictionRoutesPlotOptions(
  routes: readonly EvictionRoute[],
  { width }: ChartSize,
  { expanded, claim, domainMax }: EvictionRoutesOptions,
): Plot.PlotOptions {
  const narrow = width < 560
  const marginLeft = narrow ? 12 : 18
  const marginRight = narrow ? 16 : 28
  const innerWidth = width - marginLeft - marginRight
  const barHeight = 14
  const lineHeight = fontSize * 1.3
  const expandedTop = narrow ? 70 : 44
  const top = expanded ? expandedTop : 8
  const max = expanded ? claim.to : domainMax
  // Cada linha: rótulo (uma ou mais linhas de texto), barra, valor e, se houver tracejado, a nota.
  let cursor = top
  const rows: Row[] = routes.map((route) => {
    const labelY = cursor
    const barY = labelY + linesFor(route.label, innerWidth) * lineHeight + barHeight / 2 + 2
    const valueY = barY + barHeight / 2 + lineHeight * 0.8
    const markY = valueY + (route.mark ? lineHeight : 0)
    const noteY = markY + lineHeight
    cursor = (route.open ? noteY : markY) + lineHeight + 4
    return { ...route, labelY, barY, valueY, markY, noteY }
  })
  const height = cursor + 40
  const box = (row: Row) => ({ y1: row.barY - barHeight / 2, y2: row.barY + barHeight / 2 })

  // As posições verticais vão em píxeis (escala identidade); as horizontais, em meses.
  const solid = rows.map((row) => ({ x1: 0, x2: row.from ?? row.to, ...box(row) }))
  const spans = rows
    .filter((row) => row.from !== undefined)
    .map((row) => ({ x1: row.from!, x2: row.to, ...box(row) }))
  const open = rows.filter((row) => row.open).map((row) => ({ x1: row.to, x2: max, y: row.barY }))
  // A nota da marca fica numa linha sua; a seta aponta para a marca, do lado onde o texto cabe.
  const marks = rows
    .filter((row) => row.mark)
    .map((row) => {
      const right = row.mark!.at / max > 0.5
      return {
        x: row.mark!.at,
        label: right ? `${row.mark!.label} ↑` : `↑ ${row.mark!.label}`,
        anchor: right ? ('end' as const) : ('start' as const),
        ...box(row),
        markY: row.markY,
      }
    })
  const text = { fontSize: 11, textAnchor: 'start' as const, lineAnchor: 'middle' as const }

  return {
    width,
    height,
    marginTop: 0,
    marginLeft,
    marginRight,
    marginBottom: 40,
    x: {
      domain: [0, max],
      label: 'meses →',
      labelAnchor: 'left',
      labelOffset: 34,
      ticks: narrow ? 4 : 6,
      grid: true,
    },
    y: { type: 'identity', axis: null },
    marks: [
      ...(expanded
        ? [
            Plot.rectX([claim], {
              x1: 'from',
              x2: 'to',
              y1: top - 6,
              y2: height - 40,
              fill: chartColors.highlight,
              fillOpacity: 0.28,
            }),
            Plot.text([claim], {
              x: (d: typeof claim) => (d.from + d.to) / 2,
              y: 6,
              text: 'label',
              lineAnchor: 'top',
              lineWidth: narrow ? 9 : 18,
              fill: chartColors.text,
              fontSize: 11,
            }),
          ]
        : []),
      Plot.rect(solid, { x1: 'x1', x2: 'x2', y1: 'y1', y2: 'y2', fill: chartColors.primary }),
      Plot.rect(spans, {
        x1: 'x1',
        x2: 'x2',
        y1: 'y1',
        y2: 'y2',
        fill: chartColors.primary,
        fillOpacity: 0.45,
      }),
      Plot.ruleY(open, {
        x1: 'x1',
        x2: 'x2',
        y: 'y',
        stroke: chartColors.muted,
        strokeWidth: 2,
        strokeDasharray: '5,4',
      }),
      Plot.ruleX(marks, {
        x: 'x',
        y1: (d: (typeof marks)[number]) => d.y1 - 3,
        y2: (d: (typeof marks)[number]) => d.y2 + 3,
        stroke: chartColors.text,
        strokeWidth: 2,
      }),
      Plot.text(rows, {
        x: 0,
        y: 'labelY',
        text: 'label',
        textAnchor: 'start',
        lineAnchor: 'top',
        lineWidth: (innerWidth / fontSize) * 0.95,
        fontSize,
        fontWeight: 700,
        fill: chartColors.text,
      }),
      Plot.text(rows, {
        ...text,
        x: 0,
        y: 'valueY',
        text: 'valueLabel',
        fontWeight: 700,
        fill: chartColors.text,
      }),
      Plot.text(
        rows.filter((row) => row.open),
        {
          ...text,
          x: 0,
          y: 'noteY',
          text: () =>
            narrow
              ? '- - - e ainda falta a entrega da casa'
              : '- - - e depois ainda falta a entrega da casa: sem dados',
          fill: chartColors.muted,
        },
      ),
      ...(['start', 'end'] as const).map((anchor) =>
        Plot.text(
          marks.filter((mark) => mark.anchor === anchor),
          {
            ...text,
            x: 'x',
            y: 'markY',
            text: 'label',
            textAnchor: anchor,
            dx: anchor === 'end' ? 4 : -4,
            fill: chartColors.text,
          },
        ),
      ),
    ],
  }
}

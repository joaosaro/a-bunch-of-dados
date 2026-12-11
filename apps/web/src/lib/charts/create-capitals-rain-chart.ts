import * as Plot from '@observablehq/plot'

import { formatDecimal, formatInteger } from '../format'
import { days, mm } from '../chuva/chuva'
import { textWidth } from './create-annual-rain-chart'
import { chartColors, chartNeutral } from './theme'
import { tipSize } from './tips'
import type { ChartSize } from './types'

/** As duas camadas de V4: cidades portuguesas (normais do IPMA) e capitais europeias (observações do ECA&D). */
export type CityLayer = 'portugal' | 'europe'

/** Uma cidade de V4: média de um ano normal (1991–2020). */
export type CityRainPoint = {
  key: string
  name: string
  station: string
  layer: CityLayer
  /** O nome da fonte na dica: «normal do IPMA» ou «ECA&D». */
  source: string
  mm: number
  rainDays: number
  /** Total do ano a dividir pelos dias com pelo menos 1 mm. */
  perRainDay: number
}

/** Uma cidade com o nome escrito junto ao ponto; `values` acrescenta «794 mm em 76 dias». */
export type CityLabel = { key: string; values?: boolean }

/** Os nomes de cada vista, por ordem de prioridade: o que não couber sem colisões fica só na dica e na tabela. */
export type CapitalsLabelSets = { base: readonly CityLabel[]; withOthers: readonly CityLabel[] }

export type CapitalsRainOptions = {
  /** Todas as cidades (Lisboa, as outras portuguesas e as capitais europeias). */
  rows: readonly CityRainPoint[]
  /** A cidade em destaque (cor e ponto maior); está sempre à vista. */
  highlight: string
  /**
   * Os nomes por vista: `base` (só o destaque e as capitais europeias) ou `withOthers` (com a caixa marcada, que
   * junta as outras cidades portuguesas).
   */
  labels: { wide: CapitalsLabelSets; narrow: CapitalsLabelSets }
  /** As anotações de quadrante, em cinzento; no telemóvel passam para a legenda. */
  quadrants: { topLeft: string; bottomRight: string }
  /** As indicações dos eixos; a do eixo vertical leva a unidade (mm por ano). */
  axes: { x: string; y: string }
  /** Os limites dos eixos (ambos a partir de zero). */
  maxDays: number
  maxMm: number
}

/** A largura a partir da qual V4 usa a versão larga (nomes todos e anotações de quadrante). */
export const capitalsWideFrom = 560

/** As cidades à vista: com a caixa desmarcada, o destaque e as capitais europeias; marcada, todas. */
export const visibleCities = (
  { rows, highlight }: Pick<CapitalsRainOptions, 'rows' | 'highlight'>,
  showOthers: boolean,
) => (showOthers ? rows : rows.filter((row) => row.layer === 'europe' || row.key === highlight))

/** «Lisboa: 794 mm em 76 dias». */
export const cityNote = (row: { name: string; mm: number; rainDays: number }) =>
  `${row.name}: ${mm(row.mm)} em ${days(row.rainDays)} dias`

/** A dica de uma cidade: nome, estação, fonte, mm, dias e chuva por dia de chuva. */
export const cityTitle = (row: CityRainPoint) =>
  [
    row.name,
    `Estação: ${row.station}`,
    `Fonte: ${row.source}`,
    `${mm(row.mm)} por ano`,
    `${days(row.rainDays)} dias de chuva`,
    `${formatDecimal(row.perRainDay)} mm por dia de chuva`,
  ].join('\n')

type Box = { left: number; top: number; right: number; bottom: number }

/** Um nome colocado: a caixa em píxeis e, se ficou longe do ponto, a linha fina até ele. */
export type PlacedLabel = {
  key: string
  text: string
  bold: boolean
  box: Box
  leader: boolean
}

const overlaps = (a: Box, b: Box) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom

/**
 * Coloca os nomes sem colisões: para cada cidade, pela ordem de prioridade, experimenta posições à volta do ponto
 * (à direita, à esquerda, por cima, por baixo, nas diagonais e por cima ou por baixo encostadas a um lado), primeiro encostadas e depois mais longe, com uma linha
 * fina até ao ponto. Fica a primeira que não toca noutro nome, noutro ponto, nas caixas reservadas nem sai da área.
 * Uma cidade sem posição livre fica sem nome (aparece na dica e na tabela).
 */
export function placeLabels({
  points,
  labels,
  bounds,
  reserved,
  fontSize,
}: {
  points: ReadonlyArray<{ key: string; x: number; y: number; r: number }>
  labels: ReadonlyArray<{ key: string; text: string; bold: boolean }>
  bounds: Box
  reserved: readonly Box[]
  fontSize: number
}): PlacedLabel[] {
  const dots = points.map((point) => ({
    key: point.key,
    box: {
      left: point.x - point.r - 1,
      right: point.x + point.r + 1,
      top: point.y - point.r - 1,
      bottom: point.y + point.r + 1,
    },
  }))
  const placed: PlacedLabel[] = []
  for (const label of labels) {
    const point = points.find((item) => item.key === label.key)
    if (!point) {
      continue
    }
    const lines = label.text.split('\n')
    const width = Math.max(
      ...lines.map((line) => textWidth(line, fontSize) * (label.bold ? 1.08 : 1)),
    )
    const height = lines.length * fontSize * 1.2
    const candidates = [3, 16, 30, 48, 70].flatMap((gap) => {
      const near = point.r + gap
      const diagonal = point.r * 0.7 + gap * 0.7
      return [
        { dx: near, dy: -height / 2 },
        { dx: -near - width, dy: -height / 2 },
        { dx: -width / 2, dy: -near - height },
        { dx: -width / 2, dy: near },
        { dx: diagonal, dy: -diagonal - height },
        { dx: -diagonal - width, dy: -diagonal - height },
        { dx: diagonal, dy: diagonal },
        { dx: -diagonal - width, dy: diagonal },
        // Por cima e por baixo, encostado à esquerda ou à direita do ponto.
        { dx: -width + point.r, dy: -near - height },
        { dx: -point.r, dy: -near - height },
        { dx: -width + point.r, dy: near },
        { dx: -point.r, dy: near },
      ].map((offset) => ({ ...offset, leader: gap > 3 }))
    })
    const fits = (box: Box) =>
      box.left >= bounds.left &&
      box.right <= bounds.right &&
      box.top >= bounds.top &&
      box.bottom <= bounds.bottom &&
      !reserved.some((other) => overlaps(box, other)) &&
      !placed.some((other) => overlaps(box, other.box)) &&
      !dots.some((dot) => dot.key !== label.key && overlaps(box, dot.box))
    for (const candidate of candidates) {
      const box = {
        left: point.x + candidate.dx,
        top: point.y + candidate.dy,
        right: point.x + candidate.dx + width,
        bottom: point.y + candidate.dy + height,
      }
      if (fits(box)) {
        placed.push({
          key: label.key,
          text: label.text,
          bold: label.bold,
          box,
          leader: candidate.leader,
        })
        break
      }
    }
  }
  return placed
}

/** O ponto da caixa mais perto de (x, y): onde a linha fina chega ao nome. */
const nearestOnBox = (box: Box, x: number, y: number) => ({
  x: Math.min(Math.max(x, box.left), box.right),
  y: Math.min(Math.max(y, box.top), box.bottom),
})

/**
 * V4: dias de chuva por ano (x) contra chuva por ano (y), ambos a partir de zero e fixos (os pontos não saltam quando
 * a caixa junta as outras cidades portuguesas). Todos os pontos são círculos: cidades portuguesas a azul, capitais
 * europeias a cinzento, a cidade em destaque a coral e maior; a cor não é a única pista (legenda, nomes e fonte na
 * dica). Só um subconjunto tem o nome escrito, colocado sem colisões; as outras cidades aparecem na dica e na tabela
 * do separador Dados.
 */
export function createCapitalsRainPlotOptions(
  { rows: allRows, highlight, labels, quadrants, axes, maxDays, maxMm }: CapitalsRainOptions,
  { width }: ChartSize,
  showOthers = false,
): Plot.PlotOptions {
  const rows = visibleCities({ rows: allRows, highlight }, showOthers)
  const narrow = width < capitalsWideFrom
  const height = narrow ? 420 : 480
  const margin = { top: 34, right: narrow ? 26 : 30, bottom: 42, left: narrow ? 46 : 52 }
  const fontSize = narrow ? 11 : 12
  const radius = { portugal: 4.5, europe: 4.5, highlight: 7 }
  const xPx = (value: number) =>
    margin.left + (value / maxDays) * (width - margin.left - margin.right)
  const yPx = (value: number) =>
    margin.top + (1 - value / maxMm) * (height - margin.top - margin.bottom)
  const xData = (px: number) =>
    ((px - margin.left) / (width - margin.left - margin.right)) * maxDays
  const yData = (px: number) =>
    (1 - (px - margin.top) / (height - margin.top - margin.bottom)) * maxMm

  const main = rows.find((row) => row.key === highlight)
  const others = rows.filter((row) => row.key !== highlight)
  const radiusOf = (row: CityRainPoint) =>
    row.key === highlight ? radius.highlight : radius[row.layer]

  // As anotações de quadrante (só na versão larga) ficam nos cantos vazios e reservam o seu espaço.
  const inner = {
    left: margin.left,
    right: width - margin.right,
    top: margin.top,
    bottom: height - margin.bottom,
  }
  const quadrantNotes = narrow
    ? []
    : [
        {
          text: quadrants.topLeft,
          x: inner.left + 8,
          y: inner.top + 8,
          anchor: 'start' as const,
          box: {
            left: inner.left + 4,
            right: inner.left + 12 + textWidth(quadrants.topLeft, fontSize),
            top: inner.top + 2,
            bottom: inner.top + 8 + fontSize * 1.2,
          },
        },
        {
          text: quadrants.bottomRight,
          x: inner.right - 8,
          y: inner.bottom - 8 - fontSize * 1.2,
          anchor: 'end' as const,
          box: {
            left: inner.right - 12 - textWidth(quadrants.bottomRight, fontSize),
            right: inner.right - 4,
            top: inner.bottom - 10 - fontSize * 1.2,
            bottom: inner.bottom - 2,
          },
        },
      ]

  // No telemóvel, o nome com valores parte-se em duas linhas para caber.
  const noteText = (row: CityRainPoint) =>
    narrow ? cityNote(row).replace(': ', ':\n') : cityNote(row)
  const wanted = (narrow ? labels.narrow : labels.wide)[showOthers ? 'withOthers' : 'base'].flatMap(
    (label) => {
      const row = rows.find((item) => item.key === label.key)
      return row
        ? [
            {
              key: row.key,
              text: label.values ? noteText(row) : row.name,
              bold: row.key === highlight,
            },
          ]
        : []
    },
  )
  const placed = placeLabels({
    points: rows.map((row) => ({
      key: row.key,
      x: xPx(row.rainDays),
      y: yPx(row.mm),
      r: radiusOf(row),
    })),
    labels: wanted,
    // Os nomes podem entrar na margem direita (a do último valor do eixo), mas não sair do gráfico.
    bounds: { left: inner.left + 2, right: width - 2, top: inner.top, bottom: inner.bottom - 2 },
    reserved: quadrantNotes.map((note) => note.box),
    fontSize,
  })
  const labelRows = placed.map((label) => ({
    ...label,
    x: xData(label.box.left),
    y: yData((label.box.top + label.box.bottom) / 2),
  }))
  const leaders = placed.flatMap((label) => {
    if (!label.leader) {
      return []
    }
    const row = rows.find((item) => item.key === label.key)!
    const end = nearestOnBox(label.box, xPx(row.rainDays), yPx(row.mm))
    return [{ x1: row.rainDays, y1: row.mm, x2: xData(end.x), y2: yData(end.y) }]
  })

  const xTicks = narrow ? [0, 50, 100, 150] : [0, 25, 50, 75, 100, 125, 150]
  const yTicks = narrow ? [0, 500, 1000, 1500] : [0, 250, 500, 750, 1000, 1250, 1500]
  const halo = { stroke: 'var(--panel, #fff)', strokeWidth: 3, paintOrder: 'stroke' } as const

  return {
    width,
    height,
    marginTop: margin.top,
    marginRight: margin.right,
    marginBottom: margin.bottom,
    marginLeft: margin.left,
    x: {
      domain: [0, maxDays],
      label: axes.x,
      labelAnchor: 'right',
      labelArrow: 'none',
      ticks: xTicks,
      tickSize: 0,
      tickFormat: (value: number) =>
        value === maxDays ? `${formatInteger(value)} dias` : formatInteger(value),
    },
    y: {
      domain: [0, maxMm],
      label: axes.y,
      labelAnchor: 'top',
      labelArrow: 'none',
      ticks: yTicks,
      tickSize: 0,
      tickFormat: (value: number) => formatInteger(value),
    },
    marks: [
      Plot.gridY(yTicks, { stroke: chartColors.grid, strokeOpacity: 1 }),
      Plot.gridX(xTicks, { stroke: chartColors.grid, strokeOpacity: 1 }),
      Plot.ruleX([0], { stroke: chartColors.text }),
      Plot.ruleY([0], { stroke: chartColors.text }),
      ...quadrantNotes.map((note) =>
        Plot.text([note], {
          x: () => xData(note.x),
          y: () => yData(note.y),
          text: 'text',
          textAnchor: note.anchor,
          lineAnchor: 'top',
          fontSize,
          fill: chartColors.muted,
        }),
      ),
      Plot.link(leaders, {
        x1: 'x1',
        y1: 'y1',
        x2: 'x2',
        y2: 'y2',
        stroke: chartColors.muted,
        strokeWidth: 1,
      }),
      Plot.dot(
        others.filter((row) => row.layer === 'portugal'),
        {
          x: 'rainDays',
          y: 'mm',
          r: radius.portugal,
          symbol: 'circle',
          fill: chartColors.primary,
          stroke: 'var(--panel, #fff)',
          strokeWidth: 1.5,
        },
      ),
      Plot.dot(
        others.filter((row) => row.layer === 'europe'),
        {
          x: 'rainDays',
          y: 'mm',
          r: radius.europe,
          symbol: 'circle',
          fill: chartNeutral,
          stroke: 'var(--panel, #fff)',
          strokeWidth: 1.5,
        },
      ),
      Plot.dot(main ? [main] : [], {
        x: 'rainDays',
        y: 'mm',
        r: radius.highlight,
        symbol: 'circle',
        fill: chartColors.comparison,
        stroke: 'var(--panel, #fff)',
        strokeWidth: 2,
      }),
      ...[false, true].map((bold) =>
        Plot.text(
          labelRows.filter((label) => label.bold === bold),
          {
            x: 'x',
            y: 'y',
            text: 'text',
            textAnchor: 'start',
            lineAnchor: 'middle',
            lineHeight: 1.2,
            fontSize,
            fontWeight: bold ? 800 : 400,
            fill: chartColors.text,
            ...halo,
          },
        ),
      ),
      Plot.tip(
        rows,
        Plot.pointer({
          x: 'rainDays',
          y: 'mm',
          ...tipSize(narrow),
          title: (row: CityRainPoint) => cityTitle(row),
        }),
      ),
    ],
  }
}

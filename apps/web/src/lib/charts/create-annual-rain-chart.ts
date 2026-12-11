import * as Plot from '@observablehq/plot'

import { formatOrdinalWord, formatPct } from '../format'
import { mm, periodText, statusName } from '../chuva/chuva'
import type { TrendPoint } from '../chuva/trend'
import { spreadLabelPositions } from './labels'
import { patternDefsMark, patternFill } from './patterns'
import { chartColors } from './theme'
import { tipSize } from './tips'
import type { ChartSize } from './types'

// A chuva do continente em percentagem de um ano normal (média de 1991–2020 = 100%), em barras a partir do zero: V1
// (cada ano de 2000 a 2025), V2 «Anos» (cada ano desde 1931) e V2 «Décadas» (uma barra por década). Partilham a linha
// tracejada dos 100%, os provisórios riscados e com rótulo, a reta de tendência com a sua faixa de confiança e as
// chaves por cima do gráfico.

/** Um ano: % de um ano normal (como publicado, a uma casa), mm e estado. */
export type PctYear = { year: number; pct: number; mm: number; provisional: boolean }

/** Uma década: % de um ano normal, mm, anos que tem e se está incompleta ou é provisória. */
export type PctDecade = {
  decade: number
  from: number
  to: number
  years: number
  pct: number
  mm: number
  partial: boolean
  provisional: boolean
}

/** A reta de tendência (sempre com a faixa) e a sua chave: longa no ecrã largo, curta no telemóvel. */
export type TrendKey = { points: readonly TrendPoint[]; label: string; short: string }

const panel = 'var(--panel, #fff)'
/** As barras nunca passam de 24 px de largura: o resto do espaço fica vazio. */
const MAX_BAR_PX = 24
const halo = { stroke: panel, strokeWidth: 3, paintOrder: 'stroke' } as const

/** «61%»: percentagem inteira, como nos rótulos. */
export const pct = (value: number) => formatPct(value, 0)

/** Metade da largura de uma barra, em anos: até 38% do passo, e nunca mais de 24 px no total. */
export const barHalfWidth = (pxPerYear: number) => Math.min(0.38, MAX_BAR_PX / 2 / pxPerYear)

/** Largura aproximada de um texto, em píxeis (algarismos e letras de uma fonte sem serifa). */
export const textWidth = (text: string, fontSize: number) => text.length * fontSize * 0.6

/**
 * As posições horizontais dos anos escritos (na vertical, por cima das barras), afastadas o bastante para não se
 * sobreporem quando os anos são vizinhos. Recebe e devolve anos; `pxPerYear` é a largura de um ano em píxeis.
 */
export function spreadYearLabels(years: readonly number[], pxPerYear: number, gap: number) {
  return spreadLabelPositions(
    years.map((year) => year * pxPerYear),
    gap,
  ).map((px) => px / pxPerYear)
}

/** O fim da sequência mais longa de anos seguidos abaixo da referência: aí, o rótulo da linha não toca em barras. */
export function longestRunBelow(rows: readonly { year: number; pct: number }[], reference: number) {
  let best = { length: 0, end: rows.at(-1)!.year }
  let length = 0
  for (const row of rows) {
    length = row.pct < reference ? length + 1 : 0
    if (length > best.length) {
      best = { length, end: row.year }
    }
  }
  return best
}

/**
 * O valor escrito por cima de uma barra não pode tocar nas barras vizinhas: se o texto, centrado no ano, passa por cima
 * de uma vizinha mais alta, sobe até ao topo dela (e uma linha fina liga-o à sua barra). Devolve, por ano, a altura onde
 * o texto assenta e se foi levantado.
 */
export function liftedValueLabels(
  rows: readonly PctYear[],
  years: readonly number[],
  pxPerYear: number,
  labelPx: (row: PctYear) => number,
) {
  const half = barHalfWidth(pxPerYear)
  return rows
    .filter((row) => years.includes(row.year))
    .map((row) => {
      const reach = labelPx(row) / 2 / pxPerYear + half
      const blocking = rows.filter(
        (other) =>
          other.year !== row.year && Math.abs(other.year - row.year) < reach && other.pct > row.pct,
      )
      const top = Math.max(row.pct, ...blocking.map((other) => other.pct))
      return { ...row, labelPct: top, lifted: top > row.pct }
    })
}

/** Uma linha da chave por cima do gráfico: o símbolo, o texto e de que lado fica. */
export type KeyLine = { glyph: 'normal' | 'trend'; text: string; align: 'left' | 'right' }

/**
 * As linhas da chave. No ecrã largo, numa só linha: a normal à esquerda (se não tiver rótulo junto à linha) e a reta
 * à direita. No telemóvel, uma por baixo da outra, encostadas à esquerda, e a da reta na versão curta.
 */
export function chartKey(
  narrow: boolean,
  normalLabel: string,
  normalInKey: boolean,
  trend?: TrendKey,
): KeyLine[] {
  if (narrow) {
    return [
      { glyph: 'normal', text: normalLabel, align: 'left' },
      ...(trend ? [{ glyph: 'trend' as const, text: trend.short, align: 'left' as const }] : []),
    ]
  }
  return [
    ...(normalInKey
      ? [{ glyph: 'normal' as const, text: normalLabel, align: 'left' as const }]
      : []),
    ...(trend ? [{ glyph: 'trend' as const, text: trend.label, align: 'right' as const }] : []),
  ]
}

/** A posição de cada ano entre os mais secos, pelos mm (1 = o mais seco). */
export function dryRanks(rows: readonly PctYear[]) {
  return new Map(
    [...rows]
      .sort((a, b) => a.mm - b.mm || a.year - b.year)
      .map((row, index) => [row.year, index + 1]),
  )
}

/** A dica de um ano: % de um ano normal, mm, (a posição entre os mais secos) e o estado. */
export function pctYearTitle(row: PctYear, rank?: { position: number; since: number }) {
  const position = rank
    ? `\n${formatOrdinalWord(rank.position).replace(/^./, (c) => c.toUpperCase())} mais seco desde ${rank.since}`
    : ''
  return `${pct(row.pct)} de um ano normal em ${row.year}\n${mm(row.mm)}${position}\n${statusName(row.provisional)}`
}

/** A dica de uma década: % de um ano normal, mm por ano e os anos que conta. */
export const pctDecadeTitle = (row: PctDecade) =>
  `${pct(row.pct)} de um ano normal\n${mm(row.mm)} por ano\n${periodText(row.from, row.to)}${row.partial ? ` (${row.years} anos)` : ''}`

type Layout = {
  narrow: boolean
  marginTop: number
  height: number
  plotHeight: number
  left: number
  right: number
  /** Uma posição na margem de cima, em píxeis a partir do topo, convertida para o valor do eixo. */
  fromTop: (px: number) => number
  yMax: number
}

const margins = (narrow: boolean) => ({ left: narrow ? 46 : 52, right: narrow ? 10 : 16 })

/** A margem de cima cresce com as linhas da chave; o gráfico tem sempre a mesma altura. */
function layout(
  width: number,
  yMax: number,
  keyLines: number,
  xLeft: number,
  xRight: number,
): Layout {
  const narrow = width < 560
  const keyRows = narrow ? keyLines : Math.min(keyLines, 1)
  const marginTop = keyRows ? 14 + 15 * (keyRows - 1) + 18 : 24
  const plotHeight = narrow ? 290 : 330
  const fromTop = (px: number) => yMax + ((marginTop - px) / plotHeight) * yMax
  return {
    narrow,
    marginTop,
    height: plotHeight + marginTop + 30,
    plotHeight,
    left: xLeft,
    right: xRight,
    fromTop,
    yMax,
  }
}

/** As marcas da chave: símbolos (traço tracejado da normal; faixa e reta da tendência) e textos. */
function keyMarks(lines: readonly KeyLine[], frame: Layout, pxPerUnit: number) {
  const { narrow, left, right, fromTop, yMax, plotHeight } = frame
  const size = narrow ? 10 : 12
  const glyphPx = 24
  const units = (px: number) => px / pxPerUnit
  const bandHalf = (5 / plotHeight) * yMax
  const placed = lines.map((line, index) => {
    const y = fromTop(14 + (narrow ? index * 15 : 0) - 4)
    const textWidthPx = textWidth(line.text, size) * 0.92
    const glyphStart = line.align === 'left' ? left : right - units(textWidthPx + 10 + glyphPx)
    return {
      ...line,
      y,
      glyphStart,
      glyphEnd: glyphStart + units(glyphPx),
      textX: line.align === 'left' ? glyphStart + units(glyphPx + 6) : right,
    }
  })
  const trend = placed.filter((line) => line.glyph === 'trend')
  const normal = placed.filter((line) => line.glyph === 'normal')
  return [
    Plot.rect(trend, {
      x1: 'glyphStart',
      x2: 'glyphEnd',
      y1: (line: (typeof placed)[number]) => line.y - bandHalf,
      y2: (line: (typeof placed)[number]) => line.y + bandHalf,
      fill: chartColors.highlight,
      fillOpacity: 0.35,
    }),
    Plot.link(trend, {
      x1: 'glyphStart',
      x2: 'glyphEnd',
      y1: 'y',
      y2: 'y',
      stroke: chartColors.comparison,
      strokeWidth: 2,
    }),
    Plot.link(normal, {
      x1: 'glyphStart',
      x2: 'glyphEnd',
      y1: 'y',
      y2: 'y',
      stroke: chartColors.text,
      strokeWidth: 1.5,
      strokeDasharray: '6,4',
    }),
    ...(['left', 'right'] as const).map((align) =>
      Plot.text(
        placed.filter((line) => line.align === align),
        {
          x: 'textX',
          y: 'y',
          text: 'text',
          textAnchor: align === 'left' ? 'start' : 'end',
          fontSize: size,
          fontWeight: 700,
          fill: chartColors.text,
        },
      ),
    ),
  ]
}

/** A linha tracejada dos 100%, com um contorno da cor do fundo para se ler contínua por cima das barras. */
function normalLine(x1: number, x2: number) {
  return [
    Plot.ruleY([100], { x1, x2, stroke: panel, strokeWidth: 5 }),
    Plot.ruleY([100], {
      x1,
      x2,
      stroke: chartColors.text,
      strokeWidth: 1.5,
      strokeDasharray: '6,4',
    }),
  ]
}

/** A faixa de confiança (translúcida, com bordos finos) e a reta (coral, com contorno da cor do fundo). */
function trendMarks(trend: TrendKey) {
  return {
    band: [
      Plot.areaY(trend.points, {
        x: 'year',
        y1: 'low',
        y2: 'high',
        fill: chartColors.highlight,
        fillOpacity: 0.35,
      }),
      ...(['low', 'high'] as const).map((edge) =>
        Plot.lineY(trend.points, {
          x: 'year',
          y: edge,
          stroke: chartColors.comparison,
          strokeOpacity: 0.7,
          strokeWidth: 1,
        }),
      ),
    ],
    line: [
      Plot.lineY(trend.points, { x: 'year', y: 'fit', stroke: panel, strokeWidth: 6 }),
      Plot.lineY(trend.points, {
        x: 'year',
        y: 'fit',
        stroke: chartColors.comparison,
        strokeWidth: 2,
        strokeLinecap: 'round',
      }),
    ],
  }
}

const yAxis = (yMax: number) => ({
  domain: [0, yMax],
  ticks: Array.from({ length: Math.floor(yMax / 50) + 1 }, (_, index) => index * 50),
  tickFormat: (value: number) => pct(value),
  label: null,
  tickSize: 0,
})

export type PctYearBarsOptions = {
  rows: readonly PctYear[]
  /** O topo do eixo (150%, por exemplo). */
  yMax: number
  /** «Ano normal (1991–2020) = 100%». */
  normalLabel: string
  /** No ecrã largo, o rótulo da normal vai junto à linha (V1); senão, vai na chave. */
  normalDirect: boolean
  trend?: TrendKey
  /** Anos com o valor escrito por cima da barra (no telemóvel, só os que cabem sem tocar nas vizinhas). */
  valueYears: readonly number[]
  /** Anos em destaque (cor da série e o ano escrito por cima, na vertical); os outros a cinzento. Vazio: todos na cor da série. */
  marked: readonly number[]
  /** A dica diz também a posição entre os mais secos. */
  withRank: boolean
  /** As marcas do eixo dos anos: no ecrã largo e no telemóvel (por omissão, os múltiplos de 5, o primeiro e o último). */
  xTicks?: { wide: readonly number[]; narrow: readonly number[] }
  provisionalLabel: string
  idPrefix: string
}

/**
 * V1 e V2 «Anos»: uma barra por ano, em % de um ano normal, a partir do zero, com a linha tracejada dos 100%, a reta
 * de tendência sobre a sua faixa de confiança a 95% (sempre juntas), os provisórios riscados e com rótulo, e, conforme
 * o gráfico, valores escritos em alguns anos ou os anos mais secos em destaque com o ano escrito. A normal (tracejada,
 * escura) e a reta (contínua, coral) distinguem-se pelo traço e pelo rótulo, não só pela cor.
 */
export function createPctYearBarsPlotOptions(
  options: PctYearBarsOptions,
  { width }: ChartSize,
): Plot.PlotOptions {
  const { rows, yMax, normalLabel, normalDirect, trend, valueYears, marked, withRank } = options
  const first = rows[0]!.year
  const last = rows.at(-1)!.year
  const narrow = width < 560
  const keyLines = chartKey(narrow, normalLabel, !normalDirect, trend)
  const frame = layout(width, yMax, keyLines.length, first - 0.6, last + 0.6)
  const margin = margins(narrow)
  const pxPerYear = (width - margin.left - margin.right) / (last - first + 1.2)
  const half = barHalfWidth(pxPerYear)
  const radius = Math.min(4, half * pxPerYear)
  const hatch = `${options.idPrefix}-provisorio`
  const highlightAll = marked.length === 0
  const colourOf = (row: PctYear) =>
    highlightAll || marked.includes(row.year) ? chartColors.primary : chartColors.muted
  const valueSize = narrow ? 11 : 12
  const unitsPerPx = yMax / frame.plotHeight
  const values = liftedValueLabels(rows, valueYears, pxPerYear, (row) =>
    textWidth(pct(row.pct), valueSize),
  ).filter((row) => !narrow || !row.lifted)
  const lifted = values.filter((row) => row.lifted)
  const markedRows = rows.filter((row) => marked.includes(row.year))
  const markedSize = narrow ? 10 : 11
  const markedX = spreadYearLabels(
    markedRows.map((row) => row.year),
    pxPerYear,
    markedSize + 2,
  )
  const markedLabels = markedRows.map((row, index) => ({ ...row, labelX: markedX[index]! }))
  const ranks = dryRanks(rows)
  const run = longestRunBelow(rows, 100)
  const provisional = rows.filter((row) => row.provisional)
  const provisionalLevel = yMax * 0.97
  const lines = trend ? trendMarks(trend) : { band: [], line: [] }
  const xTicks =
    options.xTicks?.[narrow ? 'narrow' : 'wide'] ??
    rows.map((row) => row.year).filter((year) => year === first || year === last || year % 5 === 0)

  return {
    width,
    height: frame.height,
    marginTop: frame.marginTop,
    marginRight: margin.right,
    marginBottom: 30,
    marginLeft: margin.left,
    x: {
      domain: [first - 0.6, last + 0.6],
      ticks: xTicks,
      tickFormat: (value: number) => String(value),
      label: null,
      tickSize: 0,
    },
    y: yAxis(yMax),
    marks: [
      patternDefsMark([
        { id: hatch, kind: 'hatch', color: highlightAll ? chartColors.primary : chartColors.muted },
      ]),
      Plot.gridY({ ticks: yAxis(yMax).ticks, stroke: chartColors.grid, strokeOpacity: 1 }),
      Plot.rectY(rows, {
        x1: (row: PctYear) => row.year - half,
        x2: (row: PctYear) => row.year + half,
        y: 'pct',
        fill: (row: PctYear) => (row.provisional ? patternFill(hatch) : colourOf(row)),
        stroke: (row: PctYear) => (row.provisional ? colourOf(row) : 'none'),
        strokeWidth: 1,
        ry2: radius,
      }),
      Plot.ruleY([0], { stroke: chartColors.text }),
      ...lines.band,
      ...normalLine(first - 0.6, last + 0.6),
      ...lines.line,
      // Os anos em destaque: o ano escrito por cima da barra, na vertical (o rótulo é a pista, a cor só ajuda).
      Plot.text(markedLabels, {
        x: 'labelX',
        y: 'pct',
        text: (row: PctYear) => String(row.year),
        rotate: -90,
        textAnchor: 'start',
        dy: -4,
        fontSize: markedSize,
        fontWeight: 700,
        fill: chartColors.text,
        ...halo,
      }),
      // Um valor levantado acima das vizinhas fica ligado à sua barra por uma linha fina.
      Plot.ruleX(lifted, {
        x: 'year',
        y1: (row: (typeof lifted)[number]) => row.pct + 3 * unitsPerPx,
        y2: (row: (typeof lifted)[number]) => row.labelPct + 2 * unitsPerPx,
        stroke: chartColors.text,
        strokeWidth: 1,
      }),
      Plot.text(values, {
        x: 'year',
        y: 'labelPct',
        text: (row: PctYear) => pct(row.pct),
        dy: -9,
        fontSize: valueSize,
        fontWeight: 700,
        fill: chartColors.text,
        ...halo,
      }),
      ...(normalDirect && !narrow
        ? [
            Plot.text([normalLabel], {
              x: run.end + 0.5,
              y: 100,
              text: (item: string) => item,
              textAnchor: 'end',
              dy: -8,
              fontSize: 12,
              fontWeight: 700,
              fill: chartColors.text,
              ...halo,
            }),
          ]
        : []),
      ...keyMarks(keyLines, frame, pxPerYear),
      // Os provisórios: um traço por cima dos anos, com o rótulo (além do padrão riscado).
      ...(provisional.length
        ? [
            Plot.ruleY([provisionalLevel], {
              x1: provisional[0]!.year - 0.4,
              x2: provisional.at(-1)!.year + 0.4,
              stroke: chartColors.text,
            }),
            Plot.text([options.provisionalLabel], {
              x: provisional.at(-1)!.year + 0.4,
              y: provisionalLevel,
              text: (item: string) => item,
              textAnchor: 'end',
              dy: -7,
              fontSize: 11,
              fill: chartColors.text,
            }),
          ]
        : []),
      Plot.tip(
        rows,
        Plot.pointerX({
          x: 'year',
          y: 'pct',
          ...tipSize(narrow),
          title: (row: PctYear) =>
            pctYearTitle(
              row,
              withRank ? { position: ranks.get(row.year)!, since: first } : undefined,
            ),
        }),
      ),
    ],
  }
}

/** O rótulo de uma década no eixo: «1931–39», «1940», …, «2020–25»; no telemóvel, «30», «40», …, «20». */
export const decadeTick = (row: PctDecade, narrow: boolean) => {
  if (narrow) {
    return String(row.decade).slice(2)
  }
  return row.partial ? `${row.from}–${String(row.to).slice(2)}` : String(row.decade)
}

/** A nota escrita dentro de uma barra de década incompleta: «incompleta» e, se for o caso, «provisório». */
export const decadeNote = (row: PctDecade, notes: { partial: string; provisional: string }) =>
  row.partial ? [notes.partial, ...(row.provisional ? [notes.provisional] : [])].join(' · ') : ''

/**
 * Onde assenta o valor escrito de uma década: por cima da barra; mas, se o topo da barra fica a menos de 6 pontos dos
 * 100%, por cima da linha tracejada, para não ficar em cima dela.
 */
export const decadeLabelY = (value: number) =>
  Math.abs(value - 100) < 6 ? Math.max(value, 100) : value

export type PctDecadeBarsOptions = {
  decades: readonly PctDecade[]
  yMax: number
  notes: { partial: string; provisional: string }
  idPrefix: string
}

/**
 * V2 «Décadas»: uma barra por década, em % de um ano normal, com o valor escrito por cima e a linha tracejada dos
 * 100% (a sua chave vai por cima do gráfico, em HTML, no adaptador). As décadas incompletas vão riscadas e com a nota escrita dentro da barra, na
 * vertical («incompleta», e «provisório» na última): não só pelo padrão.
 */
export function createPctDecadeBarsPlotOptions(
  { decades, yMax, notes, idPrefix }: PctDecadeBarsOptions,
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const ticks = decades.map((row) => decadeTick(row, narrow))
  const tickOf = (row: PctDecade) => decadeTick(row, narrow)
  const margin = margins(narrow)
  const plotWidth = width - margin.left - margin.right
  const step = plotWidth / decades.length
  const inset = Math.max(1, (step - MAX_BAR_PX) / 2)
  // A chave da normal vai fora do gráfico (em HTML, no adaptador): o eixo das décadas é de categorias.
  const frame = layout(width, yMax, 0, 0, decades.length)
  const hatch = `${idPrefix}-incompleta`
  return {
    width,
    height: frame.height,
    marginTop: frame.marginTop,
    marginRight: margin.right,
    marginBottom: 30,
    marginLeft: margin.left,
    x: { domain: ticks, label: null, tickSize: 0, padding: 0 },
    y: yAxis(yMax),
    marks: [
      patternDefsMark([{ id: hatch, kind: 'hatch', color: chartColors.primary }]),
      Plot.gridY({ ticks: yAxis(yMax).ticks, stroke: chartColors.grid, strokeOpacity: 1 }),
      Plot.barY(decades, {
        x: tickOf,
        y: 'pct',
        fill: (row: PctDecade) => (row.partial ? patternFill(hatch) : chartColors.primary),
        stroke: (row: PctDecade) => (row.partial ? chartColors.primary : 'none'),
        strokeWidth: 1,
        insetLeft: inset,
        insetRight: inset,
        ry2: 4,
      }),
      Plot.ruleY([0], { stroke: chartColors.text }),
      Plot.ruleY([100], { stroke: panel, strokeWidth: 5 }),
      Plot.ruleY([100], { stroke: chartColors.text, strokeWidth: 1.5, strokeDasharray: '6,4' }),
      Plot.text(decades, {
        x: tickOf,
        y: (row: PctDecade) => decadeLabelY(row.pct),
        text: (row: PctDecade) => pct(row.pct),
        dy: -9,
        fontSize: narrow ? 10 : 12,
        fontWeight: 700,
        fill: chartColors.text,
        ...halo,
      }),
      Plot.text(
        decades.filter((row) => row.partial),
        {
          x: tickOf,
          y: 0,
          text: (row: PctDecade) => decadeNote(row, notes),
          rotate: -90,
          textAnchor: 'start',
          dy: -6,
          fontSize: narrow ? 10 : 11,
          fontWeight: 700,
          fill: chartColors.text,
          ...halo,
        },
      ),
      Plot.tip(
        decades,
        Plot.pointerX({
          x: tickOf,
          y: 'pct',
          ...tipSize(narrow),
          title: (row: PctDecade) => pctDecadeTitle(row),
        }),
      ),
    ],
  }
}

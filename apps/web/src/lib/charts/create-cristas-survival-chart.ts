import * as Plot from '@observablehq/plot'

import {
  articleStatusLabels,
  articleStatuses,
  layoutUnits,
  type ArticleStatus,
} from '@/lib/rentlaw/rentlaw'

import { formatNumber } from '../format'
import { chartColors } from './theme'
import type { ChartSize } from './types'

export type SurvivalArticle = {
  host: string
  article: string
  heading: string
  status: ArticleStatus
  similarity: number
  firstChangedBy: string | null
  lastChangedBy: string | null
}

type Cell = SurvivalArticle & { index: number; row: number; label: string }

/** O que sobreviveu a teal, o que mudou a coral, o revogado a cinzento. A posição e a etiqueta de cada linha dizem o mesmo. */
const statusFill: Record<ArticleStatus, string> = {
  igual: chartColors.primary,
  alterado: chartColors.comparison,
  'muito alterado': chartColors.comparison,
  revogado: chartColors.muted,
}
const statusOpacity: Record<ArticleStatus, number> = {
  igual: 1,
  alterado: 0.55,
  'muito alterado': 1,
  revogado: 0.5,
}
/** Na linha dos que sobrevivem, tom claro para os que mudaram pouco (menos de 10% do texto). */
const opacityOf = (cell: { status: ArticleStatus; firstChangedBy: string | null }) =>
  cell.status === 'igual' && cell.firstChangedBy ? 0.5 : statusOpacity[cell.status]

const shortLabels: Record<ArticleStatus, string> = {
  igual: 'Igual ou quase',
  alterado: 'Alterado',
  'muito alterado': 'Muito alterado',
  revogado: 'Revogado',
}

const shortDiploma = (diploma: string | null) =>
  diploma ? diploma.replace(/, de \d{2}\/\d{2}$/, '') : '—'

/**
 * Um quadrado por artigo que a Lei Cristas escreveu, um bloco por estado atual do texto. Os blocos partem-se em
 * várias linhas quando não cabem na largura (telemóvel).
 */
export function createCristasSurvivalPlotOptions(
  articles: readonly SurvivalArticle[],
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const labels = narrow ? shortLabels : articleStatusLabels
  const marginLeft = narrow ? 112 : 262
  const marginRight = 40
  const groups = articleStatuses.map((status) =>
    // Primeiro os que nunca mudaram, depois os que mudaram pouco: os dois tons ficam agrupados.
    [...articles.filter((article) => article.status === status)].sort(
      (a, b) => Number(Boolean(a.firstChangedBy)) - Number(Boolean(b.firstChangedBy)),
    ),
  )
  const longest = Math.max(...groups.map((group) => group.length))
  const columns = Math.max(
    6,
    Math.min(longest, Math.floor((width - marginLeft - marginRight) / 17) - 1),
  )
  const cellSize = Math.min(24, (width - marginLeft - marginRight) / (columns + 1.5))
  const gap = 0.55 // espaço entre blocos, em quadrados

  const cells: Cell[] = []
  const blocks: Array<{
    status: ArticleStatus
    y: number
    count: number
    endX: number
    endY: number
  }> = []
  let y = 0
  groups.forEach((group, index) => {
    const { cells: laid, rows } = layoutUnits([group], columns)
    for (const cell of laid) {
      cells.push({
        ...cell,
        index: cell.column,
        row: y + cell.row,
        label: `${cell.host}, ${cell.article}`,
      } as Cell)
    }
    const last = laid.at(-1)
    blocks.push({
      status: articleStatuses[index]!,
      y,
      count: group.length,
      endX: last ? last.column + 1 : 0,
      endY: y + (last ? last.row : 0),
    })
    y += Math.max(rows, 1) + gap
  })
  const totalRows = y - gap

  return {
    width,
    height: Math.ceil(totalRows * cellSize) + 30,
    marginLeft,
    marginRight,
    marginTop: 10,
    marginBottom: 20,
    x: {
      axis: null,
      domain: [0, columns + 1.5],
      range: [marginLeft, marginLeft + cellSize * (columns + 1.5)],
    },
    y: { axis: null, domain: [0, totalRows], reverse: true },
    marks: [
      Plot.rect(cells, {
        x1: (cell: Cell) => cell.index + 0.1,
        x2: (cell: Cell) => cell.index + 0.9,
        y1: (cell: Cell) => cell.row + 0.1,
        y2: (cell: Cell) => cell.row + 0.9,
        fill: (cell: Cell) => statusFill[cell.status],
        fillOpacity: (cell: Cell) => opacityOf(cell),
        rx: 3,
      }),
      Plot.text(blocks, {
        x: 0,
        y: (block: (typeof blocks)[number]) => block.y + 0.5,
        text: (block: (typeof blocks)[number]) => labels[block.status],
        textAnchor: 'end',
        dx: -10,
        fill: chartColors.text,
      }),
      Plot.text(blocks, {
        x: (block: (typeof blocks)[number]) => block.endX + 0.15,
        y: (block: (typeof blocks)[number]) => block.endY + 0.5,
        text: (block: (typeof blocks)[number]) =>
          formatNumber(block.count, { maximumFractionDigits: 0 }),
        textAnchor: 'start',
        fill: chartColors.text,
        fontWeight: 700,
      }),
      Plot.tip(
        cells,
        Plot.pointer({
          x: (cell: Cell) => cell.index + 0.5,
          y: (cell: Cell) => cell.row + 0.5,
          title: (cell: Cell) =>
            [
              cell.label,
              cell.heading,
              `Hoje: ${articleStatusLabels[cell.status].toLowerCase()} (${formatNumber(Math.min(cell.similarity, 1) * 100, { maximumFractionDigits: 0 })}% do texto de 2012)`,
              ...(cell.firstChangedBy ? [] : ['Nenhuma lei posterior o alterou']),
              ...(cell.firstChangedBy
                ? [`Primeira alteração: ${shortDiploma(cell.firstChangedBy)}`]
                : []),
              ...(cell.lastChangedBy && cell.lastChangedBy !== cell.firstChangedBy
                ? [`Última: ${shortDiploma(cell.lastChangedBy)}`]
                : []),
            ].join('\n'),
        }),
      ),
    ],
  }
}

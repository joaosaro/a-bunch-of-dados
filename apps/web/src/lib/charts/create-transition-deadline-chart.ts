import * as Plot from '@observablehq/plot'

import { isoDate } from '@/lib/rentlaw/rentlaw'

import { chartColors } from './theme'
import type { ChartSize } from './types'

export type DeadlineStep = { date: string; diploma: string; label: string; deadline: string | null; kind: 'prazo' | 'suspenso' | 'nunca' }

type Row = DeadlineStep & { row: string; start: Date; end: Date; previous: Date | null }

const months = ['jan.', 'fev.', 'mar.', 'abr.', 'maio', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.']
const monthYear = (date: Date) => `${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`

/**
 * Cada lei numa linha: o ponto é a data da lei, a barra vai até ao fim do período de transição que essa lei fixou.
 * O círculo vazio marca o prazo que estava em vigor quando a lei chegou: quase sempre ainda não tinha passado.
 */
export function createTransitionDeadlinePlotOptions(steps: readonly DeadlineStep[], today: string, { width, compact }: ChartSize): Plot.PlotOptions {
  const narrow = width < 560
  const domainStart = isoDate('2012-06-01')
  const domainEnd = isoDate(`${Number(today.slice(0, 4)) + 1}-06-30`)
  const rows: Row[] = steps.map((step, index) => {
    const previousDeadline = steps.slice(0, index).reverse().find((item) => item.deadline)?.deadline ?? null
    return {
      ...step,
      row: step.diploma.replace('Lei n.º ', 'Lei '),
      start: isoDate(step.date),
      end: step.deadline ? isoDate(step.deadline) : step.kind === 'nunca' ? domainEnd : isoDate(step.date),
      previous: index > 0 && previousDeadline ? isoDate(previousDeadline) : null,
    }
  })
  const withDeadline = rows.filter((row) => row.kind === 'prazo')
  const withPrevious = rows.filter((row) => row.previous)

  return {
    width,
    height: rows.length * (narrow ? 52 : 48) + 60,
    marginLeft: narrow ? 72 : 96,
    marginRight: narrow ? 16 : 28,
    marginTop: 24,
    marginBottom: 36,
    x: { type: 'utc', domain: [domainStart, domainEnd], label: null, ticks: narrow ? 4 : 8 },
    y: { domain: rows.map((row) => row.row), label: null, tickSize: 0, padding: 0.4 },
    marks: [
      Plot.gridX({ stroke: chartColors.grid }),
      Plot.ruleX([isoDate(today)], { stroke: chartColors.text, strokeDasharray: '2,3' }),
      Plot.text([{ date: isoDate(today) }], { x: 'date', frameAnchor: 'top', text: () => 'Hoje', dy: -14, fill: chartColors.text, fontSize: 11 }),
      // Da lei ao prazo que ela fixou.
      Plot.link(withDeadline, { x1: 'start', x2: 'end', y1: 'row', y2: 'row', stroke: chartColors.primary, strokeWidth: 6, strokeLinecap: 'round' }),
      Plot.link(
        rows.filter((row) => row.kind === 'nunca'),
        { x1: 'start', x2: 'end', y1: 'row', y2: 'row', stroke: chartColors.primary, strokeWidth: 6, strokeOpacity: 0.35, markerEnd: 'arrow' },
      ),
      Plot.dot(
        rows.filter((row) => row.kind === 'suspenso'),
        { x: 'start', y: 'row', r: 9, stroke: chartColors.primary, strokeWidth: 2, strokeDasharray: '3,2', fill: 'none' },
      ),
      // O prazo que estava em vigor quando cada lei chegou.
      Plot.dot(withPrevious, { x: 'previous', y: 'row', r: 6, stroke: chartColors.comparison, strokeWidth: 2, fill: 'var(--panel, #fff)' }),
      Plot.dot(rows, { x: 'start', y: 'row', r: 5, fill: chartColors.text }),
      // Etiquetas numa coluna fixa à esquerda, por cima de cada linha: nunca saem do gráfico, mesmo a 360 px.
      Plot.text(rows, {
        x: () => domainStart,
        y: 'row',
        text: (row: Row) =>
          row.kind === 'prazo'
            ? `${row.label}: até ${monthYear(row.end)}`
            : row.kind === 'nunca'
              ? `${row.label}`
              : `${row.label}`,
        dy: -14,
        textAnchor: 'start',
        fill: chartColors.text,
        fontSize: narrow ? 11 : 12,
        lineWidth: narrow ? 26 : 60,
      }),
      ...(compact
        ? []
        : [
            Plot.tip(
              rows,
              Plot.pointer({
                x: 'start',
                y: 'row',
                title: (row: Row) =>
                  [
                    `${row.diploma} (${monthYear(row.start)})`,
                    row.label,
                    ...(row.previous ? [`Prazo que estava em vigor: ${monthYear(row.previous)}`] : []),
                  ].join('\n'),
              }),
            ),
          ]),
    ],
  }
}

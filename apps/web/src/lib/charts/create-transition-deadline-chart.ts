import * as Plot from '@observablehq/plot'

import { isoDate, transitionStateAt } from '@/lib/rentlaw/rentlaw'

import { chartColors } from './theme'
import type { ChartSize } from './types'

export type DeadlineStep = {
  date: string
  diploma: string
  label: string
  deadline: string | null
  kind: 'prazo' | 'suspenso' | 'nunca'
}

type Row = DeadlineStep & { row: string; start: Date; end: Date; previous: Date | null }

const months = [
  'jan.',
  'fev.',
  'mar.',
  'abr.',
  'maio',
  'jun.',
  'jul.',
  'ago.',
  'set.',
  'out.',
  'nov.',
  'dez.',
]
const monthYear = (date: Date) => `${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`

/** Onde acaba a barra de uma lei: no prazo que deu; sem prazo («nunca»), no fim do gráfico; suspensa, no próprio dia. */
function barEnd(step: DeadlineStep, domainEnd: Date) {
  if (step.deadline) {
    return isoDate(step.deadline)
  }
  return step.kind === 'nunca' ? domainEnd : isoDate(step.date)
}

/**
 * Cada lei numa linha: o ponto é a data da lei, a barra vai até ao fim do período de transição que essa lei fixou.
 * O círculo vazio marca o prazo que estava em vigor quando a lei chegou: quase sempre ainda não tinha passado.
 *
 * Com `asOf` (data ISO), o gráfico mostra o que se sabia nessa data: só as leis já publicadas, uma linha vertical na
 * data e um traço com os meses que faltavam para o prazo em vigor. As linhas das leis seguintes ficam vazias, para o
 * desenho não saltar quando a data muda.
 */
export function createTransitionDeadlinePlotOptions(
  steps: readonly DeadlineStep[],
  today: string,
  { width }: ChartSize,
  asOf?: string,
): Plot.PlotOptions {
  const narrow = width < 560
  const domainStart = isoDate('2012-06-01')
  const domainEnd = isoDate(`${Number(today.slice(0, 4)) + 1}-06-30`)
  const allRows: Row[] = steps.map((step, index) => {
    const previousDeadline =
      steps
        .slice(0, index)
        .reverse()
        .find((item) => item.deadline)?.deadline ?? null
    return {
      ...step,
      row: step.diploma.replace('Lei n.º ', 'Lei '),
      start: isoDate(step.date),
      end: barEnd(step, domainEnd),
      previous: index > 0 && previousDeadline ? isoDate(previousDeadline) : null,
    }
  })
  const rows = asOf ? allRows.filter((row) => row.date <= asOf) : allRows
  const withDeadline = rows.filter((row) => row.kind === 'prazo')
  const state = asOf ? transitionStateAt(steps, asOf) : null
  const current = state ? allRows[state.index]! : null
  const cursor = asOf ? isoDate(asOf) : null
  const countdown =
    current && cursor && current.kind === 'prazo' && state?.monthsLeft !== null
      ? [{ ...current, from: cursor }]
      : []

  return {
    width,
    height: allRows.length * (narrow ? 52 : 48) + 60,
    marginLeft: narrow ? 88 : 96,
    marginRight: narrow ? 26 : 28,
    marginTop: 24,
    marginBottom: 36,
    x: { type: 'utc', domain: [domainStart, domainEnd], label: null, ticks: narrow ? 4 : 8 },
    y: { domain: allRows.map((row) => row.row), label: null, tickSize: 0, padding: 0.4 },
    marks: [
      Plot.gridX({ stroke: chartColors.grid }),
      Plot.ruleX([isoDate(today)], { stroke: chartColors.muted, strokeDasharray: '2,3' }),
      Plot.text([{ date: isoDate(today) }], {
        x: 'date',
        frameAnchor: 'top',
        text: () => 'Hoje',
        dy: -14,
        fill: chartColors.muted,
        fontSize: 11,
      }),
      // Da lei ao prazo que ela fixou.
      Plot.link(withDeadline, {
        x1: 'start',
        x2: 'end',
        y1: 'row',
        y2: 'row',
        stroke: chartColors.primary,
        strokeWidth: 6,
        strokeLinecap: 'round',
        strokeOpacity: (row: Row) => (current && row !== current ? 0.35 : 1),
      }),
      Plot.link(
        rows.filter((row) => row.kind === 'nunca'),
        {
          x1: 'start',
          x2: 'end',
          y1: 'row',
          y2: 'row',
          stroke: chartColors.primary,
          strokeWidth: 6,
          // Sem prazo: a seta fica sempre mais clara do que uma barra, mas ganha força quando é a regra em vigor.
          strokeOpacity: (row: Row) => (row === current ? 0.75 : 0.35),
          markerEnd: 'arrow',
        },
      ),
      Plot.dot(
        rows.filter((row) => row.kind === 'suspenso'),
        {
          x: 'start',
          y: 'row',
          r: 9,
          stroke: chartColors.primary,
          strokeWidth: (row: Row) => (row === current ? 3 : 2),
          strokeDasharray: '3,2',
          fill: 'none',
        },
      ),
      Plot.dot(rows, { x: 'start', y: 'row', r: 5, fill: chartColors.text }),
      // A data escolhida no slider e o tempo que faltava para o prazo em vigor.
      ...(cursor
        ? [
            Plot.ruleX([cursor], { stroke: chartColors.text, strokeWidth: 2 }),
            Plot.link(countdown, {
              x1: 'from',
              x2: 'end',
              y1: 'row',
              y2: 'row',
              stroke: chartColors.comparison,
              strokeWidth: 2,
              strokeDasharray: '4,3',
              dy: 12,
            }),
            Plot.dot(countdown, {
              x: 'end',
              y: 'row',
              r: 8,
              stroke: chartColors.comparison,
              strokeWidth: 2.5,
              fill: 'none',
            }),
          ]
        : []),
      // Etiquetas numa coluna fixa à esquerda, por cima de cada linha: nunca saem do gráfico, mesmo a 360 px.
      Plot.text(rows, {
        x: () => domainStart,
        y: 'row',
        text: (row: Row) =>
          row.kind === 'prazo' ? `${row.label}: até ${monthYear(row.end)}` : row.label,
        dy: -14,
        textAnchor: 'start',
        fill: chartColors.text,
        // Contorno da cor do fundo: a etiqueta lê-se mesmo quando a linha da data passa por cima.
        stroke: 'var(--panel, #fff)',
        strokeWidth: 4,
        paintOrder: 'stroke',
        fontSize: narrow ? 11 : 12,
        lineWidth: narrow ? 26 : 60,
      }),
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
    ],
  }
}

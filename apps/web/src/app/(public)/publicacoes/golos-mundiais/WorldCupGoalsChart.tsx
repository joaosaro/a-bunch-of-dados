'use client'

import { useState } from 'react'

import { worldCupGoals } from './article-data'
import styles from '../../page.module.css'

const width = 920
const height = 420
const padding = { top: 34, right: 68, bottom: 58, left: 56 }
const plotWidth = width - padding.left - padding.right
const plotHeight = height - padding.top - padding.bottom
const maxGoals = 320
const maxAverage = 6

export type ChartMode = 'compare' | 'total' | 'perMatch'

const modes: Array<{ label: string; value: ChartMode }> = [
  { label: 'Comparar', value: 'compare' },
  { label: 'Golos totais', value: 'total' },
  { label: 'Golos por jogo', value: 'perMatch' }
]

const modeParams: Record<ChartMode, string> = {
  compare: 'comparar',
  total: 'total',
  perMatch: 'por-jogo'
}

function x(index: number) {
  return padding.left + (index / (worldCupGoals.length - 1)) * plotWidth
}

function y(value: number, max: number) {
  return padding.top + (1 - value / max) * plotHeight
}

function linePath(points: Array<{ x: number; y: number }>) {
  return points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ')
}

function updateModeParam(mode: ChartMode) {
  const url = new URL(window.location.href)
  url.searchParams.set('modo', modeParams[mode])
  window.history.pushState(null, '', url)
}

export function WorldCupGoalsChart({ compact = false, initialMode = 'compare' }: { compact?: boolean; initialMode?: ChartMode }) {
  const [mode, setMode] = useState<ChartMode>(initialMode)
  const showGoals = mode === 'compare' || mode === 'total'
  const showAverage = mode === 'compare' || mode === 'perMatch'
  const singleAverage = mode === 'perMatch'
  const leftAxisTicks = singleAverage ? [0, 1.5, 3, 4.5, 6] : [0, 80, 160, 240, 320]
  const maxLeftAxis = singleAverage ? maxAverage : maxGoals
  const goalPoints = worldCupGoals.map((item, index) => ({ x: x(index), y: y(item.goals, maxGoals) }))
  const averagePoints = worldCupGoals.map((item, index) => ({ x: x(index), y: y(item.goalsPerMatch, maxAverage) }))
  const xLabels = worldCupGoals.filter((_, index) => index % 4 === 0 || index === worldCupGoals.length - 1)

  return (
    <figure className={compact ? styles.compactChartFrame : styles.chartFrame}>
      {!compact && (
        <div className={styles.chartToolbar} aria-label="Forma de contabilização">
          {modes.map((item) => (
            <button
              aria-pressed={mode === item.value}
              className={mode === item.value ? styles.activeMode : undefined}
              key={item.value}
              onClick={() => {
                setMode(item.value)
                updateModeParam(item.value)
              }}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
      <svg
        className={styles.worldCupChart}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Gráfico de golos totais e golos por jogo por edição do Mundial entre 1930 e 2026"
      >
        {leftAxisTicks.map((value) => (
          <g key={value}>
            <line
              className={styles.chartGrid}
              x1={padding.left}
              x2={width - padding.right}
              y1={y(value, maxLeftAxis)}
              y2={y(value, maxLeftAxis)}
            />
            <text className={styles.axisLabel} x={padding.left - 12} y={y(value, maxLeftAxis) + 4} textAnchor="end">
              {singleAverage ? value.toFixed(value % 1 === 0 ? 0 : 1) : value}
            </text>
          </g>
        ))}

        <line className={styles.chartAxis} x1={padding.left} x2={width - padding.right} y1={height - padding.bottom} y2={height - padding.bottom} />
        <line className={styles.chartAxis} x1={padding.left} x2={padding.left} y1={padding.top} y2={height - padding.bottom} />
        {mode === 'compare' && (
          <line className={styles.chartAxis} x1={width - padding.right} x2={width - padding.right} y1={padding.top} y2={height - padding.bottom} />
        )}

        {xLabels.map((item) => {
          const index = worldCupGoals.findIndex((point) => point.edition === item.edition)

          return (
            <text className={styles.axisLabel} x={x(index)} y={height - 24} textAnchor="middle" key={item.edition}>
              {item.edition}
            </text>
          )
        })}

        {mode === 'compare' &&
          [0, 1.5, 3, 4.5, 6].map((value) => (
            <text className={styles.axisLabel} x={width - padding.right + 12} y={y(value, maxAverage) + 4} key={value}>
              {value.toFixed(value % 1 === 0 ? 0 : 1)}
            </text>
          ))}

        {showGoals && <path className={styles.goalsLine} d={linePath(goalPoints)} />}
        {showAverage && <path className={styles.averageLine} d={linePath(averagePoints)} />}

        {worldCupGoals.map((item, index) => (
          <g key={item.edition}>
            {showGoals && <circle className={styles.goalsDot} cx={x(index)} cy={y(item.goals, maxGoals)} r={compact ? 3.5 : 4.5} />}
            {showAverage && (
              <circle className={styles.averageDot} cx={x(index)} cy={y(item.goalsPerMatch, maxAverage)} r={compact ? 3.5 : 4.5} />
            )}
          </g>
        ))}

        <g className={styles.chartLegend}>
          {showGoals && (
            <>
              <line className={styles.goalsLine} x1="610" x2="654" y1="32" y2="32" />
              <text x="664" y="37">Golos totais</text>
            </>
          )}
          {showAverage && (
            <>
              <line className={styles.averageLine} x1="610" x2="654" y1={showGoals ? 58 : 32} y2={showGoals ? 58 : 32} />
              <text x="664" y={showGoals ? 63 : 37}>Golos por jogo</text>
            </>
          )}
        </g>

        <text className={styles.axisTitle} x={padding.left} y="22">
          {singleAverage ? 'Golos / jogo' : 'Golos totais'}
        </text>
        {mode === 'compare' && (
          <text className={styles.axisTitle} x={width - padding.right} y="22" textAnchor="end">
            Golos / jogo
          </text>
        )}
      </svg>
      {!compact && (
        <figcaption>
          Fonte: zerozero.pt. Alterna a forma de contabilização: total de golos, média por partida ou comparação das duas linhas.
        </figcaption>
      )}
    </figure>
  )
}

'use client'

import { useState } from 'react'

import { worldCupTopScorers } from './article-data'
import styles from '../../page.module.css'

const width = 920
const height = 430
const padding = { top: 42, right: 34, bottom: 70, left: 54 }
const plotWidth = width - padding.left - padding.right
const plotHeight = height - padding.top - padding.bottom
const editions = [...new Set(worldCupTopScorers.map((item) => item.edition))]
const topScorersByEdition = editions.map((edition) => {
  const scorer = worldCupTopScorers.find((item) => item.edition === edition)

  if (!scorer) {
    throw new Error(`Missing top scorer for ${edition}`)
  }

  return scorer
})

export type TopScorersMode = 'goals' | 'matches' | 'perMatch'

const modes: Array<{ label: string; value: TopScorersMode }> = [
  { label: 'Golos', value: 'goals' },
  { label: 'Jogos', value: 'matches' },
  { label: 'Golos por jogo', value: 'perMatch' }
]

const modeParams: Record<TopScorersMode, string> = {
  goals: 'golos',
  matches: 'jogos',
  perMatch: 'por-jogo'
}

const modeConfig: Record<
  TopScorersMode,
  {
    ariaLabel: string
    axisTitle: string
    legend: string
    max: number
    ticks: number[]
    value: (item: (typeof worldCupTopScorers)[number]) => number
  }
> = {
  goals: {
    ariaLabel: 'Golos do melhor marcador em cada edição do Mundial entre 1930 e 2026',
    axisTitle: 'Golos',
    legend: 'Golos do melhor marcador',
    max: 14,
    ticks: [0, 4, 8, 12],
    value: (item) => item.goals
  },
  matches: {
    ariaLabel: 'Jogos feitos pelo melhor marcador em cada edição do Mundial entre 1930 e 2026',
    axisTitle: 'Jogos',
    legend: 'Jogos do melhor marcador',
    max: 8,
    ticks: [0, 2, 4, 6, 8],
    value: (item) => item.matches
  },
  perMatch: {
    ariaLabel: 'Golos por jogo do melhor marcador em cada edição do Mundial entre 1930 e 2026',
    axisTitle: 'Golos / jogo',
    legend: 'Golos por jogo',
    max: 2.5,
    ticks: [0, 0.5, 1, 1.5, 2, 2.5],
    value: (item) => item.goalsPerMatch
  }
}

function x(edition: number) {
  return padding.left + (editions.indexOf(edition) / (editions.length - 1)) * plotWidth
}

function y(value: number, max: number) {
  return padding.top + (1 - value / max) * plotHeight
}

function linePath(points: Array<{ x: number; y: number }>) {
  return points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ')
}

function formatValue(value: number, mode: TopScorersMode) {
  if (mode === 'perMatch') {
    return value.toFixed(2).replace('.', ',')
  }

  return value.toString()
}

function formatTooltipMetric(value: number, mode: TopScorersMode) {
  if (mode === 'goals') {
    return `${formatValue(value, mode)} golos`
  }

  if (mode === 'matches') {
    return `${formatValue(value, mode)} jogos`
  }

  return `${formatValue(value, mode)} golos/jogo`
}

function tooltipX(pointX: number) {
  return Math.min(Math.max(pointX, 140), width - 140)
}

function tooltipY(pointY: number) {
  return Math.max(pointY - 78, 48)
}

function updateModeParam(mode: TopScorersMode) {
  const url = new URL(window.location.href)
  url.searchParams.set('modo', modeParams[mode])
  window.history.pushState(null, '', url)
}

export function TopScorersChart({ initialMode = 'goals' }: { initialMode?: TopScorersMode }) {
  const [mode, setMode] = useState<TopScorersMode>(initialMode)
  const [hoveredEdition, setHoveredEdition] = useState<number | null>(null)
  const config = modeConfig[mode]
  const points = topScorersByEdition.map((item) => ({
    item,
    value: config.value(item),
    x: x(item.edition),
    y: y(config.value(item), config.max)
  }))
  const hoveredPoint = points.find((point) => point.item.edition === hoveredEdition)

  return (
    <figure className={styles.chartFrame}>
      <div className={styles.chartToolbar} aria-label="Métrica dos melhores marcadores">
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
      <svg
        className={styles.worldCupChart}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={config.ariaLabel}
      >
        {config.ticks.map((value) => (
          <g key={value}>
            <line
              className={styles.chartGrid}
              x1={padding.left}
              x2={width - padding.right}
              y1={y(value, config.max)}
              y2={y(value, config.max)}
            />
            <text className={styles.axisLabel} x={padding.left - 12} y={y(value, config.max) + 4} textAnchor="end">
              {formatValue(value, mode)}
            </text>
          </g>
        ))}

        <line className={styles.chartAxis} x1={padding.left} x2={width - padding.right} y1={height - padding.bottom} y2={height - padding.bottom} />
        <line className={styles.chartAxis} x1={padding.left} x2={padding.left} y1={padding.top} y2={height - padding.bottom} />

        {editions
          .filter((_, index) => index % 4 === 0 || index === editions.length - 1)
          .map((edition) => (
            <text className={styles.axisLabel} x={x(edition)} y={height - 28} textAnchor="middle" key={edition}>
              {edition}
            </text>
          ))}

        <path className={styles.goalsLine} d={linePath(points.map((point) => ({ x: point.x, y: point.y })))} />

        {points.map((point) => (
          <g
            className={styles.chartPoint}
            key={`${point.item.edition}-${point.item.player}`}
            onBlur={() => setHoveredEdition(null)}
            onFocus={() => setHoveredEdition(point.item.edition)}
            onMouseEnter={() => setHoveredEdition(point.item.edition)}
            onMouseLeave={() => setHoveredEdition(null)}
            tabIndex={0}
          >
            <circle
              className={styles.goalsDot}
              cx={point.x}
              cy={point.y}
              r={hoveredEdition === point.item.edition ? 6 : 4.5}
            >
              <title>{`${point.item.player} - ${point.item.nation}: ${formatValue(point.value, mode)} ${config.axisTitle.toLowerCase()}`}</title>
            </circle>
            <text
              className={styles.pointValueLabel}
              x={point.x}
              y={point.y - 8}
              textAnchor="middle"
            >
              {formatValue(point.value, mode)}
            </text>
          </g>
        ))}

        <g className={styles.chartLegend}>
          <line className={styles.goalsLine} x1="610" x2="654" y1="32" y2="32" />
          <text x="664" y="37">{config.legend}</text>
        </g>

        <text className={styles.axisTitle} x={padding.left} y="24">
          {config.axisTitle}
        </text>
        <text className={styles.axisLabel} x={padding.left} y={height - 16}>
          Cada ponto representa uma edição; em anos com empate é usado o primeiro melhor marcador da lista.
        </text>

        {hoveredPoint && (
          <g
            className={styles.chartTooltip}
            pointerEvents="none"
            transform={`translate(${tooltipX(hoveredPoint.x)} ${tooltipY(hoveredPoint.y)})`}
          >
            <rect height="78" rx="7" width="220" x="-110" y="-36" />
            <text className={styles.chartTooltipTitle} textAnchor="middle" x="0" y="-5">
              {hoveredPoint.item.edition}
            </text>
            <text textAnchor="middle" x="0" y="17">
              {hoveredPoint.item.player}
            </text>
            <text className={styles.chartTooltipMetric} textAnchor="middle" x="0" y="36">
              {formatTooltipMetric(hoveredPoint.value, mode)}
            </text>
          </g>
        )}
      </svg>
      <figcaption>
        Fonte: zerozero.pt. Alterna a métrica dos melhores marcadores: golos, jogos disputados ou golos por jogo.
      </figcaption>
    </figure>
  )
}

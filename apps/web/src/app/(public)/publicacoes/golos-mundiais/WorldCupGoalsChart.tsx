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

type PointMetric = 'goals' | 'average'

const maxGoalsEdition = worldCupGoals.reduce((max, item) => (item.goals > max.goals ? item : max), worldCupGoals[0])
const maxAverageEdition = worldCupGoals.reduce(
  (max, item) => (item.goalsPerMatch > max.goalsPerMatch ? item : max),
  worldCupGoals[0]
)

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

function formatAverage(value: number) {
  return value.toFixed(2).replace('.', ',')
}

function tooltipX(pointX: number) {
  return Math.min(Math.max(pointX, 140), width - 140)
}

function tooltipY(pointY: number) {
  return Math.max(pointY - 78, 48)
}

function highlightLabel(point: { x: number; y: number }, metric: PointMetric) {
  if (metric === 'goals') {
    return {
      lineX: point.x - 28,
      lineY: point.y + 28,
      textAnchor: 'end' as const,
      textX: point.x - 32,
      textY: point.y + 34
    }
  }

  return {
    lineX: point.x + 30,
    lineY: point.y + 26,
    textAnchor: 'start' as const,
    textX: point.x + 34,
    textY: point.y + 32
  }
}

function updateModeParam(mode: ChartMode) {
  const url = new URL(window.location.href)
  url.searchParams.set('modo', modeParams[mode])
  window.history.pushState(null, '', url)
}

export function WorldCupGoalsChart({ compact = false, initialMode = 'compare' }: { compact?: boolean; initialMode?: ChartMode }) {
  const [mode, setMode] = useState<ChartMode>(initialMode)
  const [hoveredPoint, setHoveredPoint] = useState<{ edition: number; metric: PointMetric } | null>(null)
  const showGoals = mode === 'compare' || mode === 'total'
  const showAverage = mode === 'compare' || mode === 'perMatch'
  const singleAverage = mode === 'perMatch'
  const leftAxisTicks = singleAverage ? [0, 1.5, 3, 4.5, 6] : [0, 80, 160, 240, 320]
  const maxLeftAxis = singleAverage ? maxAverage : maxGoals
  const goalPoints = worldCupGoals.map((item, index) => ({
    item,
    metric: 'goals' as const,
    value: item.goals,
    x: x(index),
    y: y(item.goals, maxGoals)
  }))
  const averagePoints = worldCupGoals.map((item, index) => ({
    item,
    metric: 'average' as const,
    value: item.goalsPerMatch,
    x: x(index),
    y: y(item.goalsPerMatch, maxAverage)
  }))
  const activePoint = [...goalPoints, ...averagePoints].find(
    (point) => point.item.edition === hoveredPoint?.edition && point.metric === hoveredPoint.metric
  )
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

        {showGoals &&
          goalPoints
            .filter((point) => point.item.edition === maxGoalsEdition.edition)
            .map((point) => {
              const label = highlightLabel(point, point.metric)

              return (
                <g className={styles.chartHighlight} key={`${point.item.edition}-goals-highlight`} pointerEvents="none">
                  <circle className={styles.highlightRing} cx={point.x} cy={point.y} r={compact ? 8 : 10} />
                  {!compact && (
                    <>
                      <line className={styles.calloutLine} x1={point.x} x2={label.lineX} y1={point.y} y2={label.lineY} />
                      <text className={styles.calloutText} x={label.textX} y={label.textY} textAnchor={label.textAnchor}>
                        Máx. golos
                      </text>
                    </>
                  )}
                </g>
              )
            })}
        {showAverage &&
          averagePoints
            .filter((point) => point.item.edition === maxAverageEdition.edition)
            .map((point) => {
              const label = highlightLabel(point, point.metric)

              return (
                <g className={styles.chartHighlight} key={`${point.item.edition}-average-highlight`} pointerEvents="none">
                  <circle className={styles.highlightRing} cx={point.x} cy={point.y} r={compact ? 8 : 10} />
                  {!compact && (
                    <>
                      <line className={styles.calloutLine} x1={point.x} x2={label.lineX} y1={point.y} y2={label.lineY} />
                      <text className={styles.calloutText} x={label.textX} y={label.textY} textAnchor={label.textAnchor}>
                        Máx. média
                      </text>
                    </>
                  )}
                </g>
              )
            })}

        {showGoals &&
          goalPoints.map((point) => (
            <g
              className={styles.chartPoint}
              key={`${point.item.edition}-goals`}
              onBlur={() => setHoveredPoint(null)}
              onFocus={() => setHoveredPoint({ edition: point.item.edition, metric: point.metric })}
              onMouseEnter={() => setHoveredPoint({ edition: point.item.edition, metric: point.metric })}
              onMouseLeave={() => setHoveredPoint(null)}
              tabIndex={0}
            >
              <circle
                className={styles.goalsDot}
                cx={point.x}
                cy={point.y}
                r={
                  hoveredPoint?.edition === point.item.edition && hoveredPoint.metric === point.metric
                    ? 6
                    : point.item.edition === maxGoalsEdition.edition
                      ? compact
                        ? 5
                        : 6
                      : compact
                        ? 3.5
                        : 4.5
                }
              >
                <title>{`${point.item.edition}: ${point.value} golos${
                  point.item.edition === maxGoalsEdition.edition ? ' - máximo' : ''
                }`}</title>
              </circle>
            </g>
          ))}
        {showAverage &&
          averagePoints.map((point) => (
            <g
              className={styles.chartPoint}
              key={`${point.item.edition}-average`}
              onBlur={() => setHoveredPoint(null)}
              onFocus={() => setHoveredPoint({ edition: point.item.edition, metric: point.metric })}
              onMouseEnter={() => setHoveredPoint({ edition: point.item.edition, metric: point.metric })}
              onMouseLeave={() => setHoveredPoint(null)}
              tabIndex={0}
            >
              <circle
                className={styles.averageDot}
                cx={point.x}
                cy={point.y}
                r={
                  hoveredPoint?.edition === point.item.edition && hoveredPoint.metric === point.metric
                    ? 6
                    : point.item.edition === maxAverageEdition.edition
                      ? compact
                        ? 5
                        : 6
                      : compact
                        ? 3.5
                        : 4.5
                }
              >
                <title>{`${point.item.edition}: ${formatAverage(point.value)} golos por jogo${
                  point.item.edition === maxAverageEdition.edition ? ' - máximo' : ''
                }`}</title>
              </circle>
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

        {activePoint && (
          <g
            className={styles.chartTooltip}
            pointerEvents="none"
            transform={`translate(${tooltipX(activePoint.x)} ${tooltipY(activePoint.y)})`}
          >
            <rect height="78" rx="7" width="220" x="-110" y="-36" />
            <text className={styles.chartTooltipTitle} textAnchor="middle" x="0" y="-5">
              {activePoint.item.edition}
            </text>
            <text textAnchor="middle" x="0" y="17">
              {activePoint.metric === 'goals' ? 'Golos totais' : 'Golos por jogo'}
            </text>
            <text className={styles.chartTooltipMetric} textAnchor="middle" x="0" y="36">
              {activePoint.metric === 'goals' ? `${activePoint.value} golos` : `${formatAverage(activePoint.value)} golos/jogo`}
            </text>
          </g>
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

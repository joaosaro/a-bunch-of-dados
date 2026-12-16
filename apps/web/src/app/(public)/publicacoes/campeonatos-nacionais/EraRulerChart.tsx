'use client'

import { useEffect, useId, useMemo, useState, type CSSProperties } from 'react'
import { flushSync } from 'react-dom'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { clubColors, clubText } from '@/lib/charts/club-colors'
import {
  eraLabels,
  eraRulerScene,
  erasAt,
  narrowRuler,
  wideRuler,
  type EraRule,
} from '@/lib/charts/era-ruler'
import { chartColors } from '@/lib/charts/theme'

import styles from './Campeonatos.module.css'
import type { ChartText } from './chart-text'

type EraRulerChartProps = {
  text: ChartText
  /** Da regra mais larga para a mais apertada, com um título de diferença entre elas. */
  rules: readonly EraRule[]
  /** Os títulos da nossa regra: é a que se vê sem JavaScript e na impressão. */
  ours: number
  window: number
  seasons: number
  firstYear: number
}

/** G2: o leitor escolhe quantos títulos fazem uma era e a cobra pequena responde. */
export function EraRulerChart({
  text,
  rules,
  ours,
  window: span,
  seasons,
  firstYear,
}: EraRulerChartProps) {
  const [minTitles, setMinTitles] = useState(ours)
  const [mounted, setMounted] = useState(false)
  const [printing, setPrinting] = useState(false)
  const descriptionId = useId()
  const scenes = useMemo(
    () => [wideRuler, narrowRuler].map((layout) => eraRulerScene(layout, seasons, firstYear)),
    [seasons, firstYear],
  )

  useEffect(() => {
    setMounted(true)
    // O browser tira a fotografia da página logo a seguir ao evento.
    const before = () => flushSync(() => setPrinting(true))
    const after = () => setPrinting(false)
    window.addEventListener('beforeprint', before)
    window.addEventListener('afterprint', after)
    return () => {
      window.removeEventListener('beforeprint', before)
      window.removeEventListener('afterprint', after)
    }
  }, [])

  const shown = printing ? ours : minTitles
  const rule = rules.find((row) => row.minTitles === shown)!
  const rows = Math.max(...rules.map((row) => row.eras.length))

  return (
    <ChartContainer caption={text.caption} description={text.description} title={text.title}>
      <div className={styles.ruler}>
        <p className={styles.rule}>
          Uma era é ganhar pelo menos <strong>{shown}</strong> títulos em {span} épocas.
        </p>
        <div className={styles.rulerControl}>
          {mounted ? (
            <>
              <input
                aria-label={`Títulos em ${span} épocas que fazem uma era`}
                aria-valuetext={`${minTitles} títulos`}
                max={rules.at(-1)!.minTitles}
                min={rules[0]!.minTitles}
                onChange={(event) => setMinTitles(Number(event.currentTarget.value))}
                step={1}
                type="range"
                value={minTitles}
              />
              <div aria-hidden="true" className={styles.rulerTicks}>
                {rules.map((row) => (
                  <span data-current={row.minTitles === shown || undefined} key={row.minTitles}>
                    {row.minTitles}
                  </span>
                ))}
              </div>
              <div aria-hidden="true" className={styles.rulerEnds}>
                <span>← mais fácil ter uma era</span>
                <span>mais difícil →</span>
              </div>
            </>
          ) : null}
        </div>
        <div
          aria-describedby={descriptionId}
          aria-label={text.title}
          className={styles.rulerStage}
          role="img"
        >
          {scenes.map((scene) => (
            <svg
              aria-hidden="true"
              className={`${styles.rulerDrawing} ${styles[scene.layout.key]}`}
              focusable="false"
              key={scene.layout.key}
              viewBox={`0 0 ${scene.layout.width} ${scene.layout.height}`}
            >
              {scene.seasons.map(({ index, first, second }) => {
                const owners = erasAt(rule.eras, index)
                const colour = (club?: (typeof owners)[number]['club']) =>
                  (club ? { '--owner': clubColors[club] } : undefined) as CSSProperties | undefined
                return (
                  <g data-season={index} key={index}>
                    <path d={first} style={colour(owners[0]?.club)} />
                    <path d={second} style={colour(owners.at(-1)?.club)} />
                  </g>
                )
              })}
              <g fill={chartColors.muted} fontSize={scene.layout.decade} textAnchor="middle">
                {scene.decades.map(({ year, x, y }) => (
                  <text key={year} x={x} y={y}>
                    {year}
                  </text>
                ))}
              </g>
              <g fontSize={scene.layout.label} fontWeight={800} textAnchor="middle">
                {eraLabels(scene, rule.eras).map(({ club, from, x, y }) => (
                  <text fill={clubText[club]} key={`${club}-${from}`} x={x} y={y}>
                    {club}
                  </text>
                ))}
              </g>
            </svg>
          ))}
        </div>
        <div className={styles.rulerAnswer} style={{ '--rows': rows } as CSSProperties}>
          <p aria-live="polite" className={styles.rulerChange}>
            {rule.change}
          </p>
          <ul
            aria-label={`As eras com ${shown} títulos em ${span} épocas`}
            className={styles.rulerEras}
          >
            {rule.eras.map((era) => (
              <li key={`${era.club}-${era.from}`}>
                <i aria-hidden="true" style={{ background: clubColors[era.club] }} />
                {era.club}, {era.range} ({era.titles} em {era.seasons})
              </li>
            ))}
          </ul>
        </div>
        <p className={styles.srOnly} id={descriptionId}>
          {text.ariaDescription}
        </p>
      </div>
    </ChartContainer>
  )
}

'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'

import pageStyles from '@/app/(public)/page.module.css'
import { ModeToggle } from '@/components/article/ModeToggle'
import { ChartContainer } from '@/components/charts/ChartContainer'
import {
  createYearSpiralChart,
  decadesFit,
  type YearSpiralHandle,
  type YearSpiralSeries,
} from '@/lib/charts/create-year-spiral-chart'
import {
  depthWidth,
  keyStep,
  maxTilt,
  rotateCamera,
  sideView,
  spiralLayout,
  type Camera,
  type RadialScale,
} from '@/lib/charts/year-spiral'
import {
  decadeLabels,
  decadeRows,
  untilYearText,
  degrees,
  monthName,
  monthsOf,
  signedDecimal,
  temperatureKeys,
  type DecadeAnomaly,
  type MonthlyRow,
  type TemperatureKey,
} from '@/lib/temperatura/temperatura'

import {
  defaultSeries,
  shouldAutoplay,
  spiralHint,
  unavailableSeries,
  visibleSeries,
} from '@/lib/temperatura/series-lock'
import { yearColorStops } from '@/lib/charts/theme'
import { yearColor } from '@/lib/charts/year-color'
import { staticSpiral, type StaticSpiral } from '@/lib/charts/year-spiral-static'

import { useSeriesUnlock } from './SeriesUnlock'
import styles from './Temperatura.module.css'

type YearSpiralChartProps = {
  /** As anomalias de cada mês face ao período de referência: é o que a espiral desenha. */
  anomalies: readonly MonthlyRow[]
  /** As temperaturas de cada mês, na mesma ordem, para a dica. */
  absolute: readonly MonthlyRow[]
  decades: readonly DecadeAnomaly[]
  /** «1931–1960». */
  referencePeriod: string
  title: string
  /** Descrição para quem não vê o gráfico. */
  ariaDescription: string
  /** A legenda, que muda com a série e com o desbloqueio (antes do palpite, sem comparar séries). */
  captions: Record<'locked' | 'unlocked', Record<TemperatureKey, string>>
  /**
   * A dica: a parte fixa, a frase antes do palpite (séries bloqueadas), a frase depois do palpite e a frase sobre
   * «Repetir», só quando o botão aparece (sem `prefers-reduced-motion`).
   */
  hint: { base: string; locked: string; unlocked: string; replay: string }
  /** Ao lado das séries bloqueadas: porque ainda não estão disponíveis. */
  lockedNote: string
  /** Anunciado quando as séries ficam disponíveis. */
  unlockedText: string
  /** Rótulo visível da barra: «Até ao ano». */
  untilLabel: string
  lastLabel: string
  /** Anunciado quando a animação de entrada chega ao fim. */
  completeText: string
  decadesTitle: string
  scale: RadialScale
  rings: ReadonlyArray<{ value: number; label: string; emphasis?: boolean }>
  yearTicks: readonly number[]
  wallLabels: { reference: string; outward: string }
}

const monthLabels = [1, 4, 7, 10].map((month) => [month, monthName(month).slice(0, 3)] as const)
/** A cor de cada volta, pelo ano (âncoras da marca em `lib/charts/theme.ts`). */
const spiralYearColor = (year: number) => yearColor(yearColorStops, year)
const statusLabel = (provisional: boolean) => (provisional ? 'Provisório' : 'Definitivo')
const signedDegrees = (value: number) => `${signedDecimal(value)} °C`

type TiltLimit = 'side' | 'between' | 'top'
const tiltLimit = (camera: Camera): TiltLimit => {
  if (camera.tilt <= 1e-6) {
    return 'side'
  }
  return camera.tilt >= maxTilt - 1e-6 ? 'top' : 'between'
}

type Reveal = { year: number; playing: boolean }

/**
 * V7: a espiral de anos, em diferenças face a um período de referência. O desenho, a interação e a animação vivem em
 * `lib/charts`; aqui só se monta, redimensiona, limpa e decide quando a animação de entrada começa.
 */
export function YearSpiralChart({
  anomalies,
  absolute,
  decades,
  referencePeriod,
  title,
  ariaDescription,
  captions,
  hint,
  lockedNote,
  unlockedText,
  untilLabel,
  lastLabel,
  completeText,
  decadesTitle,
  scale,
  rings,
  yearTicks,
  wallLabels,
}: YearSpiralChartProps) {
  const { unlocked } = useSeriesUnlock()
  const [chosen, setKey] = useState<TemperatureKey>(defaultSeries)
  const key = visibleSeries(chosen, unlocked)
  // Sem JavaScript não há seletor nem botões: a espiral estática (em `noscript`) fica completa, em média.
  const [mounted, setMounted] = useState(false)
  const [announced, setAnnounced] = useState('')
  const [limit, setTiltLimit] = useState<TiltLimit>('side')
  // Sem `prefers-reduced-motion` (sabido só no browser), há animação e botão «Repetir».
  const [animated, setAnimated] = useState(false)
  const [decadesBeside, setDecadesBeside] = useState(true)
  // Modo 3D no ecrã tátil: o dedo roda e inclina, e a página não se desloca por cima da espiral.
  const [explore, setExplore] = useState(false)
  const exploreRef = useRef(false)
  // O ano da barra «Até ao ano»: segue a animação e manda nela quando o leitor a mexe.
  const [untilYear, setUntilYear] = useState(anomalies.at(-1)!.year)
  const sliderId = useId()
  const entryRef = useRef<IntersectionObserver | null>(null)
  const userMovedRef = useRef(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const handleRef = useRef<YearSpiralHandle | null>(null)
  const cameraRef = useRef<Camera>(sideView)
  const revealRef = useRef<Reveal | null>(null)
  const firstSeries = useRef(true)
  const descriptionId = useId()
  const instructionsId = useId()
  const lockedId = useId()
  const wasUnlocked = useRef(unlocked)

  // Ao desbloquear, a espiral continua na série em que está; só se anuncia que as outras já se podem ver.
  useEffect(() => {
    if (unlocked && !wasUnlocked.current) {
      setAnnounced(unlockedText)
    }
    wasUnlocked.current = unlocked
  }, [unlocked, unlockedText])

  const firstYear = anomalies[0]!.year
  const lastYear = anomalies.at(-1)!.year
  const lastMonth = anomalies.at(-1)!.month
  const seriesName = (item: TemperatureKey) =>
    temperatureKeys.find((entry) => entry.key === item)!.name
  const subtitle = `${seriesName(key)}: diferença face a ${referencePeriod}`

  const series = useMemo<YearSpiralSeries>(
    () => ({
      months: monthsOf(anomalies, key),
      valueLabel: temperatureKeys.find((item) => item.key === key)!.name,
      valueText: (index) =>
        `${degrees(absolute[index]![key])}, ${signedDegrees(anomalies[index]![key])} face a ${referencePeriod}`,
      decades: (untilYear) =>
        decadeRows(decades, key, { firstYear, lastYear, lastMonth }, untilYear),
    }),
    [anomalies, absolute, decades, key, referencePeriod, firstYear, lastYear, lastMonth],
  )
  const seriesRef = useRef(series)

  // Mudar de série muda só os valores (a câmara, a escala e o ano da barra ficam); a meio da animação, mostra a
  // espiral completa nessa série.
  useEffect(() => {
    seriesRef.current = series
    handleRef.current?.setSeries(series)
    if (firstSeries.current) {
      firstSeries.current = false
    } else if (revealRef.current?.playing) {
      handleRef.current?.showAll()
    }
  }, [series])

  useEffect(() => {
    const container = containerRef.current
    if (!container) {
      return
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setAnimated(!reduced)
    setMounted(true)
    // Nunca começa vazia: sem movimento reduzido, mostra já o primeiro ano e espera que o gráfico entre no ecrã.
    revealRef.current ??= reduced
      ? { year: lastYear, playing: false }
      : { year: firstYear, playing: false }
    setUntilYear(revealRef.current.year)
    let frame = 0
    let lastWidth = 0
    let wasPlaying = false

    const draw = () => {
      const width = Math.floor(container.getBoundingClientRect().width)
      if (width <= 0 || width === lastWidth) {
        return
      }
      lastWidth = width
      setDecadesBeside(decadesFit(spiralLayout(width)))
      handleRef.current?.destroy()
      handleRef.current = createYearSpiralChart(container, {
        ...seriesRef.current,
        width,
        camera: cameraRef.current,
        scale,
        rings,
        yearTicks,
        wallLabels,
        formatValue: signedDegrees,
        monthName,
        monthLabels,
        lastLabel,
        yearColor: spiralYearColor,
        statusLabel,
        decadesTitle,
        reveal: revealRef.current ?? undefined,
        onCameraChange: (camera) => {
          cameraRef.current = camera
          setTiltLimit(tiltLimit(camera))
        },
        onRevealChange: (reveal) => {
          revealRef.current = reveal
          setUntilYear(reveal.year)
          // Limpa o aviso ao começar cada animação, para «Repetir» o voltar a anunciar no fim.
          if (!wasPlaying && reveal.playing) {
            setAnnounced('')
          }
          if (wasPlaying && !reveal.playing && reveal.year === lastYear) {
            setAnnounced(completeText)
          }
          wasPlaying = reveal.playing
        },
      })
      handleRef.current.setFreeTouch(exploreRef.current)
    }

    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    })
    observer.observe(container)
    draw()

    // A animação de entrada corre uma vez, quando o gráfico entra no ecrã, e só se o leitor ainda não mexeu na barra.
    const autoplay = () =>
      shouldAutoplay({
        reduced,
        userMoved: userMovedRef.current,
        revealYear: revealRef.current?.year ?? lastYear,
        lastYear,
      })
    if (autoplay() && 'IntersectionObserver' in window) {
      const entry = new IntersectionObserver(
        (records) => {
          if (records.some((record) => record.isIntersecting)) {
            entry.disconnect()
            entryRef.current = null
            if (autoplay()) {
              handleRef.current?.play()
            }
          }
        },
        { threshold: 0.35 },
      )
      entryRef.current = entry
      entry.observe(container)
    } else if (!userMovedRef.current && revealRef.current.year < lastYear) {
      handleRef.current?.showAll()
    }

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      entryRef.current?.disconnect()
      entryRef.current = null
      handleRef.current?.destroy()
      handleRef.current = null
    }
  }, [
    scale,
    rings,
    yearTicks,
    wallLabels,
    lastLabel,
    completeText,
    decadesTitle,
    firstYear,
    lastYear,
  ])

  // Os botões inclinam entre a vista de lado e a de cima (o rato e as setas também chegam à vista de baixo).
  const tilt = (step: number) => {
    const camera = cameraRef.current
    const next = rotateCamera(camera, 0, step)
    const floor = Math.min(0, camera.tilt)
    handleRef.current?.setCamera({ ...next, tilt: Math.max(floor, next.tilt) })
  }
  const toggleExplore = () => {
    const next = !exploreRef.current
    exploreRef.current = next
    setExplore(next)
    handleRef.current?.setFreeTouch(next)
  }
  const changeSeries = (next: TemperatureKey) => {
    setKey(next)
    setAnnounced(`${seriesName(next)}: diferença face a ${referencePeriod}`)
  }

  const locked = unavailableSeries(unlocked)
  const staticView = useMemo(
    () => staticSpiral(monthsOf(anomalies, defaultSeries), { width: 640, scale, rings, yearTicks }),
    [anomalies, scale, rings, yearTicks],
  )
  const staticDecades = useMemo(
    () => decadeLabels(decades, defaultSeries, { firstYear, lastYear, lastMonth }),
    [decades, firstYear, lastYear, lastMonth],
  )

  return (
    <ChartContainer
      caption={captions[unlocked ? 'unlocked' : 'locked'][key]}
      controls={
        mounted ? (
          <div className={styles.spiralControls}>
            <div className={styles.seriesControl}>
              <ModeToggle
                disabledDescription={locked.length > 0 ? lockedId : undefined}
                disabledValues={locked}
                label="Escolher a série"
                onChange={changeSeries}
                options={temperatureKeys.map((item) => ({ label: item.label, value: item.key }))}
                value={key}
              />
              {locked.length > 0 ? (
                <p className={styles.lockedNote} id={lockedId}>
                  {lockedNote}
                </p>
              ) : null}
            </div>
            <div
              aria-label="Mudar a vista"
              className={`${pageStyles.chartToggle} ${styles.viewButtons}`}
              role="group"
            >
              {animated ? (
                <button onClick={() => handleRef.current?.play()} type="button">
                  Repetir
                </button>
              ) : null}
              <button disabled={limit === 'top'} onClick={() => tilt(keyStep.tilt)} type="button">
                Inclinar mais
              </button>
              <button disabled={limit === 'side'} onClick={() => tilt(-keyStep.tilt)} type="button">
                Inclinar menos
              </button>
              <button onClick={() => handleRef.current?.setCamera(sideView)} type="button">
                Repor vista
              </button>
              {/* Só em ecrãs táteis: com o rato, arrastar já roda e inclina. */}
              <button
                aria-pressed={explore}
                className={`${styles.exploreButton} ${explore ? pageStyles.activeMode : ''}`}
                onClick={toggleExplore}
                type="button"
              >
                {explore ? 'Concluir 3D' : 'Explorar em 3D'}
              </button>
            </div>
          </div>
        ) : undefined
      }
      description={subtitle}
      title={title}
    >
      <YearColorLegend firstYear={firstYear} lastYear={lastYear} years={yearTicks} />
      <div
        aria-describedby={`${descriptionId} ${instructionsId}`}
        aria-label={title}
        className={`${styles.spiral} ${explore ? styles.spiralFree : ''}`}
        ref={containerRef}
        role="group"
        tabIndex={mounted ? 0 : undefined}
      />
      <noscript>
        <StaticSpiralView
          decades={staticDecades}
          decadesTitle={decadesTitle}
          lastLabel={lastLabel}
          spiral={staticView}
          wallLabels={wallLabels}
          title={title}
        />
      </noscript>
      {mounted ? (
        <div className={styles.untilYear}>
          <label htmlFor={sliderId}>{untilLabel}</label>
          <input
            aria-valuetext={untilYearText(untilYear, { lastYear, lastMonth })}
            id={sliderId}
            max={lastYear}
            min={firstYear}
            onChange={(event) => {
              // O ano escolhido pelo leitor manda: a animação de entrada já não começa por cima dele.
              userMovedRef.current = true
              entryRef.current?.disconnect()
              entryRef.current = null
              handleRef.current?.setRevealYear(Number(event.currentTarget.value))
            }}
            step={1}
            type="range"
            value={untilYear}
          />
          {/* O valor escrito não é região viva: o leitor de ecrã ouve-o pelo `aria-valuetext` da barra. */}
          <span aria-hidden="true" className={styles.untilValue}>
            {untilYearText(untilYear, { lastYear, lastMonth })}
          </span>
        </div>
      ) : null}
      {decadesBeside ? null : (
        <div className={styles.decades}>
          <p className={styles.decadesTitle}>{decadesTitle}</p>
          <ul>
            {(series.decades?.(untilYear) ?? []).map((item) => (
              <li key={item.from}>{item.label}</li>
            ))}
          </ul>
        </div>
      )}
      <p className={styles.srOnly} id={descriptionId}>
        {ariaDescription}
      </p>
      <p aria-live="polite" className={styles.srOnly}>
        {announced}
      </p>
      {mounted ? (
        <p className={styles.spiralHint} id={instructionsId}>
          {spiralHint(hint, { unlocked, animated })}
        </p>
      ) : null}
    </ChartContainer>
  )
}

/**
 * A legenda da cor: uma barra com o gradiente dos anos e os anos marcados escritos por baixo. A cor repete o que a
 * altura já diz; para leitores de ecrã, a legenda não acrescenta nada e fica escondida.
 */
function YearColorLegend({
  firstYear,
  lastYear,
  years,
}: {
  firstYear: number
  lastYear: number
  years: readonly number[]
}) {
  const span = lastYear - firstYear
  const position = (year: number) => ((year - firstYear) / span) * 100
  const stops = Array.from({ length: 21 }, (_, index) => {
    const year = firstYear + (span * index) / 20
    return `${spiralYearColor(year)} ${(index * 5).toFixed(0)}%`
  })
  return (
    <div aria-hidden="true" className={styles.colorLegend}>
      <div
        className={styles.colorBar}
        style={{ background: `linear-gradient(to right, ${stops.join(', ')})` }}
      />
      <div className={styles.colorTicks}>
        {years.map((year) => (
          <span key={year} style={{ left: `${position(year)}%` }}>
            {year}
          </span>
        ))}
      </div>
    </div>
  )
}

/** A espiral sem JavaScript: vista de lado, completa, na série de abertura (média), com as médias por década. */
function StaticSpiralView({
  spiral,
  title,
  lastLabel,
  decades,
  decadesTitle,
  wallLabels,
}: {
  wallLabels: { reference: string; outward: string }
  spiral: StaticSpiral
  title: string
  lastLabel: string
  decades: ReadonlyArray<{ from: number; label: string }>
  decadesTitle: string
}) {
  return (
    <>
      <svg
        aria-label={title}
        className={styles.staticSpiral}
        role="img"
        viewBox={`0 0 ${spiral.width} ${spiral.height}`}
      >
        <g fill="none" stroke="var(--chart-muted)">
          {spiral.rings.map((ring) => (
            <line
              key={ring.x1}
              strokeOpacity={ring.emphasis ? 0.9 : 0.5}
              x1={ring.x1}
              x2={ring.x2}
              y1={ring.y}
              y2={ring.y}
            />
          ))}
          {spiral.walls.map((wall) => (
            <line
              key={wall.x}
              stroke="var(--chart-text)"
              strokeDasharray="4,3"
              strokeOpacity={0.55}
              x1={wall.x}
              x2={wall.x}
              y1={wall.y1}
              y2={wall.y2}
            />
          ))}
          <line
            strokeDasharray="3,3"
            strokeOpacity={0.6}
            x1={spiral.axis.x}
            x2={spiral.axis.x}
            y1={spiral.axis.y1}
            y2={spiral.axis.y2}
          />
          <line
            strokeOpacity={0.6}
            x1={spiral.ruler.x}
            x2={spiral.ruler.x}
            y1={spiral.ruler.y1}
            y2={spiral.ruler.y2}
          />
        </g>
        <g fill="none">
          {spiral.turns.map((turn) => (
            <path
              d={turn.d}
              key={`${turn.year}-${turn.band}`}
              stroke={spiralYearColor(turn.year)}
              strokeWidth={depthWidth[turn.band]}
            />
          ))}
          <path
            d={spiral.last}
            stroke={spiralYearColor(spiral.lastYear)}
            strokeDasharray="5,3"
            strokeWidth={2.5}
          />
        </g>
        <g fill="var(--chart-muted)" fontSize={12}>
          {spiral.yearTicks.map((tick) => (
            <text key={tick.label} textAnchor="end" x={spiral.ruler.x - 6} y={tick.y + 4}>
              {tick.label}
            </text>
          ))}
          {spiral.walls.map((wall, index) => (
            <g key={wall.x}>
              <text
                fill="var(--chart-text)"
                fontWeight={700}
                textAnchor="middle"
                x={wall.x}
                y={spiral.floorY + 15}
              >
                {wallLabels.reference}
              </text>
              <text
                textAnchor={index === 0 ? 'end' : 'start'}
                x={wall.x + (index === 0 ? -4 : 4)}
                y={spiral.floorY + 29}
              >
                {index === 0 ? `← ${wallLabels.outward}` : `${wallLabels.outward} →`}
              </text>
            </g>
          ))}
          <text
            fill="var(--chart-text)"
            fontWeight={700}
            textAnchor="middle"
            x={spiral.lastLabel.x}
            y={spiral.lastLabel.y}
          >
            {lastLabel}
          </text>
        </g>
      </svg>
      <div className={styles.decades}>
        <p className={styles.decadesTitle}>{decadesTitle}</p>
        <ul>
          {decades.map((item) => (
            <li key={item.from}>{item.label}</li>
          ))}
        </ul>
      </div>
    </>
  )
}

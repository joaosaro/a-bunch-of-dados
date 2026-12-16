'use client'

import { useEffect, useId, useMemo, useRef, useState, type PointerEvent } from 'react'

import pageStyles from '@/app/(public)/page.module.css'
import { ChartContainer } from '@/components/charts/ChartContainer'
import {
  clubLetters,
  marginText,
  titlesUntil,
  type Champion,
  type Club,
  type Span,
} from '@/lib/campeonatos/campeonatos'
import {
  createSnakeMotion,
  highlightSeasons,
  type SnakeMotion,
} from '@/lib/charts/champions-snake-motion'
import {
  narrowSnake,
  snakeData,
  snakeScene,
  wideSnake,
  type SnakeArrival,
  type SnakePeriod,
} from '@/lib/charts/champions-snake'
import { clubColors, clubInk } from '@/lib/charts/club-colors'
import { formatList } from '@/lib/format'

import { ArrivalNotes, type ArrivalNote } from './ArrivalNotes'
import styles from './Campeonatos.module.css'
import { ChampionsSnakeDrawing } from './ChampionsSnakeDrawing'
import type { ChartText } from './chart-text'

type ChampionsSnakeChartProps = {
  text: ChartText
  seasons: readonly Champion[]
  periods: readonly SnakePeriod[]
  streaks: ReadonlyArray<Span & { club: Club; name: string }>
  /** `from` e `to`: as épocas que contam para cada pessoa, destacadas com a explicação aberta. */
  arrivals: ReadonlyArray<SnakeArrival & Span & { club: Club }>
  notes: readonly ArrivalNote[]
}

const clubs: readonly Club[] = ['Benfica', 'FC Porto', 'Sporting', 'Belenenses', 'Boavista']

/** «Benfica, 7 títulos», ou os clubes empatados. */
const aroundText = ({ around }: Champion) =>
  `${formatList(around.clubs)}, ${around.titles} títulos${around.clubs.length > 1 ? ' cada' : ''}`

/**
 * G1: a cobra dos campeões. O desenho sai completo do servidor; no browser, cresce uma vez quando chega ao ecrã. A barra
 * e «Repetir» ficam com o leitor, e nada o prende: se passar à frente, a cobra completa-se.
 */
export function ChampionsSnakeChart({
  text,
  seasons,
  periods,
  streaks,
  arrivals,
  notes,
}: ChampionsSnakeChartProps) {
  const total = seasons.length
  const champions = useMemo(() => seasons.map((season) => season.champion), [seasons])
  const [wide, narrow] = useMemo(() => {
    const data = snakeData({ seasons, periods, streaks, arrivals })
    return [snakeScene(wideSnake, data), snakeScene(narrowSnake, data)] as const
  }, [seasons, streaks, periods, arrivals])
  const stageRef = useRef<HTMLDivElement>(null)
  const wideRef = useRef<SVGSVGElement>(null)
  const narrowRef = useRef<SVGSVGElement>(null)
  const motionRef = useRef<SnakeMotion | null>(null)
  /** A cobra só cresce sozinha uma vez, e nunca depois de o leitor mexer nela. */
  const startedRef = useRef(false)
  const [count, setCount] = useState(total)
  const [playing, setPlaying] = useState(false)
  const [mounted, setMounted] = useState(false)
  // Sem `prefers-reduced-motion` (sabido só no browser), há animação e botão.
  const [animated, setAnimated] = useState(false)
  const [tip, setTip] = useState<{ index: number; x: number; y: number } | null>(null)
  const [openId, setOpenId] = useState<string | null>(null)
  const descriptionId = useId()
  const sliderId = useId()

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || !wideRef.current || !narrowRef.current) {
      return
    }
    const motion = createSnakeMotion({
      drawings: [
        { svg: wideRef.current, scene: wide },
        { svg: narrowRef.current, scene: narrow },
      ],
      total: champions.length,
      onChange: (state) => {
        // Só de época em época: a animação não volta a desenhar o React a cada imagem.
        setCount(Math.max(1, Math.ceil(state.count)))
        setPlaying(state.playing)
      },
    })
    motionRef.current = motion
    setMounted(true)
    const complete = () => {
      startedRef.current = true
      motion.setCount(total)
    }
    window.addEventListener('beforeprint', complete)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setAnimated(!reduced)
    let observer: IntersectionObserver | null = null
    // Quem chega já abaixo da cobra (uma ligação a meio do artigo) encontra-a completa.
    if (!reduced && !startedRef.current && stage.getBoundingClientRect().bottom > 0) {
      motion.setCount(0)
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry) {
            return
          }
          if (entry.isIntersecting) {
            if (!startedRef.current) {
              startedRef.current = true
              motion.play()
            }
          } else if (entry.boundingClientRect.bottom < 0) {
            complete()
          }
        },
        // Começa quando a cauda já passou bem a borda de baixo do ecrã.
        { rootMargin: '0px 0px -30% 0px' },
      )
      observer.observe(stage)
    }
    return () => {
      window.removeEventListener('beforeprint', complete)
      observer?.disconnect()
      motion.destroy()
      motionRef.current = null
    }
  }, [wide, narrow, champions, total])

  useEffect(() => {
    const counted = arrivals.find((arrival) => arrival.id === openId) ?? null
    for (const svg of [wideRef.current, narrowRef.current]) {
      if (svg) {
        highlightSeasons(svg, champions, counted)
      }
    }
  }, [openId, arrivals, champions])

  const showTip = (event: PointerEvent<HTMLDivElement>) => {
    const { season } = (event.target as SVGElement).dataset
    const stage = stageRef.current
    if (season === undefined || !stage) {
      setTip(null)
      return
    }
    const box = stage.getBoundingClientRect()
    setTip({ index: Number(season), x: event.clientX - box.left, y: event.clientY - box.top })
  }

  const current = seasons[count - 1]!
  const titles = titlesUntil(seasons, count)
  const pointed = tip ? seasons[tip.index]! : null

  return (
    <div className={styles.snakeFigure}>
      <ChartContainer caption={text.caption} description={text.description} title={text.title}>
        {/* O lugar do bloco fica guardado antes de haver JavaScript, para a página não saltar. */}
        <div className={styles.bar}>
          {mounted ? (
            <>
              {animated ? (
                <div className={pageStyles.chartToggle}>
                  <button
                    onClick={() => {
                      startedRef.current = true
                      setOpenId(null)
                      if (playing) {
                        motionRef.current?.stop()
                      } else {
                        motionRef.current?.play()
                      }
                    }}
                    type="button"
                  >
                    {playing ? 'Parar' : 'Repetir'}
                  </button>
                </div>
              ) : null}
              <label className={styles.srOnly} htmlFor={sliderId}>
                Até à época
              </label>
              <input
                aria-valuetext={`${current.season}, campeão: ${current.champion}. Nas 10 épocas à volta: ${aroundText(current)}`}
                id={sliderId}
                max={total}
                min={1}
                onChange={(event) => {
                  startedRef.current = true
                  setOpenId(null)
                  motionRef.current?.setCount(Number(event.currentTarget.value))
                }}
                step={1}
                type="range"
                value={count}
              />
              {/* O leitor de ecrã ouve a época pelo `aria-valuetext` da barra. */}
              <span aria-hidden="true" className={styles.season}>
                {current.season}
              </span>
              <ul aria-label={`Campeonatos até ${current.season}`} className={styles.score}>
                {clubs.map((club) => (
                  <li key={club}>
                    <span
                      aria-hidden="true"
                      className={styles.clubLetter}
                      style={{ background: clubColors[club], color: clubInk[club] }}
                    >
                      {clubLetters[club]}
                    </span>
                    <span className={styles.clubName}>{club}</span> <strong>{titles[club]}</strong>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
        <p className={styles.hint}>Toca num nome para ver o que contamos.</p>
        <div className={styles.stage} ref={stageRef}>
          <div
            aria-describedby={descriptionId}
            aria-label={text.title}
            onPointerDown={showTip}
            onPointerLeave={() => setTip(null)}
            onPointerMove={showTip}
            role="img"
          >
            <ChampionsSnakeDrawing
              champions={champions}
              className={styles.wide!}
              ref={wideRef}
              scene={wide}
            />
            <ChampionsSnakeDrawing
              champions={champions}
              className={styles.narrow!}
              ref={narrowRef}
              scene={narrow}
            />
          </div>
          {/* Fora da imagem, para os leitores de ecrã e o teclado chegarem aos botões. Sem JavaScript, não há botões. */}
          {mounted
            ? [wide, narrow].map((scene) => (
                <ArrivalNotes
                  className={styles[scene.layout.key]!}
                  count={count}
                  key={scene.layout.key}
                  notes={notes}
                  onOpen={(id) => {
                    setTip(null)
                    setOpenId(id)
                  }}
                  openId={openId}
                  scene={scene}
                />
              ))
            : null}
          {tip && pointed && !openId ? (
            <div
              aria-hidden="true"
              className={styles.tip}
              style={{ left: `clamp(120px, ${tip.x}px, calc(100% - 120px))`, top: tip.y }}
            >
              <strong>
                {pointed.season}: {pointed.champion}
              </strong>
              <br />
              Campeão {marginText(pointed)}
              <br />
              De {pointed.around.from} a {pointed.around.to}: {aroundText(pointed)}
            </div>
          ) : null}
        </div>
        <p className={styles.srOnly} id={descriptionId}>
          {text.ariaDescription}
        </p>
      </ChartContainer>
    </div>
  )
}

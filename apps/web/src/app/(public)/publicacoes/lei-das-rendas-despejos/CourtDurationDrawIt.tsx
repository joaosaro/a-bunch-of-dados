'use client'

import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import {
  createCourtDurationDrawIt,
  type CourtDrawItHandle,
  type DrawAnnotation,
} from '@/lib/charts/create-court-duration-draw-it-chart'
import { revealButtonLabel, type DrawPoint } from '@/lib/charts/create-you-draw-it-chart'
import { formatDecimal } from '@/lib/format'

import local from './Despejos.module.css'

type CourtDurationDrawItProps = {
  data: readonly DrawPoint[]
  knownUntil: number
  otherSource: { year: number; label: string }
  annotations: readonly DrawAnnotation[]
  yMax: number
  title: string
  description: string
  caption: string
  /** Caixa do contraditório: o botão que a abre, o título e o conteúdo (preparado na página). */
  alternative: { buttonLabel: string; title: string; content: ReactNode }
}

/**
 * V3: o leitor desenha a duração média das ações de despejo depois do último ano conhecido e depois vê a linha real. Um
 * botão abre, ao lado (ou por baixo, no telemóvel), a caixa com a outra medida oficial.
 */
export function CourtDurationDrawIt({
  data,
  knownUntil,
  otherSource,
  annotations,
  yMax,
  title,
  description,
  caption,
  alternative,
}: CourtDurationDrawItProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const handleRef = useRef<CourtDrawItHandle | null>(null)
  const guessesRef = useRef<ReadonlyMap<number, number>>(new Map())
  const revealedRef = useRef(false)
  const [complete, setComplete] = useState(false)
  const [drawn, setDrawn] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [keyboardStatus, setKeyboardStatus] = useState('')
  const [alternativeOpen, setAlternativeOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const asideId = useId()
  const asideTitleId = useId()
  const last = data.at(-1)!

  const reveal = () => {
    revealedRef.current = true
    setRevealed(true)
    handleRef.current?.reveal()
  }
  const revealRef = useRef(reveal)
  revealRef.current = reveal

  useEffect(() => {
    const container = containerRef.current
    if (!container) {
      return
    }
    let frame = 0
    let lastWidth = 0

    const draw = () => {
      const width = Math.floor(container.getBoundingClientRect().width)
      if (width <= 0 || width === lastWidth) {
        return
      }
      lastWidth = width
      handleRef.current?.destroy()
      handleRef.current = createCourtDurationDrawIt(container, {
        data,
        knownUntil,
        otherSource,
        annotations,
        width,
        height: width < 560 ? 320 : 380,
        yMax,
        yLabel: 'meses, em média',
        guesses: guessesRef.current,
        revealed: revealedRef.current,
        onGuess: (guesses, isComplete) => {
          guessesRef.current = guesses
          setDrawn(guesses.size > 0)
          setComplete(isComplete)
        },
        onKeyboard: setKeyboardStatus,
        onRequestReveal: () => revealRef.current(),
      })
      const svg = container.querySelector('svg')
      svg?.setAttribute('role', 'img')
      svg?.setAttribute(
        'aria-label',
        `${title}. Gráfico interativo: desenha com o rato, o dedo ou as setas do teclado.`,
      )
    }

    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    })
    observer.observe(container)
    draw()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      handleRef.current?.destroy()
      handleRef.current = null
    }
  }, [annotations, data, knownUntil, otherSource, title, yMax])

  const lastGuess = guessesRef.current.get(last.year)

  const closeAlternative = () => {
    setAlternativeOpen(false)
    toggleRef.current?.focus()
  }

  return (
    <ChartContainer caption={caption} description={description} title={title}>
      <div className={local.drawLayout} data-open={alternativeOpen ? 'true' : undefined}>
        <div className={local.drawMain}>
          <div className={local.drawArea} ref={containerRef} />
          <div className={local.drawActions}>
            <button
              className={local.revealButton}
              disabled={revealed}
              onClick={reveal}
              type="button"
            >
              {revealButtonLabel(revealed, complete || !drawn, {
                revealed: 'Linha real à vista',
                reveal: 'Mostrar a linha real',
              })}
            </button>
            <button
              aria-controls={asideId}
              aria-expanded={alternativeOpen}
              className={local.alternativeButton}
              onClick={() => setAlternativeOpen((open) => !open)}
              ref={toggleRef}
              type="button"
            >
              <span aria-hidden="true" className={local.alternativeIcon}>
                {alternativeOpen ? '−' : '+'}
              </span>
              {alternative.buttonLabel}
            </button>
            {!revealed ? (
              <p className={local.drawHelp}>
                Com o teclado: clica no gráfico ou usa Tab, e depois as setas (←→ ano, ↑↓ valor) e
                Enter.
              </p>
            ) : null}
          </div>
          <p aria-live="polite" className={local.drawResult}>
            {revealed
              ? `${lastGuess === undefined ? `Não desenhaste ${last.year}.` : `O teu palpite para ${last.year}: ${formatDecimal(lastGuess, 0)} meses.`} Real: ${formatDecimal(last.value, 0)}.`
              : keyboardStatus}
          </p>
        </div>
        {/* tabIndex: em ecrã largo a caixa desliza por dentro, e assim também se percorre com as setas do teclado. */}
        <aside
          aria-labelledby={asideTitleId}
          className={local.alternative}
          hidden={!alternativeOpen}
          id={asideId}
          tabIndex={0}
        >
          <h3 className={local.alternativeTitle} id={asideTitleId}>
            {alternative.title}
          </h3>
          {alternative.content}
          <button className={local.alternativeClose} onClick={closeAlternative} type="button">
            Fechar a caixa
          </button>
        </aside>
      </div>
    </ChartContainer>
  )
}

'use client'

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { createTransitionDeadlinePlotOptions } from '@/lib/charts/create-transition-deadline-chart'
import { formatCountWord, formatDate, formatOrdinalWord } from '@/lib/format'
import {
  describeTransitionAt,
  isoDate,
  monthEndAfter,
  monthsBetween,
  transitionStateAt,
} from '@/lib/rentlaw/rentlaw'

import { deadlineSteps, today } from './article-data'
import local from './LeiRendas.module.css'
import { transitionDeadlines } from './rent-law-data'
import styles from '../../page.module.css'

// O slider vai, mês a mês, da carta da D. Amélia (o primeiro passo) até ao mês de hoje.
const start = transitionDeadlines[0]!.date
const lastMonth = monthsBetween(start, today)
// A posição de cada lei no slider: o mês em que foi publicada.
const lawStops = transitionDeadlines.map((step) => monthsBetween(start, step.date))
const monthLabel = (month: number) =>
  formatDate(isoDate(monthEndAfter(start, month)), { month: 'long', year: 'numeric' })
const monthName = (month: number) =>
  formatDate(isoDate(monthEndAfter(start, month)), { month: 'long' })
/** «Lei n.º 12/2022» numa só linha: espaços inquebráveis à volta de «n.º» (só na apresentação). */
const keepLawName = (text: string) => text.replace(/ n\.º /g, '\u00a0n.º\u00a0')
// Posição de cada marca no trilho, compensando a largura do botão do slider (16 px).
const tickLeft = (stop: number) => `calc(8px + (100% - 16px) * ${stop / lastMonth})`
// Cronologia automática: um mês a cada 60 ms; em cada lei, uma pausa para dar tempo de ler a frase.
const monthDelay = 60
const lawDelay = 2200
const firstDelay = 1200

/** Quanto tempo a animação fica em cada mês: mais no início e em cada lei, para dar tempo de ler. */
function stepDelay(month: number) {
  if (month === 0) {
    return firstDelay
  }
  return lawStops.includes(month) ? lawDelay : monthDelay
}

/** O que o botão mostra: pausa a tocar, recomeçar no fim, ou começar. */
function playButtonState(playing: boolean, atEnd: boolean) {
  if (playing) {
    return { icon: '❚❚', label: 'Pausa' }
  }
  return atEnd ? { icon: '↺', label: 'Ver outra vez' } : { icon: '▶', label: 'Ver a cronologia' }
}

/** O estado do prazo em vigor, por extenso. */
function deadlineStatus(kind: 'prazo' | 'suspenso' | 'nunca', law: string) {
  switch (kind) {
    case 'nunca': {
      return `sem prazo desde a ${law}`
    }
    case 'suspenso': {
      return `prazo suspenso pela ${law}`
    }
    default: {
      return `prazo da ${law}`
    }
  }
}

export function TransitionDeadlineChart() {
  const id = useId()
  const [month, setMonth] = useState(0)
  const [playing, setPlaying] = useState(false)
  // Se o leitor já mexeu, a cronologia não arranca sozinha.
  const touched = useRef(false)
  const sliderRef = useRef<HTMLDivElement>(null)
  const asOf = monthEndAfter(start, month)
  const status = useMemo(() => keepLawName(describeTransitionAt(transitionDeadlines, asOf)), [asOf])
  const inForce = transitionDeadlines[transitionStateAt(transitionDeadlines, asOf)?.index ?? 0]!
  const previousStop = [...lawStops].reverse().find((stop) => stop < month)
  const nextStop = lawStops.find((stop) => stop > month)

  useEffect(() => {
    if (!playing) {
      return
    }
    const delay = stepDelay(month)
    const timer = setTimeout(() => {
      const next = Math.min(month + 1, lastMonth)
      setMonth(next)
      if (next >= lastMonth) {
        setPlaying(false)
      }
    }, delay)
    return () => clearTimeout(timer)
  }, [playing, month])

  // Da primeira vez que o slider aparece inteiro no ecrã, a cronologia corre sozinha (exceto com movimento reduzido).
  useEffect(() => {
    const node = sliderRef.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return
        }
        observer.disconnect()
        if (touched.current) {
          return
        }
        touched.current = true
        setPlaying(true)
      },
      { threshold: 1 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Qualquer gesto do leitor para a cronologia.
  const goTo = (next: number) => {
    touched.current = true
    setPlaying(false)
    setMonth(next)
  }
  const playButton = playButtonState(playing, month >= lastMonth)
  const togglePlay = () => {
    touched.current = true
    if (playing) {
      return setPlaying(false)
    }
    if (month >= lastMonth) {
      setMonth(0)
    }
    setPlaying(true)
  }

  const options = useCallback(
    ({ width }: { width: number }) =>
      createTransitionDeadlinePlotOptions(transitionDeadlines, today, { width }, asOf),
    [asOf],
  )

  const controls = (
    <div className={local.timeSlider} ref={sliderRef}>
      <button
        aria-controls={`${id}-month`}
        className={local.timeSliderPlay}
        onClick={togglePlay}
        type="button"
      >
        <span aria-hidden="true">{playButton.icon}</span> {playButton.label}
      </button>
      <label className={local.timeSliderNow} htmlFor={`${id}-month`}>
        <strong>{asOf.slice(0, 4)}</strong>
        <span>
          {monthName(month)} · {deadlineStatus(inForce.kind, keepLawName(inForce.diploma))}
        </span>
      </label>
      <input
        aria-describedby={`${id}-status`}
        aria-valuetext={monthLabel(month)}
        className={local.timeSliderInput}
        id={`${id}-month`}
        max={lastMonth}
        min={0}
        onChange={(event) => goTo(Number(event.target.value))}
        step={1}
        type="range"
        value={month}
      />
      <div aria-hidden="true" className={local.timeSliderTicks}>
        {lawStops.map((stop, index) => (
          <span
            className={stop <= month ? local.timeSliderTickPast : undefined}
            key={stop}
            style={{ left: tickLeft(stop) }}
          >
            {transitionDeadlines[index]!.date.slice(0, 4)}
          </span>
        ))}
      </div>
      <div aria-label="Saltar de lei em lei" className={styles.chartToggle} role="group">
        <button
          disabled={previousStop === undefined}
          onClick={() => goTo(previousStop ?? 0)}
          type="button"
        >
          ‹ Lei anterior
        </button>
        <button
          disabled={nextStop === undefined}
          onClick={() => goTo(nextStop ?? lastMonth)}
          type="button"
        >
          Lei seguinte ›
        </button>
      </div>
      <p
        aria-live={playing ? 'off' : 'polite'}
        className={local.timeSliderStatus}
        id={`${id}-status`}
      >
        {status}
      </p>
    </div>
  )

  return (
    <ChartContainer
      caption="Exemplo de uma inquilina fictícia (a D. Amélia) com contrato anterior a 1990 e rendimentos abaixo de cinco salários mínimos anuais, que respondeu à carta da senhoria em março de 2013, ainda com menos de 65 anos (a idade conta na data da resposta). Contamos os meses inteiros entre a data escolhida e o fim do prazo. Carrega em «Ver a cronologia», arrasta a data ou salta de lei em lei. Linha vertical: a data escolhida. Ponto preto: data da lei. Barra: até quando ia o período de transição com essa lei. Traço: o tempo que falta, na data escolhida, até ao fim do prazo em vigor, marcado com um círculo vazio. Durante a suspensão e depois de 2023 não há prazo, nem traço. Fontes: NRAU, art. 35.º, nas versões das Leis n.º 31/2012, 43/2017 e 2/2020; Lei n.º 12/2022, art. 228.º; Lei n.º 56/2023, art. 36.º (normas citadas no Acórdão do Tribunal Constitucional n.º 499/2026). Consulta: 14 de novembro de 2026."
      description="Arrasta a data e vê o prazo fugir: cada vez que se aproximava, saía uma lei que o empurrava. A última acabou com ele."
      title={`O prazo que nunca chegou: ${formatCountWord(deadlineSteps.postponed, { feminine: true })} leis adiaram a passagem das rendas antigas ao regime novo${deadlineSteps.ended ? ` e a ${formatOrdinalWord(deadlineSteps.postponed + 1, { feminine: true })} acabou com ela` : ''}`}
    >
      <PlotChart
        aria-description={transitionDeadlines
          .map(
            (step) =>
              `${step.date.slice(0, 7)}, ${step.diploma}: ${step.label}${step.deadline ? `, até ${step.deadline.slice(0, 7)}` : ''}`,
          )
          .join('; ')}
        aria-label="Linha do tempo dos adiamentos da transição dos contratos de arrendamento anteriores a 1990, até à data escolhida"
        minHeight={300}
        options={options}
      />
      {controls}
    </ChartContainer>
  )
}

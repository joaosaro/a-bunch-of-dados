'use client'

import { useCallback, useId, useMemo, useState } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { createTransitionDeadlinePlotOptions } from '@/lib/charts/create-transition-deadline-chart'
import { formatCountWord, formatDate, formatOrdinalWord } from '@/lib/charts/format'
import { describeTransitionAt, isoDate, monthEndAfter, monthsBetween, transitionStateAt } from '@/lib/rentlaw/rentlaw'

import { deadlineSteps, today } from './article-data'
import local from './LeiRendas.module.css'
import { transitionDeadlines } from './rent-law-data'
import styles from '../../page.module.css'

// O slider vai, mês a mês, da carta da D. Amélia (o primeiro passo) até ao mês de hoje.
const start = transitionDeadlines[0]!.date
const lastMonth = monthsBetween(start, today)
// A posição de cada lei no slider: o mês em que foi publicada.
const lawStops = transitionDeadlines.map((step) => monthsBetween(start, step.date))
const monthLabel = (month: number) => formatDate(isoDate(monthEndAfter(start, month)), { month: 'long', year: 'numeric' })
const monthName = (month: number) => formatDate(isoDate(monthEndAfter(start, month)), { month: 'long' })
// Posição de cada marca no trilho, compensando a largura do botão do slider (16 px).
const tickLeft = (stop: number) => `calc(8px + (100% - 16px) * ${stop / lastMonth})`

export function TransitionDeadlineChart() {
  const id = useId()
  const [month, setMonth] = useState(0)
  const asOf = monthEndAfter(start, month)
  const status = useMemo(() => describeTransitionAt(transitionDeadlines, asOf), [asOf])
  const inForce = transitionDeadlines[transitionStateAt(transitionDeadlines, asOf)?.index ?? 0]!
  const previousStop = [...lawStops].reverse().find((stop) => stop < month)
  const nextStop = lawStops.find((stop) => stop > month)

  const options = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) =>
      createTransitionDeadlinePlotOptions(transitionDeadlines, today, { width, compact }, asOf),
    [asOf],
  )

  const controls = (
    <div className={local.timeSlider}>
      <label className={local.timeSliderNow} htmlFor={`${id}-month`}>
        <strong>{asOf.slice(0, 4)}</strong>
        <span>
          {monthName(month)} · em vigor: {inForce.diploma}
          {inForce.kind === 'nunca' ? ' (sem prazo)' : inForce.kind === 'suspenso' ? ' (prazo suspenso)' : ''}
        </span>
      </label>
      <input
        aria-describedby={`${id}-status`}
        aria-valuetext={monthLabel(month)}
        className={local.timeSliderInput}
        id={`${id}-month`}
        max={lastMonth}
        min={0}
        onChange={(event) => setMonth(Number(event.target.value))}
        step={1}
        type="range"
        value={month}
      />
      <div aria-hidden="true" className={local.timeSliderTicks}>
        {lawStops.map((stop, index) => (
          <span className={stop <= month ? local.timeSliderTickPast : undefined} key={stop} style={{ left: tickLeft(stop) }}>
            {transitionDeadlines[index]!.date.slice(0, 4)}
          </span>
        ))}
      </div>
      <div aria-label="Saltar de lei em lei" className={styles.chartToggle} role="group">
        <button disabled={previousStop === undefined} onClick={() => setMonth(previousStop ?? 0)} type="button">
          ‹ Lei anterior
        </button>
        <button disabled={nextStop === undefined} onClick={() => setMonth(nextStop ?? lastMonth)} type="button">
          Lei seguinte ›
        </button>
      </div>
      <p aria-live="polite" className={local.timeSliderStatus} id={`${id}-status`}>
        {status}
      </p>
    </div>
  )

  return (
    <ChartContainer
      caption="Exemplo de uma inquilina fictícia (a D. Amélia) com contrato anterior a 1990 e rendimentos abaixo de cinco salários mínimos anuais, que respondeu à carta da senhoria em março de 2013. Arrasta a data ou salta de lei em lei. Linha vertical: a data escolhida. Ponto preto: data da lei. Barra: até quando ia o período de transição com essa lei. Traço e círculo vazio grande: o tempo que faltava para o prazo em vigor. Círculo vazio pequeno: o prazo que estava em vigor quando a lei saiu. Fontes: NRAU, art. 35.º, nas versões das Leis n.º 31/2012, 43/2017 e 2/2020; Lei n.º 12/2022, art. 228.º; Lei n.º 56/2023, art. 36.º (normas citadas no Acórdão do Tribunal Constitucional n.º 499/2026). Consulta: 14 de novembro de 2026."
      description="Arrasta a data e vê o prazo fugir: cada vez que se aproximava, saía uma lei que o empurrava. A última acabou com ele."
      title={`O prazo que nunca chegou: ${formatCountWord(deadlineSteps.postponed, { feminine: true })} leis adiaram a passagem das rendas antigas ao regime novo${deadlineSteps.ended ? ` e a ${formatOrdinalWord(deadlineSteps.postponed + 1, { feminine: true })} acabou com ela` : ''}`}
    >
      <PlotChart
        aria-description={transitionDeadlines
          .map((step) => `${step.date.slice(0, 7)}, ${step.diploma}: ${step.label}${step.deadline ? `, até ${step.deadline.slice(0, 7)}` : ''}`)
          .join('; ')}
        aria-label="Linha do tempo dos adiamentos da transição dos contratos de arrendamento anteriores a 1990, até à data escolhida"
        minHeight={300}
        options={options}
      />
      {controls}
    </ChartContainer>
  )
}

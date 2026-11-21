'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { createTransitionDeadlinePlotOptions } from '@/lib/charts/create-transition-deadline-chart'

import { today } from './article-data'
import { transitionDeadlines } from './rent-law-data'

export function TransitionDeadlineChart() {
  const options = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) => createTransitionDeadlinePlotOptions(transitionDeadlines, today, { width, compact }),
    [],
  )

  return (
    <ChartContainer
      caption="Exemplo de uma inquilina fictícia (a D. Amélia) com contrato anterior a 1990 e rendimentos abaixo de cinco salários mínimos anuais, que respondeu à carta do senhorio em março de 2013. Ponto preto: data da lei. Barra: até quando ia o período de transição com essa lei. Círculo vazio: o prazo que estava em vigor quando a lei saiu. Fontes: NRAU, art. 35.º, nas versões das Leis n.º 31/2012, 43/2017 e 2/2020; Lei n.º 12/2022, art. 228.º; Lei n.º 56/2023, art. 36.º (normas transcritas no Acórdão do Tribunal Constitucional n.º 499/2026). Consulta: 14 de novembro de 2026."
      description="Cada vez que o prazo se aproximava, saía uma lei que o empurrava. A última acabou com ele."
      title="O prazo que nunca chegou: quatro leis adiaram a passagem das rendas antigas ao regime novo"
    >
      <PlotChart
        aria-description={transitionDeadlines
          .map((step) => `${step.date.slice(0, 7)}, ${step.diploma}: ${step.label}${step.deadline ? `, até ${step.deadline.slice(0, 7)}` : ''}`)
          .join('; ')}
        aria-label="Linha do tempo dos adiamentos da transição dos contratos de arrendamento anteriores a 1990"
        minHeight={300}
        options={options}
      />
    </ChartContainer>
  )
}

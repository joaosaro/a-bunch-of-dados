'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { ChartEmptyState } from '@/components/charts/ChartEmptyState'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createReadershipTrendPlotOptions,
  type MonthlyReadershipDatum,
} from '@/lib/charts/create-readership-trend-chart'

export function ReadershipTrendChart({ data }: { data: readonly MonthlyReadershipDatum[] }) {
  const chartOptions = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) =>
      createReadershipTrendPlotOptions(data, { width, compact }),
    [data],
  )

  return (
    <ChartContainer
      caption="Dados demonstrativos locais. Passe o cursor ou toque na linha para consultar cada mês."
      description="O crescimento acelerou a partir de abril, apesar de pequenas quebras em março e julho."
      title="A audiência mensal quase duplicou desde janeiro"
    >
      {data.length === 0 ? (
        <ChartEmptyState />
      ) : (
        <PlotChart
          aria-description="Entre janeiro e setembro de 2026, os leitores mensais aumentaram de 21 400 para 42 600. A tendência foi positiva, com recuos em março e julho."
          aria-label="Evolução mensal do número de leitores em 2026"
          minHeight={330}
          options={chartOptions}
        />
      )}
    </ChartContainer>
  )
}


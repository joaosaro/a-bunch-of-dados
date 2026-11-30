'use client'

import { useMemo, useState } from 'react'

import { ModeToggle } from '@/components/article/ModeToggle'
import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createDecompositionPlotOptions,
  type EffectBar,
} from '@/lib/charts/create-births-decomposition-chart'

export type DecompositionPeriod = {
  key: string
  /** Texto do botão. */
  label: string
  title: string
  bars: readonly EffectBar[]
  /** Texto para quem não vê o gráfico: os valores de cada barra. */
  description: string
}

type BirthsDecompositionChartProps = {
  periods: readonly DecompositionPeriod[]
  toggleLabel: string
  description: string
  caption: string
}

/** V2: barras divergentes da decomposição, com um seletor de período (só períodos na mesma série de população). */
export function BirthsDecompositionChart({
  periods,
  toggleLabel,
  description,
  caption,
}: BirthsDecompositionChartProps) {
  const [key, setKey] = useState(periods[0]!.key)
  const period = periods.find((item) => item.key === key) ?? periods[0]!
  const options = useMemo(
    () =>
      ({ width }: { width: number }) =>
        createDecompositionPlotOptions(period.bars, { width }),
    [period],
  )

  return (
    <ChartContainer
      caption={caption}
      controls={
        <ModeToggle
          label={toggleLabel}
          onChange={setKey}
          options={periods.map((item) => ({ label: item.label, value: item.key }))}
          value={period.key}
        />
      }
      description={description}
      title={period.title}
    >
      <PlotChart
        aria-description={period.description}
        aria-label={period.title}
        minHeight={280}
        options={options}
      />
    </ChartContainer>
  )
}

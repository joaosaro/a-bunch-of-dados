'use client'

import { useCallback, useState } from 'react'

import { ModeToggle } from '@/components/article/ModeToggle'
import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { formatPct } from '@/lib/format'
import {
  createDurationBandsPlotOptions,
  createMedianRulerPlotOptions,
  type BandColumn,
} from '@/lib/charts/create-duration-bands-chart'

import local from './Despejos.module.css'

export type BandState = {
  key: string
  label: string
  columns: readonly BandColumn[]
  medianBand: readonly [number, number]
  mean: number
  rulerMax: number
  description: string
  comparison: boolean
}

type DurationBandsChartProps = {
  states: readonly BandState[]
  initial: string
  yMax: number
  title: string
  caption: string
  comparisonNote: string
}

/** V2: colunas por escalão de duração e, por baixo, a régua com o escalão da mediana e a média oficial. */
export function DurationBandsChart({
  states,
  initial,
  yMax,
  title,
  caption,
  comparisonNote,
}: DurationBandsChartProps) {
  const [key, setKey] = useState(initial)
  const state = states.find((item) => item.key === key) ?? states[0]!
  const columns = useCallback(
    ({ width }: { width: number }) =>
      createDurationBandsPlotOptions(
        state.columns,
        { width },
        { yMax, comparison: state.comparison },
      ),
    [state, yMax],
  )
  const ruler = useCallback(
    ({ width }: { width: number }) =>
      createMedianRulerPlotOptions(
        { medianBand: state.medianBand, mean: state.mean, max: state.rulerMax },
        { width },
      ),
    [state],
  )

  return (
    <ChartContainer
      caption={caption}
      controls={
        <ModeToggle
          label="Escolher o ano"
          onChange={setKey}
          options={states.map((item) => ({ label: item.label, value: item.key }))}
          value={key}
        />
      }
      title={title}
    >
      <p aria-live="polite" className={local.status}>
        {state.description}
      </p>
      {state.comparison ? <p className={local.comparisonNote}>{comparisonNote}</p> : null}
      <PlotChart
        aria-description={state.columns
          .map((column) => `${column.label}: ${formatPct(column.share)}`)
          .join('; ')}
        aria-label={`Processos por escalão de duração: ${state.label}`}
        minHeight={230}
        options={columns}
      />
      <PlotChart
        aria-description={state.description}
        aria-label={`Escalão onde cai a mediana e média oficial: ${state.label}`}
        minHeight={118}
        options={ruler}
      />
    </ChartContainer>
  )
}

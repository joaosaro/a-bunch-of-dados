'use client'

import { useCallback, useState } from 'react'

import { ModeToggle } from '@/components/article/ModeToggle'
import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createEvictionRoutesPlotOptions,
  type EvictionRoute,
} from '@/lib/charts/create-eviction-routes-chart'

import local from './Despejos.module.css'

type Mode = 'medias' | 'anos'

type EvictionRoutesChartProps = {
  routes: readonly EvictionRoute[]
  claim: { from: number; to: number; label: string }
  domainMax: number
  title: string
  description: string
  caption: string
  ariaDescription: string
  claimNote: string
}

/** V1: quanto tempo demora cada caminho, numa régua comum de meses. O botão alarga a régua até aos «três a cinco anos». */
export function EvictionRoutesChart({
  routes,
  claim,
  domainMax,
  title,
  description,
  caption,
  ariaDescription,
  claimNote,
}: EvictionRoutesChartProps) {
  const [mode, setMode] = useState<Mode>('medias')
  const expanded = mode === 'anos'
  const options = useCallback(
    ({ width }: { width: number }) =>
      createEvictionRoutesPlotOptions(routes, { width }, { expanded, claim, domainMax }),
    [routes, expanded, claim, domainMax],
  )

  return (
    <ChartContainer
      caption={caption}
      controls={
        <ModeToggle
          label="Escala do gráfico"
          onChange={setMode}
          options={[
            { label: 'Só as médias', value: 'medias' },
            { label: 'E os «três a cinco anos»?', value: 'anos' },
          ]}
          value={mode}
        />
      }
      description={description}
      title={title}
    >
      <PlotChart
        aria-description={ariaDescription}
        aria-label={title}
        minHeight={180}
        options={options}
      />
      <p aria-live="polite" className={local.status}>
        {expanded ? claimNote : ''}
      </p>
    </ChartContainer>
  )
}

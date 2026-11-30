'use client'

import { useCallback, useState } from 'react'

import { ModeToggle } from '@/components/article/ModeToggle'
import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createBirthsPlotOptions,
  type BirthsTfrYear,
  type YearLabel,
} from '@/lib/charts/create-births-tfr-chart'

export type BirthsView = {
  key: string
  /** Texto do botão. */
  label: string
  rows: readonly BirthsTfrYear[]
  labels: readonly YearLabel[]
  /** Texto para quem não vê o gráfico: os valores principais. */
  description: string
}

type BirthsChartProps = {
  views: readonly BirthsView[]
  toggleLabel: string
  title: string
  description: string
  caption: string
}

/** V1: nascimentos por ano, com uma vista longa (desde 1960) e outra curta (últimos 15 anos). */
export function BirthsChart({ views, toggleLabel, title, description, caption }: BirthsChartProps) {
  const [key, setKey] = useState(views[0]!.key)
  const view = views.find((item) => item.key === key) ?? views[0]!
  const options = useCallback(
    ({ width }: { width: number }) =>
      createBirthsPlotOptions(view.rows, { width }, { labels: view.labels }),
    [view],
  )

  return (
    <ChartContainer
      caption={caption}
      controls={
        <ModeToggle
          label={toggleLabel}
          onChange={setKey}
          options={views.map((item) => ({ label: item.label, value: item.key }))}
          value={view.key}
        />
      }
      description={description}
      title={title}
    >
      <PlotChart
        aria-description={view.description}
        aria-label={title}
        minHeight={276}
        options={options}
      />
    </ChartContainer>
  )
}

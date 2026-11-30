'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createTfrPlotOptions,
  type BirthsTfrYear,
  type YearLabel,
} from '@/lib/charts/create-births-tfr-chart'

type TfrChartProps = {
  rows: readonly BirthsTfrYear[]
  labels: readonly YearLabel[]
  replacement: number
  replacementLabel: string
  breakLabel: string
  title: string
  description: string
  ariaDescription: string
  caption: string
}

/** V2: o ISF do INE por ano, com a linha dos 2,1 e a quebra de série marcada. */
export function TfrChart(props: TfrChartProps) {
  const { rows, labels, replacement, replacementLabel, breakLabel } = props
  const options = useCallback(
    ({ width }: { width: number }) =>
      createTfrPlotOptions(rows, { width }, { labels, replacement, replacementLabel, breakLabel }),
    [rows, labels, replacement, replacementLabel, breakLabel],
  )

  return (
    <ChartContainer caption={props.caption} description={props.description} title={props.title}>
      <PlotChart
        aria-description={props.ariaDescription}
        aria-label={props.title}
        minHeight={260}
        options={options}
      />
    </ChartContainer>
  )
}

'use client'

import { useMemo } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createBigThreeGapPlotOptions,
  type GapPeriod,
  type GapRow,
} from '@/lib/charts/create-big-three-gap-chart'
import type { ResponsivePlotOptions } from '@/lib/charts/types'

import type { ChartText } from './chart-text'

/** A moldura comum: título, gráfico do Plot e descrição para quem não o vê. */
function PlotFigure({
  text,
  minHeight,
  options,
}: {
  text: ChartText
  minHeight: number
  options: ResponsivePlotOptions
}) {
  return (
    <ChartContainer caption={text.caption} description={text.description} title={text.title}>
      <PlotChart
        aria-description={text.ariaDescription}
        aria-label={text.title}
        minHeight={minHeight}
        options={options}
      />
    </ChartContainer>
  )
}

/** G3: a parte dos jogos contra os outros clubes que os três grandes ganham. */
export function BigThreeGapChart({
  text,
  rows,
  periods,
  tickYears,
}: {
  text: ChartText
  rows: readonly GapRow[]
  periods: readonly GapPeriod[]
  tickYears: readonly number[]
}) {
  const options = useMemo<ResponsivePlotOptions>(
    () => (size) => createBigThreeGapPlotOptions({ rows, periods, tickYears }, size),
    [rows, periods, tickYears],
  )
  return <PlotFigure minHeight={300} options={options} text={text} />
}

'use client'

import { useMemo } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { createAnnualCyclePlotOptions } from '@/lib/charts/create-annual-cycle-chart'
import type { CycleRow } from '@/lib/temperatura/temperatura'

type AnnualCycleChartProps = {
  rows: readonly CycleRow[]
  /** Os meses em que se escreve a diferença entre máximas e mínimas. */
  rangeMonths: readonly number[]
  title: string
  description: string
  ariaDescription: string
  caption: string
}

/** V1: o ano normal, em três linhas. */
export function AnnualCycleChart({
  rows,
  rangeMonths,
  title,
  description,
  ariaDescription,
  caption,
}: AnnualCycleChartProps) {
  const options = useMemo(
    () =>
      ({ width }: { width: number }) =>
        createAnnualCyclePlotOptions(rows, rangeMonths, { width }),
    [rows, rangeMonths],
  )

  return (
    <ChartContainer caption={caption} description={description} title={title}>
      <PlotChart
        aria-description={ariaDescription}
        aria-label={title}
        minHeight={330}
        options={options}
      />
    </ChartContainer>
  )
}

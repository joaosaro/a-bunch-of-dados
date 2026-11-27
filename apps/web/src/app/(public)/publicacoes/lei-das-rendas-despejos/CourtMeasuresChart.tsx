'use client'

import { useCallback } from 'react'

import { PlotChart } from '@/components/charts/PlotChart'
import {
  createCourtMeasuresPlotOptions,
  describeCourtMeasures,
  type CourtMeasureLabels,
} from '@/lib/charts/create-court-measures-chart'
import type { MeasurePair } from '@/lib/evictions/evictions'

type CourtMeasuresChartProps = {
  pairs: readonly MeasurePair[]
  labels: CourtMeasureLabels
  ariaLabel: string
}

/** Caixa do V3: as duas medidas oficiais da duração em tribunal, em «haltere». */
export function CourtMeasuresChart({ pairs, labels, ariaLabel }: CourtMeasuresChartProps) {
  const options = useCallback(
    ({ width }: { width: number }) => createCourtMeasuresPlotOptions(pairs, labels, { width }),
    [pairs, labels],
  )

  return (
    <PlotChart
      aria-description={describeCourtMeasures(pairs, labels)}
      aria-label={ariaLabel}
      minHeight={240}
      options={options}
    />
  )
}

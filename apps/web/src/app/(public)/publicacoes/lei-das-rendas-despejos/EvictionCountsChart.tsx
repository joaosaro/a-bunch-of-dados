'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createCounterRequestsPlotOptions,
  createCourtEndedPlotOptions,
  type CounterYear,
  type CourtYear,
} from '@/lib/charts/create-eviction-counts-chart'

import local from './Despejos.module.css'

type EvictionCountsChartProps = {
  counter: readonly CounterYear[]
  court: readonly CourtYear[]
  counterTitle: string
  courtTitle: string
  switchAt: number
  breakAt: number
  counterLabelled: readonly number[]
  courtLabelled: readonly number[]
  title: string
  description: string
  caption: string
  counterDescription: string
  courtDescription: string
}

/** V4: dois painéis, o balcão e os tribunais, cada um com a sua escala e as suas quebras. */
export function EvictionCountsChart(props: EvictionCountsChartProps) {
  const { counter, court, switchAt, breakAt, counterLabelled, courtLabelled } = props
  const counterOptions = useCallback(
    ({ width }: { width: number }) =>
      createCounterRequestsPlotOptions(
        counter,
        { width },
        { switchAt, switchLabel: 'BNA passa a BAS', labelled: counterLabelled },
      ),
    [counter, switchAt, counterLabelled],
  )
  const courtOptions = useCallback(
    ({ width }: { width: number }) =>
      createCourtEndedPlotOptions(
        court,
        { width },
        { breakAt, breakLabel: 'quebra de série: nova recolha (Citius)', labelled: courtLabelled },
      ),
    [court, breakAt, courtLabelled],
  )

  return (
    <ChartContainer caption={props.caption} description={props.description} title={props.title}>
      <h3 className={local.panelTitle}>{props.counterTitle}</h3>
      <p aria-hidden="true" className={local.legend}>
        <span className={local.legendItem}>
          <svg height="12" width="16">
            <rect fill="var(--chart-primary)" height="12" width="16" />
          </svg>
          relatório oficial (DGAJ)
        </span>
        <span className={local.legendItem}>
          <svg height="12" width="16">
            <rect
              fill="none"
              height="10.5"
              stroke="var(--chart-primary)"
              strokeWidth="1.5"
              width="14.5"
              x="0.75"
              y="0.75"
            />
          </svg>
          números oficiais citados na imprensa
        </span>
        <span className={local.legendItem}>
          <svg height="12" width="20">
            <line
              stroke="var(--chart-text)"
              strokeDasharray="3,2"
              strokeWidth="2"
              x1="0"
              x2="20"
              y1="6"
              y2="6"
            />
          </svg>
          outra extração do mesmo ano
        </span>
      </p>
      <PlotChart
        aria-description={props.counterDescription}
        aria-label={props.counterTitle}
        minHeight={260}
        options={counterOptions}
      />
      <h3 className={local.panelTitle}>{props.courtTitle}</h3>
      <PlotChart
        aria-description={props.courtDescription}
        aria-label={props.courtTitle}
        minHeight={240}
        options={courtOptions}
      />
    </ChartContainer>
  )
}

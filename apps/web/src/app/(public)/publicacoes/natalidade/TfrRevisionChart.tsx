'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createTfrRevisionPlotOptions,
  type RevisionPoint,
} from '@/lib/charts/create-tfr-revision-chart'

import local from './Natalidade.module.css'

type TfrRevisionChartProps = {
  points: readonly RevisionPoint[]
  domain: readonly [number, number]
  beforeName: string
  afterName: string
  scaleNote: string
  /** Linha de texto por baixo do gráfico (nascimentos e população). */
  footnote: string
  title: string
  description: string
  ariaDescription: string
  caption: string
}

/** V3: ISF antes e depois da revisão, um ano por coluna. */
export function TfrRevisionChart(props: TfrRevisionChartProps) {
  const { points, domain } = props
  const options = useCallback(
    ({ width }: { width: number }) => createTfrRevisionPlotOptions(points, { width }, { domain }),
    [points, domain],
  )

  return (
    <ChartContainer caption={props.caption} description={props.description} title={props.title}>
      <p aria-hidden="true" className={local.legend}>
        <span className={local.legendItem}>
          <svg height="12" width="14">
            <circle
              cx="7"
              cy="6"
              fill="var(--panel, #fff)"
              r="4.5"
              stroke="var(--chart-text)"
              strokeWidth="2"
            />
          </svg>
          {props.beforeName}
        </span>
        <span className={local.legendItem}>
          <svg height="12" width="14">
            <circle cx="7" cy="6" fill="var(--chart-primary)" r="5" />
          </svg>
          {props.afterName}
        </span>
        <span className={local.legendItem}>{props.scaleNote}</span>
      </p>
      <PlotChart
        aria-description={props.ariaDescription}
        aria-label={props.title}
        minHeight={300}
        options={options}
      />
      <p className={local.note}>{props.footnote}</p>
    </ChartContainer>
  )
}

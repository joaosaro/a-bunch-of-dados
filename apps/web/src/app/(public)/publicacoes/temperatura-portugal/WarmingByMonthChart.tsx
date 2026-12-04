'use client'

import { useMemo, useState } from 'react'

import { ModeToggle } from '@/components/article/ModeToggle'
import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createWarmingByMonthPlotOptions,
  temperatureColors,
  type WarmingLabel,
} from '@/lib/charts/create-warming-by-month-chart'
import type { PeriodChange } from '@/lib/temperatura/temperatura'

import styles from './Temperatura.module.css'

export type WarmingView = {
  key: string
  /** Texto do botão. */
  label: string
  title: string
  caption: string
  /** Texto para quem não vê o gráfico: os valores de cada mês. */
  ariaDescription: string
  rows: readonly PeriodChange[]
  labels: readonly WarmingLabel[]
}

type WarmingByMonthChartProps = {
  views: readonly WarmingView[]
  toggleLabel: string
  description: string
  /** A escala vertical, igual nas duas vistas. */
  domain: [number, number]
}

/** V2: quanto subiram a média das máximas e a das mínimas, mês a mês, com um seletor de comparação. */
export function WarmingByMonthChart({
  views,
  toggleLabel,
  description,
  domain,
}: WarmingByMonthChartProps) {
  const [key, setKey] = useState(views[0]!.key)
  const view = views.find((item) => item.key === key) ?? views[0]!
  const options = useMemo(
    () =>
      ({ width }: { width: number }) =>
        createWarmingByMonthPlotOptions(view.rows, view.labels, domain, { width }),
    [view, domain],
  )

  return (
    <ChartContainer
      caption={view.caption}
      controls={
        <ModeToggle
          label={toggleLabel}
          onChange={setKey}
          options={views.map((item) => ({ label: item.label, value: item.key }))}
          value={view.key}
        />
      }
      description={description}
      title={view.title}
    >
      <p className={styles.legend}>
        <span className={styles.legendItem}>
          <svg aria-hidden="true" height="14" width="14">
            <rect fill={temperatureColors.tmax} height="14" width="14" />
          </svg>
          Média das máximas
        </span>
        <span className={styles.legendItem}>
          <svg aria-hidden="true" height="14" width="14">
            <rect
              fill={temperatureColors.tmin}
              fillOpacity="0.22"
              height="13"
              stroke={temperatureColors.tmin}
              width="13"
              x="0.5"
              y="0.5"
            />
            <path
              d="M0 7 L7 0 M0 14 L14 0 M7 14 L14 7"
              stroke={temperatureColors.tmin}
              strokeWidth="2"
            />
          </svg>
          Média das mínimas
        </span>
      </p>
      <PlotChart
        aria-description={view.ariaDescription}
        aria-label={view.title}
        minHeight={300}
        options={options}
      />
    </ChartContainer>
  )
}

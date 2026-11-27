'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createReasonShiftPlotOptions,
  reasonLabels,
  reasonOrder,
  reasonPatterns,
  type ReasonGap,
  type ReasonYear,
} from '@/lib/charts/create-reason-shift-chart'
import { createPatternDefs } from '@/lib/charts/patterns'

import local from './Despejos.module.css'

type ReasonShiftChartProps = {
  rows: readonly (ReasonYear | ReasonGap)[]
  title: string
  description: string
  caption: string
  sourceNote: string
  ariaDescription: string
}

const legendPatterns = reasonPatterns('motivos-legenda')

/** V6: o motivo dos pedidos de despejo no balcão, em barras a 100%, com padrão além da cor. */
export function ReasonShiftChart({
  rows,
  title,
  description,
  caption,
  sourceNote,
  ariaDescription,
}: ReasonShiftChartProps) {
  const options = useCallback(
    ({ width }: { width: number }) =>
      createReasonShiftPlotOptions(rows, { width }, { idPrefix: 'motivos' }),
    [rows],
  )

  return (
    <ChartContainer caption={caption} description={description} title={title}>
      <p aria-hidden="true" className={local.legend}>
        {/* Definições dos padrões da legenda, num SVG invisível. */}
        <svg
          height="0"
          ref={(node) => {
            if (node && !node.firstChild) {
              node.append(createPatternDefs(document, Object.values(legendPatterns)))
            }
          }}
          style={{ position: 'absolute' }}
          width="0"
        />
        {reasonOrder.map((key) => (
          <span className={local.legendItem} key={key}>
            <svg height="12" width="18">
              <rect
                fill={`url(#${legendPatterns[key].id})`}
                height="11"
                stroke={legendPatterns[key].color}
                width="17"
                x="0.5"
                y="0.5"
              />
            </svg>
            {reasonLabels[key]}
          </span>
        ))}
      </p>
      <PlotChart
        aria-description={ariaDescription}
        aria-label={title}
        minHeight={280}
        options={options}
      />
      <p className={local.comparisonNote}>{sourceNote}</p>
    </ChartContainer>
  )
}

'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { createRentBandsPlotOptions, type RentSplitBar } from '@/lib/charts/create-rent-bands-chart'
import { blueRamp } from '@/lib/charts/theme'
import { formatPct } from '@/lib/format'

import local from './OldRents.module.css'

type RentBandsChartProps = {
  bars: readonly RentSplitBar[]
  title: string
  description: string
  caption: string
  ariaDescription: string
  /** Cabeçalho da coluna dos grupos de renda na tabela-legenda. */
  bandHeading: string
}

/**
 * V3: a renda em 2021 em quatro grupos, uma barra de 100% para os contratos até 1990 e outra para os recentes. Por
 * baixo, uma tabela que serve de legenda e dá todos os valores (as percentagens pequenas não cabem nos segmentos).
 */
export function RentBandsChart({
  bars,
  title,
  description,
  caption,
  ariaDescription,
  bandHeading,
}: RentBandsChartProps) {
  const options = useCallback(
    ({ width }: { width: number }) => createRentBandsPlotOptions(bars, { width }),
    [bars],
  )
  const labels = bars[0]?.groups.map((group) => group.label) ?? []

  return (
    <ChartContainer caption={caption} description={description} title={title}>
      <div className={local.splitPlot}>
        <PlotChart
          aria-description={ariaDescription}
          aria-label={title}
          minHeight={200}
          options={options}
        />
      </div>
      <div className={local.bandKeyWrap}>
        <table className={local.bandKey}>
          <thead>
            <tr>
              <th scope="col">{bandHeading}</th>
              {bars.map((bar) => (
                <th key={bar.title} scope="col">
                  {bar.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {labels.map((label, index) => (
              <tr key={label}>
                <th scope="row">
                  <span
                    aria-hidden="true"
                    className={local.swatch}
                    style={{ background: blueRamp[index % blueRamp.length] }}
                  />
                  {label}
                </th>
                {bars.map((bar) => (
                  <td key={bar.title}>{formatPct(bar.groups[index]!.share)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ChartContainer>
  )
}

'use client'

import { useCallback, useState } from 'react'

import { ModeToggle } from '@/components/article/ModeToggle'
import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createMothersCountPlotOptions,
  createMothersRelationPlotOptions,
  createMothersSharePlotOptions,
  type MotherLabels,
  type MotherYear,
  type RelationLabel,
  type RelationPoint,
  type WomenShare,
} from '@/lib/charts/create-foreign-mothers-chart'

import local from './Natalidade.module.css'

type View = 'count' | 'share' | 'relation'

type ForeignMothersChartProps = {
  rows: readonly MotherYear[]
  labels: MotherLabels
  /** O ano em que se escrevem os nomes dos grupos nas áreas. */
  nameYear: number
  toggleLabel: string
  viewLabels: Record<View, string>
  /** Vista «Bebés»: valores de 2022 e 2024 escritos por baixo. */
  countNote: string
  /** Vista «Comparação»: os pontos, os nomes das linhas, os rótulos da relação, o texto da quebra e a nota. */
  relationPoints: readonly RelationPoint[]
  relationNames: { births: string; women: string }
  relationLabels: readonly RelationLabel[]
  relationBreak: string
  relationNote: string
  /** Vista «Percentagem»: a parte de estrangeiras nas mulheres de 15 a 49 anos, os anos com ponto e o último ano do eixo. */
  women: readonly WomenShare[]
  pointYears: readonly number[]
  lastShareYear: number
  /** Os nomes das três linhas, pela ordem: nascida no estrangeiro, nacionalidade estrangeira, mulheres. */
  shareLegend: readonly [string, string, string]
  /** Nota por baixo da vista «Percentagem». */
  shareNote: string
  /** O título, a descrição visível e o texto alternativo de cada vista: mudam com ela. */
  titles: Record<View, string>
  descriptions: Record<View, string>
  ariaDescriptions: Record<View, string>
  caption: string
}

/** Traço das três linhas da vista em percentagem: a tracejado, contínua e pontilhada, além da cor. */
const shareStrokes = [
  { stroke: 'var(--chart-text)', dash: '7,4', width: 2 },
  { stroke: 'var(--chart-comparison)', dash: undefined, width: 3 },
  { stroke: 'var(--chart-primary)', dash: '2,3', width: 2.5 },
] as const

/** V5: nascimentos por nacionalidade da mãe, em números absolutos ou em percentagem (comparada com as mulheres). */
export function ForeignMothersChart(props: ForeignMothersChartProps) {
  const [view, setView] = useState<View>('count')
  const { rows, labels, nameYear, women, pointYears, lastShareYear } = props
  const countOptions = useCallback(
    ({ width }: { width: number }) =>
      createMothersCountPlotOptions(rows, { width }, { labels, nameYear }),
    [rows, labels, nameYear],
  )
  const { relationPoints, relationNames, relationLabels, relationBreak } = props
  const relationOptions = useCallback(
    ({ width }: { width: number }) =>
      createMothersRelationPlotOptions(
        relationPoints,
        { width },
        {
          names: relationNames,
          relations: relationLabels,
          nameYear: relationPoints[0]!.year + 3,
          breakLabel: relationBreak,
        },
      ),
    [relationPoints, relationNames, relationLabels, relationBreak],
  )
  const shareOptions = useCallback(
    ({ width }: { width: number }) =>
      createMothersSharePlotOptions(
        rows,
        women,
        { width },
        { pointYears, lastYear: lastShareYear },
      ),
    [rows, women, pointYears, lastShareYear],
  )

  return (
    <ChartContainer
      caption={props.caption}
      controls={
        <ModeToggle
          label={props.toggleLabel}
          onChange={setView}
          options={[
            { label: props.viewLabels.count, value: 'count' },
            { label: props.viewLabels.share, value: 'share' },
            { label: props.viewLabels.relation, value: 'relation' },
          ]}
          value={view}
        />
      }
      description={props.descriptions[view]}
      title={props.titles[view]}
    >
      {view === 'count' ? (
        <>
          <PlotChart
            aria-description={props.ariaDescriptions.count}
            aria-label={props.titles.count}
            key="count"
            minHeight={290}
            options={countOptions}
          />
          <p className={local.note}>{props.countNote}</p>
        </>
      ) : null}
      {view === 'share' ? (
        <>
          <p aria-hidden="true" className={local.legend}>
            {shareStrokes.map((style, index) => (
              <span className={local.legendItem} key={props.shareLegend[index]}>
                <svg height="12" width="26">
                  <line
                    stroke={style.stroke}
                    strokeDasharray={style.dash}
                    strokeWidth={style.width}
                    x1="0"
                    x2="26"
                    y1="6"
                    y2="6"
                  />
                </svg>
                {props.shareLegend[index]}
              </span>
            ))}
          </p>
          <PlotChart
            aria-description={props.ariaDescriptions.share}
            aria-label={props.titles.share}
            key="share"
            minHeight={290}
            options={shareOptions}
          />
          <p className={local.note}>{props.shareNote}</p>
        </>
      ) : null}
      {view === 'relation' ? (
        <>
          <PlotChart
            aria-description={props.ariaDescriptions.relation}
            aria-label={props.titles.relation}
            key="relation"
            minHeight={290}
            options={relationOptions}
          />
          <p className={local.note}>{props.relationNote}</p>
        </>
      ) : null}
    </ChartContainer>
  )
}

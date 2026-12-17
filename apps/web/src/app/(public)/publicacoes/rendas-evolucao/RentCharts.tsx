'use client'

import { useMemo, useState, type ReactNode } from 'react'

import { ModeToggle } from '@/components/article/ModeToggle'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createLeaseSharePlotOptions,
  type LeaseShareOptions,
} from '@/lib/charts/create-lease-share-chart'
import { burdenWages, createRentBurdenPlotOptions } from '@/lib/charts/create-rent-burden-chart'
import {
  createStockFlowPlotOptions,
  type StockFlowOptions,
} from '@/lib/charts/create-stock-flow-chart'
import {
  createStockRentsPlotOptions,
  type StockRentsOptions,
} from '@/lib/charts/create-stock-rents-chart'
import { rentColors } from '@/lib/charts/rent-panels'
import type { ChartSize, ResponsivePlotOptions } from '@/lib/charts/types'
import { byBasis, type Basis, type BurdenBar, type ByBasis, type Place } from '@/lib/rents/rents'

import type { BasisText, ChartText, RentWageView } from './chart-text'
import local from './Rents.module.css'

/** A legenda por cima de cada gráfico: a marca desenhada como no gráfico e o nome ao lado. */
function ChartKey({ items }: { items: ReadonlyArray<{ label: string; mark: ReactNode }> }) {
  return (
    <ul className={local.key}>
      {items.map((item) => (
        <li key={item.label}>
          <svg aria-hidden="true" height="14" viewBox="0 0 28 14" width="28">
            {item.mark}
          </svg>
          {item.label}
        </li>
      ))}
    </ul>
  )
}

const lineMark = (color: string, dashed = false) => (
  <line
    stroke={color}
    strokeDasharray={dashed ? '4,3' : undefined}
    strokeWidth="2.5"
    x1="1"
    x2="27"
    y1="7"
    y2="7"
  />
)

const basisOptions = [
  { label: 'Reais (euros de 2025)', value: 'real' },
  { label: 'Nominais', value: 'nominal' },
] as const

/** Um gráfico com o botão Reais/Nominais: começa em valores reais e o título serve às duas vistas. */
function BasisChart({
  text,
  minHeight,
  legend,
  plots,
}: {
  text: BasisText
  minHeight: number
  legend: ReactNode
  plots: ByBasis<ResponsivePlotOptions>
}) {
  const [basis, setBasis] = useState<Basis>('real')
  return (
    <ChartContainer
      caption={text.caption}
      controls={
        <ModeToggle
          label="Ver em valores reais ou nominais"
          onChange={setBasis}
          options={basisOptions}
          value={basis}
        />
      }
      description={text.description[basis]}
      title={text.title}
    >
      {legend}
      <PlotChart
        aria-description={text.ariaDescription[basis]}
        aria-label={`${text.title} (valores ${basis === 'real' ? 'reais' : 'nominais'})`}
        minHeight={minHeight}
        options={plots[basis]}
      />
    </ChartContainer>
  )
}

/** Contratos novos: linha fina no método antigo do INE, grossa no atual. */
const flowMark = (
  <>
    <line stroke={rentColors.flow} strokeWidth="1.5" x1="1" x2="10" y1="7" y2="7" />
    <line stroke={rentColors.flow} strokeWidth="3.25" x1="10" x2="27" y1="7" y2="7" />
  </>
)

const stockMark = (
  <>
    {lineMark(rentColors.stock, true)}
    <circle cx="14" cy="7" fill={rentColors.stock} r="4" />
  </>
)

/** Só os Censos, ligados por uma linha fina. */
const censusMark = (
  <>
    <line stroke={rentColors.stock} strokeWidth="1.5" x1="1" x2="27" y1="7" y2="7" />
    <circle cx="14" cy="7" fill={rentColors.stock} r="4" />
  </>
)

/** A renda inferida: faixa (o desvio), linha a tracejado e marcador vazio. */
const inferredMark = (
  <>
    <path d="M1 8L27 1V13Z" fill={rentColors.stock} fillOpacity="0.28" />
    <line
      stroke={rentColors.stock}
      strokeDasharray="4,3"
      strokeWidth="2.25"
      x1="2"
      x2="18"
      y1="7"
      y2="7"
    />
    <circle
      cx="22"
      cy="7"
      fill="var(--panel, #fff)"
      r="3.75"
      stroke={rentColors.stock}
      strokeWidth="2"
    />
  </>
)

type StockFlowProps = {
  text: BasisText
  places: readonly Place[]
  series: ByBasis<Pick<StockFlowOptions, 'stock' | 'inferred' | 'old' | 'current'>>
  years: readonly [number, number]
  /** O primeiro e o último ano da renda inferida. */
  inferredYears: readonly [number, number]
  top: number
  area: number
}

/** G1: stock contra fluxo, em euros por mês, um painel por local. */
export function StockFlowChart({
  text,
  places,
  series,
  years,
  inferredYears,
  top,
  area,
}: StockFlowProps) {
  const plots = useMemo(
    () =>
      byBasis(
        (basis) => (size: ChartSize) =>
          createStockFlowPlotOptions({ ...series[basis], places, years, top }, size),
      ),
    [places, series, years, top],
  )
  return (
    <BasisChart
      legend={
        <ChartKey
          items={[
            { label: 'todos os contratos (renda mediana, Censos)', mark: censusMark },
            {
              label: `inferência nossa e desvio, ${inferredYears[0]}–${inferredYears[1]}`,
              mark: inferredMark,
            },
            {
              label: `contrato novo de ${area} m² (renda mediana por m² × ${area})`,
              mark: flowMark,
            },
          ]}
        />
      }
      minHeight={550}
      plots={plots}
      text={text}
    />
  )
}

const rentWageOptions = [
  { label: 'Todos os contratos', value: 'stock' },
  { label: 'Contratos novos', value: 'new' },
  { label: 'Valores (€)', value: 'values' },
] as const

type RentWageProps = {
  text: Record<RentWageView, ChartText>
  places: readonly Place[]
  stock: Pick<StockRentsOptions, 'share' | 'years'>
  leases: Pick<LeaseShareOptions, 'old' | 'current' | 'years'>
  values: Omit<StockFlowOptions, 'places'>
  inferredYears: readonly [number, number]
  area: number
}

/** G2: a renda em percentagem do salário médio (todos os contratos e só os novos) e os valores em euros, em três separadores. */
export function RentWageChart({
  text,
  places,
  stock,
  leases,
  values,
  inferredYears,
  area,
}: RentWageProps) {
  const [view, setView] = useState<RentWageView>('stock')
  const plots = useMemo(
    (): Record<RentWageView, ResponsivePlotOptions> => ({
      stock: (size) => createStockRentsPlotOptions({ ...stock, places }, size),
      new: (size) => createLeaseSharePlotOptions({ ...leases, places }, size),
      values: (size) => createStockFlowPlotOptions({ ...values, places }, size),
    }),
    [places, stock, leases, values],
  )
  const keys = {
    stock: [{ label: 'renda média em % do salário médio', mark: stockMark }],
    new: [{ label: 'contrato novo em % do salário médio', mark: flowMark }],
    values: [
      { label: 'salário médio', mark: lineMark(rentColors.wage) },
      { label: `contrato novo de ${area} m²`, mark: flowMark },
      { label: 'todos os contratos (renda média)', mark: stockMark },
      {
        label: `inferência nossa e desvio, ${inferredYears[0]}–${inferredYears[1]}`,
        mark: inferredMark,
      },
    ],
  }
  const { title, description, caption, ariaDescription } = text[view]
  return (
    <ChartContainer
      caption={caption}
      controls={
        <ModeToggle
          label="Ver todos os contratos, só os novos ou os valores em euros"
          onChange={setView}
          options={rentWageOptions}
          value={view}
        />
      }
      description={description}
      title={title}
    >
      <ChartKey items={keys[view]} />
      <PlotChart
        aria-description={ariaDescription}
        aria-label={title}
        minHeight={470}
        options={plots[view]}
      />
    </ChartContainer>
  )
}

/** G5: a parte do salário mediano e do médio que leva um contrato novo. */
export function RentBurdenChart({
  text,
  bars,
  from,
  to,
}: {
  text: ChartText
  bars: readonly BurdenBar[]
  from: number
  to: number
}) {
  const plot = useMemo(
    () => (size: ChartSize) => createRentBurdenPlotOptions(bars, { from, to }, size),
    [bars, from, to],
  )
  return (
    <ChartContainer caption={text.caption} description={text.description} title={text.title}>
      <ChartKey
        items={(['median', 'mean'] as const).map((wage) => ({
          label: `% do salário ${burdenWages[wage].name}`,
          mark: <rect fill={burdenWages[wage].color} height="12" width="26" x="1" y="1" />,
        }))}
      />
      <PlotChart
        aria-description={text.ariaDescription}
        aria-label={text.title}
        minHeight={518}
        options={plot}
      />
    </ChartContainer>
  )
}

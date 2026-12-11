'use client'

import { useId, useMemo, useState } from 'react'

import { ChartCheckbox } from '@/components/article/ChartCheckbox'
import { ModeToggle } from '@/components/article/ModeToggle'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createCapitalsRainPlotOptions,
  type CapitalsRainOptions,
} from '@/lib/charts/create-capitals-rain-chart'
import {
  createPctDecadeBarsPlotOptions,
  createPctYearBarsPlotOptions,
  type PctDecadeBarsOptions,
  type PctYearBarsOptions,
} from '@/lib/charts/create-annual-rain-chart'
import {
  createRainCalendarPlotOptions,
  type CalendarNote,
} from '@/lib/charts/create-rain-calendar-chart'
import {
  createTrendWindowsPlotOptions,
  type TrendGroup,
} from '@/lib/charts/create-trend-windows-chart'
import { chartColors, chartNeutral } from '@/lib/charts/theme'
import type { CityNormal } from '@/lib/chuva/chuva'
import type { ChartSize } from '@/lib/charts/types'

import local from './Chuva.module.css'

/** O que todos os gráficos do artigo recebem da página (textos já calculados no servidor). */
type ChartText = {
  title: string
  description: string
  ariaDescription: string
  caption: string
}

/** V1: as barras de 2000–2025 em % de um ano normal, com a reta de tendência e a sua faixa. */
export function RainYearBarsChart({
  text,
  ...options
}: Omit<PctYearBarsOptions, 'idPrefix'> & { text: ChartText }) {
  const idPrefix = `chuva-v1-${useId().replaceAll(':', '')}`
  const plot = useMemo(
    () => (size: ChartSize) => createPctYearBarsPlotOptions({ ...options, idPrefix }, size),
    // As opções vêm da página (do servidor) e não mudam: basta o identificador.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [idPrefix],
  )
  return (
    <ChartContainer caption={text.caption} description={text.description} title={text.title}>
      <PlotChart
        aria-description={text.ariaDescription}
        aria-label={text.title}
        minHeight={360}
        options={plot}
      />
    </ChartContainer>
  )
}

type LongRainMode = 'decades' | 'years'
type LongRainText = {
  title: string
  decades: { description: string; ariaDescription: string; caption: string }
  years: { subtitle: string; description: string; ariaDescription: string; caption: string }
}

/**
 * V2: um gráfico com dois separadores (botões com `aria-pressed`, que se usam com o teclado): «Décadas», por omissão,
 * e «Anos». A descrição, o texto alternativo e a legenda mudam com o separador.
 */
export function LongRainChart({
  text,
  decades,
  years,
  normalLabel,
}: {
  text: LongRainText
  decades: Omit<PctDecadeBarsOptions, 'idPrefix'>
  years: Omit<PctYearBarsOptions, 'idPrefix'>
  normalLabel: string
}) {
  const [mode, setMode] = useState<LongRainMode>('decades')
  const idPrefix = `chuva-v2-${useId().replaceAll(':', '')}`
  const decadesPlot = useMemo(
    () => (size: ChartSize) => createPctDecadeBarsPlotOptions({ ...decades, idPrefix }, size),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [idPrefix],
  )
  const yearsPlot = useMemo(
    () => (size: ChartSize) => createPctYearBarsPlotOptions({ ...years, idPrefix }, size),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [idPrefix],
  )
  const current = mode === 'decades' ? text.decades : text.years
  const description =
    mode === 'years'
      ? `${text.years.subtitle}. ${text.years.description}`
      : text.decades.description
  return (
    <ChartContainer
      caption={current.caption}
      controls={
        <ModeToggle
          label="Ver por décadas ou por anos"
          onChange={setMode}
          options={[
            { label: 'Décadas', value: 'decades' },
            { label: 'Anos', value: 'years' },
          ]}
          value={mode}
        />
      }
      description={description}
      title={text.title}
    >
      {mode === 'decades' ? (
        <p className={local.chartKey}>
          <span aria-hidden="true" className={local.dashKey} />
          {normalLabel}
        </p>
      ) : null}
      <PlotChart
        aria-description={current.ariaDescription}
        aria-label={`${text.title}: ${mode === 'decades' ? 'por décadas' : 'por anos'}`}
        minHeight={mode === 'decades' ? 330 : 380}
        options={mode === 'decades' ? decadesPlot : yearsPlot}
      />
    </ChartContainer>
  )
}

/** V4: um ano normal em Lisboa e nas capitais europeias; uma caixa junta as outras cidades portuguesas. */
export function CapitalsRainChart({
  text,
  guide,
  options,
}: {
  text: Omit<ChartText, 'ariaDescription'> & {
    source: string
    ariaDescription: { base: string; withOthers: string }
  }
  guide: {
    howToRead: string
    layers: { highlight: string; portugal: string; europe: string }
    showOthers: string
    status: { base: string; withOthers: string }
    narrowCaption: string
  }
  options: CapitalsRainOptions
}) {
  const [showOthers, setShowOthers] = useState(false)
  const plot = useMemo(
    () => (size: ChartSize) => createCapitalsRainPlotOptions(options, size, showOthers),
    [options, showOthers],
  )
  const keys = [
    { label: guide.layers.highlight, colour: chartColors.comparison, radius: 6 },
    { label: guide.layers.portugal, colour: chartColors.primary, radius: 4.5 },
    { label: guide.layers.europe, colour: chartNeutral, radius: 4.5 },
  ]
  return (
    // O contentor mede a largura: no telemóvel, as anotações de quadrante passam para a legenda.
    <div className={local.capitalsFrame}>
      <ChartContainer
        caption={
          <>
            {text.caption} <span className={local.narrowOnly}>{guide.narrowCaption} </span>
            {text.source}
          </>
        }
        description={text.description}
        title={text.title}
      >
        <p className={local.howToRead}>
          <strong>Como ler:</strong> {guide.howToRead}
        </p>
        <ul className={local.layerKey}>
          {keys.map((key) => (
            <li key={key.label}>
              <svg aria-hidden="true" height="14" viewBox="0 0 14 14" width="14">
                <circle cx="7" cy="7" fill={key.colour} r={key.radius} />
              </svg>
              {key.label}
            </li>
          ))}
        </ul>
        <PlotChart
          aria-description={
            showOthers ? text.ariaDescription.withOthers : text.ariaDescription.base
          }
          aria-label={text.title}
          minHeight={420}
          options={plot}
        />
        <ChartCheckbox
          announcement={{ checked: guide.status.withOthers, unchecked: guide.status.base }}
          checked={showOthers}
          label={guide.showOthers}
          onChange={setShowOthers}
        />
      </ChartContainer>
    </div>
  )
}

/** V5: dias de chuva por mês em seis cidades, uma linha por cidade (Porto e Faro a cor, as outras a cinzento). */
export function RainCalendarChart({
  text,
  rows,
  cityOrder,
  note,
}: {
  text: ChartText
  rows: readonly CityNormal[]
  cityOrder: readonly string[]
  note?: CalendarNote
}) {
  const plot = useMemo(
    () => (size: ChartSize) => createRainCalendarPlotOptions(rows, cityOrder, size, note),
    [rows, cityOrder, note],
  )
  return (
    <ChartContainer caption={text.caption} description={text.description} title={text.title}>
      <PlotChart
        aria-description={text.ariaDescription}
        aria-label={text.title}
        minHeight={300}
        options={plot}
      />
    </ChartContainer>
  )
}

/** V3: a tendência de cada período, com a margem de erro, todas na mesma escala. */
export function TrendWindowsChart({
  text,
  groups,
}: {
  text: ChartText
  groups: readonly TrendGroup[]
}) {
  const plot = useMemo(
    () => (size: ChartSize) => createTrendWindowsPlotOptions(groups, size),
    [groups],
  )
  const rows = groups.reduce((total, group) => total + group.trends.length + 1, 0)
  return (
    <ChartContainer caption={text.caption} description={text.description} title={text.title}>
      <ul className={local.layerKey}>
        <li>
          <svg aria-hidden="true" height="12" viewBox="0 0 12 12" width="12">
            <circle cx="6" cy="6" fill="var(--chart-primary)" r="5" />
          </svg>
          distingue-se de zero
        </li>
        <li>
          <svg aria-hidden="true" height="12" viewBox="0 0 12 12" width="12">
            <circle
              cx="6"
              cy="6"
              fill="var(--panel, #fff)"
              r="4.2"
              stroke="var(--muted)"
              strokeWidth="2"
            />
          </svg>
          não se distingue de zero
        </li>
      </ul>
      <PlotChart
        aria-description={text.ariaDescription}
        aria-label={text.title}
        minHeight={rows * 38 + 90}
        options={plot}
      />
    </ChartContainer>
  )
}

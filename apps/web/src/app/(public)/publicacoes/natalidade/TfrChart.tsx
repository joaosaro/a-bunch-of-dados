'use client'

import { useCallback, useId, useMemo, useState, type CSSProperties } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createTfrPlotOptions,
  type BirthsTfrYear,
  type YearLabel,
} from '@/lib/charts/create-births-tfr-chart'

import styles from './Natalidade.module.css'

/** O menor intervalo que o controlo deixa escolher, em anos. */
const minSpan = 10

type TfrChartProps = {
  rows: readonly BirthsTfrYear[]
  labels: readonly YearLabel[]
  replacement: number
  replacementLabel: string
  breakLabel: string
  title: string
  /** O ano em que o gráfico começa antes de se mexer no controlo. */
  focusFrom: number
  /** O que se mede; o intervalo de anos à vista é acrescentado a seguir. */
  measure: string
  ariaDescription: string
  caption: string
}

/**
 * V2: o ISF do INE por ano, com a linha dos 2,1 e a quebra de série marcada. Abre nos anos recentes; o controlo por
 * baixo muda o primeiro e o último ano à vista.
 */
export function TfrChart(props: TfrChartProps) {
  const { rows, labels, replacement, replacementLabel, breakLabel, focusFrom } = props
  const first = rows[0]!.year
  const last = rows.at(-1)!.year
  const [[from, to], setRange] = useState<[number, number]>([focusFrom, last])
  const sliderId = useId()
  // As etiquetas de anos fora do intervalo são ignoradas pelo gráfico.
  const visible = useMemo(
    () => rows.filter((row) => row.year >= from && row.year <= to),
    [rows, from, to],
  )
  const position = (year: number) => `${((year - first) / (last - first)) * 100}%`
  const options = useCallback(
    ({ width }: { width: number }) =>
      createTfrPlotOptions(
        visible,
        { width },
        { labels, replacement, replacementLabel, breakLabel },
      ),
    [visible, labels, replacement, replacementLabel, breakLabel],
  )

  return (
    <ChartContainer
      caption={props.caption}
      description={`${props.measure}, ${from}–${to}.`}
      title={props.title}
    >
      <PlotChart
        aria-description={props.ariaDescription}
        aria-label={props.title}
        minHeight={260}
        options={options}
      />
      <div aria-labelledby={`${sliderId}-label`} className={styles.rangeControl} role="group">
        <p id={`${sliderId}-label`}>
          De <strong>{from}</strong> a <strong>{to}</strong>. Arrasta as duas pontas para mudar o
          intervalo.
        </p>
        {/* Dois controlos nativos sobrepostos: a barra preenchida são os anos à vista. */}
        <div
          className={styles.rangeSlider}
          style={{ '--from': position(from), '--to': position(to) } as CSSProperties}
        >
          <input
            aria-label="Primeiro ano do gráfico"
            max={last}
            min={first}
            onChange={(event) => setRange([Math.min(Number(event.target.value), to - minSpan), to])}
            step={1}
            type="range"
            value={from}
          />
          <input
            aria-label="Último ano do gráfico"
            max={last}
            min={first}
            onChange={(event) =>
              setRange([from, Math.max(Number(event.target.value), from + minSpan)])
            }
            step={1}
            type="range"
            value={to}
          />
        </div>
        <div aria-hidden="true" className={styles.rangeEnds}>
          <span>{first}</span>
          <span>{last}</span>
        </div>
      </div>
    </ChartContainer>
  )
}

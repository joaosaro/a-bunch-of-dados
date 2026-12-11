// Presentational blocks for the "Data visualisation" docs pages. They draw from the chart theme and patterns the
// articles use (lib/charts), never from literal colours, so the docs show what the site really draws.
import '@/app/tokens.css'

import { useEffect, useRef, useState } from 'react'

import { temperatureColors } from '@/lib/charts/create-warming-by-month-chart'
import { createPatternDefs, patternFill, type PatternSpec } from '@/lib/charts/patterns'
import {
  blueRamp,
  blueSteps,
  blueStepsText,
  chartBlue,
  chartColors,
  chartGold,
  changeColors,
  placeColors,
  placeDash,
  yearColorStops,
} from '@/lib/charts/theme'
import { yearColor } from '@/lib/charts/year-color'

import { ChartContainer } from '../ChartContainer'

import styles from './DataVizBlocks.module.css'

type Swatch = { name: string; colour: string; use: string }

/** The six chart roles. Their values are CSS variables set by ChartContainer, so every chart sits inside one. */
const roles: Swatch[] = [
  {
    name: 'primary',
    colour: chartColors.primary,
    use: 'The subject of the chart: the main series.',
  },
  {
    name: 'comparison',
    colour: chartColors.comparison,
    use: 'The outlier or the series to compare with. One per chart.',
  },
  {
    name: 'highlight',
    colour: chartColors.highlight,
    use: 'A soft accent: a band, a period, a selected bar.',
  },
  { name: 'muted', colour: chartColors.muted, use: 'Context series, secondary labels, notes.' },
  { name: 'grid', colour: chartColors.grid, use: 'Grid lines and dividers only.' },
  { name: 'text', colour: chartColors.text, use: 'Labels, values and reference lines.' },
]

/** Reads the colour a swatch really resolves to (CSS variables included), as hex. */
function useResolvedColour() {
  const ref = useRef<HTMLSpanElement>(null)
  const [hex, setHex] = useState('')
  useEffect(() => {
    if (!ref.current) {
      return
    }
    const rgb = getComputedStyle(ref.current).backgroundColor.match(/\d+/g)
    if (rgb) {
      setHex(
        `#${rgb
          .slice(0, 3)
          .map((part) => Number(part).toString(16).padStart(2, '0'))
          .join('')}`,
      )
    }
  }, [])
  return [ref, hex] as const
}

function SwatchRow({ name, colour, use }: Swatch) {
  const [ref, hex] = useResolvedColour()
  return (
    <tr>
      <td>
        <span aria-hidden="true" className={styles.chip} ref={ref} style={{ background: colour }} />
        <code>{name}</code>
      </td>
      <td>
        <code>{colour.startsWith('var(') ? colour.slice(4, -1) : colour}</code>
        {hex && colour.startsWith('var(') ? <span className={styles.muted}> = {hex}</span> : null}
      </td>
      <td>{use}</td>
    </tr>
  )
}

function SwatchTable({ caption, swatches }: { caption: string; swatches: Swatch[] }) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption className={styles.caption}>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Value</th>
            <th scope="col">Use</th>
          </tr>
        </thead>
        <tbody>
          {swatches.map((swatch) => (
            <SwatchRow key={swatch.name} {...swatch} />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function ChartRoles() {
  return (
    <ChartContainer>
      <SwatchTable
        caption="chartColors in lib/charts/theme.ts. Values come from ChartContainer, which maps them to brand colours."
        swatches={roles}
      />
    </ChartContainer>
  )
}

export function ChartPalettes() {
  return (
    <ChartContainer>
      <SwatchTable
        caption="Up and down (changeColors). The direction is also written as + or −, never colour alone."
        swatches={[
          { name: 'up', colour: changeColors.up, use: 'Rises: prices, rents, temperatures.' },
          { name: 'down', colour: changeColors.down, use: 'Falls.' },
        ]}
      />
      <SwatchTable
        caption="Places (placeColors). Portugal is the reference: dark ink and a dashed line, never colour alone."
        swatches={Object.entries(placeColors).map(([place, colour]) => ({
          name: place,
          colour,
          use: placeDash[place as keyof typeof placeDash]
            ? `Dashed line (${placeDash[place as keyof typeof placeDash]}).`
            : 'Solid line, labelled at its end.',
        }))}
      />
      <SwatchTable
        caption="Maximum and minimum temperatures (temperatureColors). The minimums are also hatched."
        swatches={[
          { name: 'tmax', colour: temperatureColors.tmax, use: 'Daily maximums: solid.' },
          { name: 'tmin', colour: temperatureColors.tmin, use: 'Daily minimums: hatched.' },
        ]}
      />
      <SwatchTable
        caption="Extra series colours, for when the primary/comparison pair is not enough."
        swatches={[
          { name: 'chartBlue', colour: chartBlue, use: 'A third series; "down" in changes.' },
          { name: 'chartGold', colour: chartGold, use: 'A fourth series. Never for text.' },
        ]}
      />
    </ChartContainer>
  )
}

/** The four-step ordinal blue ramp, low to high. */
export function BlueRamp() {
  return (
    <ChartContainer>
      <div className={styles.ramp} role="img" aria-label="Blue ramp in four steps, light to dark">
        {blueRamp.map((colour, index) => (
          <span className={styles.rampStep} key={colour} style={{ background: colour }}>
            <code className={index === 0 ? styles.onLight : styles.onDark}>{colour}</code>
          </span>
        ))}
      </div>
    </ChartContainer>
  )
}

/** The five-step blue ramp for heatmaps with values written in the cells, low to high. */
export function BlueSteps() {
  return (
    <ChartContainer>
      <div className={styles.ramp} role="img" aria-label="Blue ramp in five steps, light to dark">
        {blueSteps.map((colour, index) => (
          <span className={styles.rampStep} key={colour} style={{ background: colour }}>
            <code style={{ color: blueStepsText[index] }}>{colour}</code>
          </span>
        ))}
      </div>
    </ChartContainer>
  )
}

/** Colour by year, as the climate spiral uses it: cold past, warm present. */
export function YearGradient() {
  const first = yearColorStops[0][0]
  const last = yearColorStops.at(-1)![0]
  const years = Array.from({ length: last - first + 1 }, (_, index) => first + index)
  return (
    <ChartContainer>
      <div
        className={styles.gradient}
        role="img"
        aria-label={`Colour by year, from dark blue in ${first} to coral in ${last}`}
      >
        {years.map((year) => (
          <span key={year} style={{ background: yearColor(yearColorStops, year) }} />
        ))}
      </div>
      <div className={styles.gradientLabels}>
        {yearColorStops.map(([year, colour]) => (
          <span key={year}>
            {year} <code>{colour}</code>
          </span>
        ))}
      </div>
    </ChartContainer>
  )
}

const patternExamples: Array<PatternSpec & { label: string }> = [
  { id: 'docs-solid', kind: 'solid', color: chartColors.primary, label: 'Solid' },
  { id: 'docs-hatch', kind: 'hatch', color: chartColors.comparison, label: 'Hatch' },
  { id: 'docs-dots', kind: 'dots', color: chartColors.muted, label: 'Dots' },
]

/** The three fills from lib/charts/patterns.ts, drawn with the same function the charts use. */
export function FillPatterns() {
  const ref = useRef<SVGSVGElement>(null)
  useEffect(() => {
    const svg = ref.current
    if (!svg) {
      return
    }
    const defs = createPatternDefs(svg.ownerDocument, patternExamples)
    svg.prepend(defs)
    return () => defs.remove()
  }, [])
  const size = 96
  const gap = 32
  return (
    <ChartContainer>
      <svg
        aria-label="Three fills: solid blue, hatched coral and dotted grey"
        className={styles.patterns}
        ref={ref}
        role="img"
        viewBox={`0 0 ${patternExamples.length * (size + gap)} ${size + 28}`}
      >
        {patternExamples.map((pattern, index) => (
          <g key={pattern.id} transform={`translate(${index * (size + gap)}, 0)`}>
            <rect
              height={size}
              rx={4}
              style={{ fill: patternFill(pattern.id), stroke: pattern.color }}
              width={size}
            />
            <text style={{ fill: chartColors.text }} x={0} y={size + 20}>
              {pattern.label}
            </text>
          </g>
        ))}
      </svg>
    </ChartContainer>
  )
}

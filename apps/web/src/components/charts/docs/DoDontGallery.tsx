// "Do" and "don't" drawings for the docs pages. Data is made up; the "don't" side breaks one rule on purpose.
import '@/app/tokens.css'

import { arc, pie } from 'd3'
import type { ReactNode } from 'react'

import { temperatureColors } from '@/lib/charts/create-warming-by-month-chart'
import { chartBlue, chartColors, chartGold, placeColors } from '@/lib/charts/theme'

import { ChartContainer } from '../ChartContainer'

import { Thumb } from './Thumb'

import styles from './DocsGallery.module.css'

const { primary: P, comparison: C, muted: M, grid: G, text: T } = chartColors

const W = 160
const H = 96

/** Off-brand red and green, only to show a pair that colour-blind readers can't tell apart. */
const badRed = '#c0504d'
const badGreen = '#8aa64a'

const Base = () => <line stroke={G} x1={8} x2={W - 8} y1={H - 10} y2={H - 10} />

const lisboa = '10,70 37,62 64,50 91,40 118,24'
const portugal = '10,74 37,70 64,64 91,58 118,50'

const slices = (values: number[], inner: number) => {
  const shape = arc<{ startAngle: number; endAngle: number }>().innerRadius(inner).outerRadius(36)
  return pie<number>()
    .sort(null)(values)
    .map((slice) => shape(slice) ?? '')
}

type Pair = {
  rule: string
  do: { drawing: ReactNode; label: string; why: string }
  dont: { drawing: ReactNode; label: string; why: string }
}

const pairs: Pair[] = [
  {
    rule: 'Label the data where it is',
    do: {
      label: 'Two lines, each named at its end: Lisboa solid, Portugal dashed',
      why: 'The names sit at the end of each line. Portugal also has a dash, not only a colour.',
      drawing: (
        <>
          <Base />
          <polyline fill="none" points={lisboa} stroke={placeColors.Lisboa} strokeWidth={2} />
          <polyline
            fill="none"
            points={portugal}
            stroke={placeColors.Portugal}
            strokeDasharray="6,4"
            strokeWidth={2}
          />
          <text fill={T} fontSize={8} x={122} y={27}>
            Lisboa
          </text>
          <text fill={T} fontSize={8} x={122} y={53}>
            Portugal
          </text>
        </>
      ),
    },
    dont: {
      label: 'Two lines with a legend box in the corner',
      why: 'The reader goes back and forth between the legend and the lines.',
      drawing: (
        <>
          <Base />
          <polyline fill="none" points={lisboa} stroke={placeColors.Lisboa} strokeWidth={2} />
          <polyline fill="none" points={portugal} stroke={chartBlue} strokeWidth={2} />
          <rect fill="white" height={28} stroke={G} width={50} x={12} y={8} />
          <rect fill={placeColors.Lisboa} height={4} width={8} x={16} y={15} />
          <text fill={M} fontSize={7} x={28} y={19}>
            Lisboa
          </text>
          <rect fill={chartBlue} height={4} width={8} x={16} y={26} />
          <text fill={M} fontSize={7} x={28} y={30}>
            Portugal
          </text>
        </>
      ),
    },
  },
  {
    rule: 'One strong colour, grey for the rest',
    do: {
      label: 'Five bars in grey, one in coral',
      why: 'The eye goes straight to the one that matters.',
      drawing: (
        <>
          <Base />
          {[40, 52, 30, 66, 46].map((h, i) => (
            <rect
              fill={i === 3 ? C : M}
              height={h}
              key={i}
              width={18}
              x={16 + i * 27}
              y={H - 10 - h}
            />
          ))}
        </>
      ),
    },
    dont: {
      label: 'Five bars in five different colours',
      why: 'Every bar shouts, so none stands out, and the colours mean nothing.',
      drawing: (
        <>
          <Base />
          {[40, 52, 30, 66, 46].map((h, i) => (
            <rect
              fill={[P, C, chartGold, temperatureColors.tmin, chartBlue][i]}
              height={h}
              key={i}
              width={18}
              x={16 + i * 27}
              y={H - 10 - h}
            />
          ))}
        </>
      ),
    },
  },
  {
    rule: 'Never colour alone',
    do: {
      label: 'Two series: solid blue and hatched coral, each labelled',
      why: 'A hatch and a label tell the series apart for everyone, also in black and white.',
      drawing: (
        <Thumb height={H} patterns={[{ kind: 'hatch', color: C }]} width={W}>
          {(fill) => (
            <>
              <Base />
              {[30, 44, 38].map((h, i) => (
                <g key={i}>
                  <rect fill={P} height={h} width={16} x={22 + i * 44} y={H - 10 - h} />
                  <rect
                    fill={fill(0)}
                    height={h + 12}
                    stroke={C}
                    strokeWidth={0.6}
                    width={16}
                    x={40 + i * 44}
                    y={H - 22 - h}
                  />
                </g>
              ))}
              <text fill={T} fontSize={8} x={22} y={12}>
                ■ Before
              </text>
              <text fill={T} fontSize={8} x={70} y={12}>
                ▨ After
              </text>
            </>
          )}
        </Thumb>
      ),
    },
    dont: {
      label: 'Two series in red and green only',
      why: 'About 1 in 12 men cannot tell this red from this green.',
      drawing: (
        <>
          <Base />
          {[30, 44, 38].map((h, i) => (
            <g key={i}>
              <rect fill={badRed} height={h} width={16} x={22 + i * 44} y={H - 10 - h} />
              <rect fill={badGreen} height={h + 12} width={16} x={40 + i * 44} y={H - 22 - h} />
            </g>
          ))}
        </>
      ),
    },
  },
  {
    rule: 'The title says the conclusion',
    do: {
      label: 'Chart titled "Nights warmed more than days"',
      why: 'Someone who only looks at the chart still gets the point.',
      drawing: (
        <>
          <text fill={T} fontSize={8.5} fontWeight={700} x={8} y={14}>
            Nights warmed more than days
          </text>
          <Base />
          <rect fill={temperatureColors.tmax} height={30} width={30} x={40} y={H - 40} />
          <rect fill={temperatureColors.tmin} height={50} width={30} x={90} y={H - 60} />
        </>
      ),
    },
    dont: {
      label: 'Chart titled "Minimum and maximum temperature"',
      why: 'The title names the variables and leaves the reader to find the point.',
      drawing: (
        <>
          <text fill={T} fontSize={8.5} fontWeight={700} x={8} y={14}>
            Minimum and maximum temperature
          </text>
          <Base />
          <rect fill={temperatureColors.tmax} height={30} width={30} x={40} y={H - 40} />
          <rect fill={temperatureColors.tmin} height={50} width={30} x={90} y={H - 60} />
        </>
      ),
    },
  },
  {
    rule: 'Fit a 360 px phone',
    do: {
      label: 'Month axis with short labels: Jan, Apr, Jul, Oct',
      why: 'Fewer, shorter labels on narrow screens.',
      drawing: (
        <>
          <Base />
          <polyline
            fill="none"
            points="10,70 40,52 70,30 100,26 130,48 150,68"
            stroke={P}
            strokeWidth={2}
          />
          {['Jan', 'Apr', 'Jul', 'Oct'].map((month, i) => (
            <text fill={M} fontSize={8} key={month} textAnchor="middle" x={14 + i * 40} y={H - 1}>
              {month}
            </text>
          ))}
        </>
      ),
    },
    dont: {
      label: 'Month axis with long labels that overlap',
      why: 'Desktop labels squeezed into a phone run into each other.',
      drawing: (
        <>
          <Base />
          <polyline
            fill="none"
            points="10,70 40,52 70,30 100,26 130,48 150,68"
            stroke={P}
            strokeWidth={2}
          />
          {['January', 'February', 'March', 'April', 'May', 'June'].map((month, i) => (
            <text fill={M} fontSize={8} key={month} x={6 + i * 25} y={H - 1}>
              {month}
            </text>
          ))}
        </>
      ),
    },
  },
  {
    rule: 'Three slices at most',
    do: {
      label: 'Donut with three slices',
      why: 'Three shares are easy to compare. For more, use bars or a waffle.',
      drawing: (
        <g transform={`translate(${W / 2}, ${H / 2})`}>
          {slices([55, 30, 15], 20).map((d, i) => (
            <path d={d} fill={[P, C, M][i]} key={i} stroke="white" />
          ))}
        </g>
      ),
    },
    dont: {
      label: 'Pie with eight slices',
      why: 'Nobody can rank eight similar angles.',
      drawing: (
        <g transform={`translate(${W / 2}, ${H / 2})`}>
          {slices([18, 16, 15, 13, 12, 10, 9, 7], 0).map((d, i) => (
            <path
              d={d}
              fill={[P, C, M, chartGold, chartBlue, temperatureColors.tmin, G, T][i]}
              key={i}
              stroke="white"
            />
          ))}
        </g>
      ),
    },
  },
]

function Side({ kind, side }: { kind: 'do' | 'dont'; side: Pair['do'] }) {
  // A drawing that is already a Thumb (it needs fill patterns) is used as it is.
  const isThumb = (side.drawing as { type?: unknown })?.type === Thumb
  return (
    <div className={`${styles.side} ${kind === 'do' ? styles.do : styles.dont}`}>
      <p className={styles.verdict}>{kind === 'do' ? '✓ Do' : '✗ Don’t'}</p>
      <div className={styles.drawing}>
        {isThumb ? (
          <div aria-label={side.label} role="img">
            {side.drawing}
          </div>
        ) : (
          <Thumb height={H} label={side.label} width={W}>
            {() => side.drawing}
          </Thumb>
        )}
      </div>
      <p className={styles.why}>{side.why}</p>
    </div>
  )
}

export function DoDontGallery() {
  return (
    <ChartContainer>
      <ul className={styles.pairs}>
        {pairs.map((pair) => (
          <li className={styles.pair} key={pair.rule}>
            <h3 className={styles.rule}>{pair.rule}</h3>
            <div className={styles.sides}>
              <Side kind="do" side={pair.do} />
              <Side kind="dont" side={pair.dont} />
            </div>
          </li>
        ))}
      </ul>
    </ChartContainer>
  )
}

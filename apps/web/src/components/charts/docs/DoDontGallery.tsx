// "Do" and "don't" drawings for the docs pages. Data is made up; the "don't" side breaks one rule on purpose.
import '@/app/tokens.css'

import { arc, max, median, min, pie, range } from 'd3'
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

type Point = readonly [number, number]
const toPoints = (points: ReadonlyArray<Point>) => points.map(([x, y]) => `${x},${y}`).join(' ')

/** Twenty made-up series that all rise, with their spread, for the range pair. */
const spaghetti = range(20).map((k) =>
  range(12).map((i): Point => [
    10 + i * 10,
    78 - i * (2.4 + k * 0.22) + 4 * Math.sin(i * 0.9 + k * 1.7),
  ]),
)
const xs = range(12).map((i) => 10 + i * 10)
const spreadAt = (f: (ys: number[]) => number | undefined) =>
  xs.map((x, i): Point => [x, f(spaghetti.map((line) => line[i][1])) ?? 0])
const top = spreadAt((ys) => min(ys))
const middle = spreadAt((ys) => median(ys))
const bottom = spreadAt((ys) => max(ys))

/** Height, from the top of the box, at the start and end of each small line. */
const slopes = { up: [0.8, 0.2], down: [0.2, 0.8], flat: [0.5, 0.5] } as const

/** A small line that rises, falls or stays flat, inside the box at (x, y). */
const mini = (shape: 'up' | 'down' | 'flat', x: number, y: number, w: number, h: number) =>
  toPoints(
    range(8).map((i): Point => {
      const t = i / 7
      const [start, end] = slopes[shape]
      const level = start + (end - start) * t
      return [x + t * w, y + h * (level + 0.06 * Math.sin(i * 2.1))]
    }),
  )

/** Real path against a straight plan, for the gap pair. */
const actual = range(12).map((i): Point => [10 + i * 10, 80 - i * 3.6 + 3 * Math.sin(i * 1.3)])
const plan: Point[] = [
  [10, 80],
  [120, 14],
]
const lastActual = actual[actual.length - 1]

/** Monthly values for five years whose peak comes earlier each year, for the seasons pair. */
const season = (year: number, month: number) =>
  74 - 50 * Math.exp(-((month - (8 - year * 0.7)) ** 2) / 4)
const years = range(5)
const foldedYear = (year: number) =>
  toPoints(range(12).map((m): Point => [10 + m * 10, season(year, m)]))
const longSeries = toPoints(
  years.flatMap((year) =>
    range(12).map((m): Point => [8 + (year * 12 + m) * 2.45, season(year, m)]),
  ),
)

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
  {
    rule: 'Show the range, not every line',
    do: {
      label:
        'A light band from lowest to highest, a solid median line, labelled max, median and min',
      why: 'The band shows the spread and the line shows what is typical. All the lines stay a toggle away.',
      drawing: (
        <>
          <Base />
          <polygon
            fill={C}
            fillOpacity={0.18}
            points={toPoints([...top, ...[...bottom].reverse()])}
          />
          <polyline fill="none" points={toPoints(middle)} stroke={C} strokeWidth={2.2} />
          {(
            [
              ['max', top],
              ['median', middle],
              ['min', bottom],
            ] as const
          ).map(([name, line]) => (
            <text fill={T} fontSize={7} key={name} x={124} y={line[line.length - 1][1] + 2.5}>
              {name}
            </text>
          ))}
        </>
      ),
    },
    dont: {
      label: 'Twenty grey lines tangled together',
      why: 'Spaghetti: the reader sees a mess and cannot tell what is normal or how far it spreads.',
      drawing: (
        <>
          <Base />
          {spaghetti.map((line, k) => (
            <polyline
              fill="none"
              key={k}
              points={toPoints(line)}
              stroke={M}
              strokeOpacity={0.6}
              strokeWidth={0.8}
            />
          ))}
        </>
      ),
    },
  },
  {
    rule: 'Group series by pattern',
    do: {
      label: 'Six small lines in three labelled columns: rising, falling, steady',
      why: 'The grouping is the finding. The reader no longer has to sort six charts in their head.',
      drawing: (
        <>
          {(
            [
              ['Rising', 'up', P],
              ['Falling', 'down', C],
              ['Steady', 'flat', M],
            ] as const
          ).map(([name, shape, colour], c) => (
            <g key={name}>
              <rect fill="none" height={86} rx={3} stroke={G} width={48} x={5 + c * 51} y={5} />
              <text
                fill={T}
                fontSize={7.5}
                fontWeight={700}
                textAnchor="middle"
                x={29 + c * 51}
                y={15}
              >
                {name}
              </text>
              {[22, 56].map((y) => (
                <polyline
                  fill="none"
                  key={y}
                  points={mini(shape, 11 + c * 51, y, 36, 28)}
                  stroke={colour}
                  strokeWidth={1.6}
                />
              ))}
            </g>
          ))}
        </>
      ),
    },
    dont: {
      label: 'Six small lines in a grid, in no particular order',
      why: 'The patterns are there, but the reader has to find and sort them alone.',
      drawing: (
        <>
          {(['down', 'flat', 'up', 'up', 'down', 'flat'] as const).map((shape, i) => (
            <polyline
              fill="none"
              key={i}
              points={mini(shape, 10 + (i % 3) * 51, 8 + Math.floor(i / 3) * 44, 40, 34)}
              stroke={P}
              strokeWidth={1.6}
            />
          ))}
        </>
      ),
    },
  },
  {
    rule: 'Show the gap to the reference',
    do: {
      label: 'A dashed target line, the gap to the real line shaded and labelled −37%',
      why: 'The question was how far off we are. The shaded gap and its number answer it.',
      drawing: (
        <>
          <Base />
          <polygon fill={C} fillOpacity={0.18} points={toPoints([...actual, plan[1]])} />
          <polyline
            fill="none"
            points={toPoints(plan)}
            stroke={T}
            strokeDasharray="4,3"
            strokeWidth={1.4}
          />
          <polyline fill="none" points={toPoints(actual)} stroke={T} strokeWidth={2} />
          <text fill={T} fontSize={7} x={52} y={40}>
            Target
          </text>
          <line stroke={C} strokeWidth={1.2} x1={128} x2={128} y1={plan[1][1]} y2={lastActual[1]} />
          <text
            fill={C}
            fontSize={8}
            fontWeight={700}
            x={132}
            y={(plan[1][1] + lastActual[1]) / 2 + 3}
          >
            −37%
          </text>
        </>
      ),
    },
    dont: {
      label: 'The same line alone, with no target',
      why: 'It looks like healthy growth. Without the reference, the shortfall is invisible.',
      drawing: (
        <>
          <Base />
          <polyline fill="none" points={toPoints(actual)} stroke={T} strokeWidth={2} />
        </>
      ),
    },
  },
  {
    rule: 'Fold the years to compare seasons',
    do: {
      label:
        'Five years laid over one January to December cycle; middle years grey, first and last named',
      why: 'On one cycle the peak visibly moves earlier, year after year.',
      drawing: (
        <>
          <Base />
          {years.slice(1, -1).map((year) => (
            <polyline fill="none" key={year} points={foldedYear(year)} stroke={M} strokeWidth={1} />
          ))}
          <polyline fill="none" points={foldedYear(0)} stroke={chartBlue} strokeWidth={2} />
          <polyline fill="none" points={foldedYear(4)} stroke={chartGold} strokeWidth={2} />
          <text fill={chartBlue} fontSize={7.5} fontWeight={700} x={104} y={20}>
            2021
          </text>
          <text fill={chartGold} fontSize={7.5} fontWeight={700} x={30} y={30}>
            2025
          </text>
          {['Jan', 'Jul', 'Dec'].map((month, i) => (
            <text fill={M} fontSize={7} key={month} textAnchor="middle" x={10 + i * 55} y={H - 1}>
              {month}
            </text>
          ))}
        </>
      ),
    },
    dont: {
      label: 'Five years in a row on one long time axis',
      why: 'Five similar peaks. A shift of a month or two between them is impossible to see.',
      drawing: (
        <>
          <Base />
          <polyline fill="none" points={longSeries} stroke={P} strokeWidth={1.6} />
        </>
      ),
    },
  },
  {
    rule: 'Bars start at zero',
    do: {
      label: 'Two bars on an axis from zero: 92 and 100, almost the same height',
      why: 'A bar’s length is its value. From zero, a gap of 8% looks like 8%.',
      drawing: (
        <>
          <Base />
          {[92, 100].map((value, i) => (
            <g key={value}>
              <rect
                fill={i ? C : M}
                height={value * 0.7}
                width={28}
                x={50 + i * 44}
                y={H - 10 - value * 0.7}
              />
              <text
                fill={T}
                fontSize={7}
                textAnchor="middle"
                x={64 + i * 44}
                y={H - 13 - value * 0.7}
              >
                {value}
              </text>
            </g>
          ))}
          <text fill={M} fontSize={7} textAnchor="end" x={42} y={H - 13}>
            0
          </text>
        </>
      ),
    },
    dont: {
      label: 'The same two bars on an axis starting at 90: one looks five times taller',
      why: 'Cutting the axis turns a small gap into a huge one. Lines may zoom in, with a note; bars never.',
      drawing: (
        <>
          <Base />
          {[92, 100].map((value, i) => (
            <g key={value}>
              <rect
                fill={i ? C : M}
                height={(value - 90) * 7}
                width={28}
                x={50 + i * 44}
                y={H - 10 - (value - 90) * 7}
              />
              <text
                fill={T}
                fontSize={7}
                textAnchor="middle"
                x={64 + i * 44}
                y={H - 13 - (value - 90) * 7}
              >
                {value}
              </text>
            </g>
          ))}
          <text fill={M} fontSize={7} textAnchor="end" x={42} y={H - 13}>
            90
          </text>
        </>
      ),
    },
  },
  {
    rule: 'One scale, not two axes',
    do: {
      label: 'Rents and wages as an index, both starting at 100, each named at its end',
      why: 'Same scale, same start: the gap between the lines is real.',
      drawing: (
        <>
          <Base />
          <line stroke={G} strokeDasharray="3,2" x1={10} x2={120} y1={70} y2={70} />
          <text fill={M} fontSize={6.5} x={12} y={80}>
            2015 = 100
          </text>
          <polyline
            fill="none"
            points="10,70 37,62 64,50 91,38 118,22"
            stroke={C}
            strokeWidth={2}
          />
          <polyline
            fill="none"
            points="10,70 37,68 64,64 91,61 118,57"
            stroke={P}
            strokeDasharray="5,3"
            strokeWidth={2}
          />
          <text fill={T} fontSize={7.5} x={122} y={25}>
            Rents
          </text>
          <text fill={T} fontSize={7.5} x={122} y={60}>
            Wages
          </text>
        </>
      ),
    },
    dont: {
      label: 'Rents and wages with a left axis and a right axis in different units',
      why: 'Each axis is chosen freely, so the lines can be made to cross or meet anywhere.',
      drawing: (
        <>
          <Base />
          <line stroke={C} x1={14} x2={14} y1={8} y2={H - 10} />
          <line stroke={P} x1={W - 14} x2={W - 14} y1={8} y2={H - 10} />
          {['900', '500', '100'].map((tick, i) => (
            <text fill={C} fontSize={6.5} key={tick} textAnchor="end" x={12} y={12 + i * 34}>
              {tick}
            </text>
          ))}
          {['50', '25', '0'].map((tick, i) => (
            <text fill={P} fontSize={6.5} key={tick} x={W - 12} y={12 + i * 34}>
              {tick}
            </text>
          ))}
          <polyline
            fill="none"
            points="16,70 50,62 84,50 118,38 144,22"
            stroke={C}
            strokeWidth={2}
          />
          <polyline
            fill="none"
            points="16,30 50,40 84,48 118,52 144,58"
            stroke={P}
            strokeWidth={2}
          />
        </>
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

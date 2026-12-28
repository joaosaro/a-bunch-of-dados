// Mini drawings of the chart types the site has, for the "Chart types" docs page. Data is made up and only shows the
// shape of each chart; colours come from the chart theme.
import '@/app/tokens.css'

import { arc, pie } from 'd3'
import type { ReactNode } from 'react'

import { temperatureColors } from '@/lib/charts/create-warming-by-month-chart'
import {
  blueSteps,
  blueStepsText,
  chartColors,
  changeColors,
  yearColorStops,
} from '@/lib/charts/theme'
import { yearColor } from '@/lib/charts/year-color'

import { ChartContainer } from '../ChartContainer'

import { Thumb } from './Thumb'

import styles from './DocsGallery.module.css'

const { primary: P, comparison: C, highlight: H, muted: M, grid: G, text: T } = chartColors

const Base = () => <line stroke={G} x1={6} x2={114} y1={64} y2={64} />

const points = (values: number[], x0 = 8, x1 = 112) =>
  values.map((y, i) => `${x0 + (i * (x1 - x0)) / (values.length - 1)},${y}`).join(' ')

type ChartType = {
  name: string
  use: string
  code: string
  articles: string
  drawing: ReactNode
}

const spiralSegments = (() => {
  const years = 6
  const segments: Array<{ d: string; colour: string }> = []
  const at = (step: number) => {
    const angle = (step / 12) * 2 * Math.PI - Math.PI / 2
    const r = 6 + step * 0.42
    return [60 + r * Math.cos(angle), 36 + r * Math.sin(angle)] as const
  }
  const first = yearColorStops[0][0]
  const last = yearColorStops.at(-1)![0]
  for (let step = 0; step < years * 12; step += 1) {
    const [xa, ya] = at(step)
    const [xb, yb] = at(step + 1)
    const year = first + ((last - first) * step) / (years * 12)
    segments.push({ d: `M${xa},${ya}L${xb},${yb}`, colour: yearColor(yearColorStops, year) })
  }
  return segments
})()

/** Bars against a reference: two years in the series colour, the rest grey. */
const barFill = (i: number) => ([3, 6].includes(i) ? P : M)

/** Waffle cells: 12 coral, 18 blue, the rest empty. */
const waffleFill = (i: number) => {
  if (i < 12) {
    return C
  }
  return i < 30 ? P : G
}

const donutSlices = (() => {
  const shape = arc<{ startAngle: number; endAngle: number }>().innerRadius(16).outerRadius(28)
  return pie<number>()
    .sort(null)([55, 30, 15])
    .map((slice, i) => ({ d: shape(slice) ?? '', colour: [P, C, M][i]! }))
})()

const groups: Array<{ title: string; types: ChartType[] }> = [
  {
    title: 'Change over time',
    types: [
      {
        name: 'Line chart',
        use: 'One or a few series over years.',
        code: 'create-wage-trends-chart',
        articles: 'salario-minimo-mediana-media',
        drawing: (
          <Thumb>
            {() => (
              <>
                <Base />
                <polyline
                  fill="none"
                  points={points([56, 50, 52, 40, 42, 28, 18])}
                  stroke={P}
                  strokeWidth={2}
                />
              </>
            )}
          </Thumb>
        ),
      },
      {
        name: 'Indexed line (base = 100)',
        use: 'Growth of series with different units.',
        code: 'create-percentile-trends-chart',
        articles: 'percentis-salarios-rendimento',
        drawing: (
          <Thumb>
            {() => (
              <>
                <line stroke={M} strokeDasharray="3,3" x1={8} x2={112} y1={40} y2={40} />
                <text fill={M} fontSize={7} x={8} y={36}>
                  100
                </text>
                <polyline
                  fill="none"
                  points={points([40, 36, 30, 26, 20, 14])}
                  stroke={P}
                  strokeWidth={2}
                />
                <polyline
                  fill="none"
                  points={points([40, 42, 44, 47, 50, 54])}
                  stroke={C}
                  strokeWidth={2}
                />
              </>
            )}
          </Thumb>
        ),
      },
      {
        name: 'Line with bands',
        use: 'A series with periods marked behind it.',
        code: 'create-long-price-index-chart',
        articles: 'preco-das-casas, cabaz-inflacao',
        drawing: (
          <Thumb>
            {() => (
              <>
                <rect fill={H} height={56} opacity={0.35} width={26} x={44} y={8} />
                <Base />
                <polyline
                  fill="none"
                  points={points([40, 34, 30, 46, 52, 36, 20])}
                  stroke={P}
                  strokeWidth={2}
                />
              </>
            )}
          </Thumb>
        ),
      },
      {
        name: 'Annual cycle',
        use: 'The shape of a typical year, month by month.',
        code: 'create-annual-cycle-chart',
        articles: 'temperatura-portugal',
        drawing: (
          <Thumb>
            {() => (
              <>
                <Base />
                <path
                  d="M8,34 Q60,-2 112,34"
                  fill="none"
                  stroke={temperatureColors.tmax}
                  strokeWidth={2}
                />
                <path d="M8,44 Q60,14 112,44" fill="none" stroke={T} strokeWidth={1.5} />
                <path
                  d="M8,56 Q60,30 112,56"
                  fill="none"
                  stroke={temperatureColors.tmin}
                  strokeWidth={2}
                />
              </>
            )}
          </Thumb>
        ),
      },
      {
        name: 'Climate spiral (3D)',
        use: 'Many years of a monthly series: one turn per year, colour by year.',
        code: 'create-year-spiral-chart',
        articles: 'temperatura-portugal',
        drawing: (
          <Thumb>
            {() =>
              spiralSegments.map((segment, i) => (
                <path d={segment.d} key={i} stroke={segment.colour} strokeWidth={1.6} />
              ))
            }
          </Thumb>
        ),
      },
      {
        name: 'Bars against a reference',
        use: 'One value per year from zero, with a dashed reference (the normal, a period mean). The years the story is about in colour, the rest grey; provisional years hatched.',
        code: 'create-annual-rain-chart',
        articles: 'chuva-portugal',
        drawing: (
          <Thumb patterns={[{ kind: 'hatch', color: M }]}>
            {(fill) => (
              <>
                <Base />
                {[40, 30, 52, 22, 44, 36, 26, 48, 34, 38].map((h, i) => (
                  <rect
                    fill={i >= 8 ? fill(0) : barFill(i)}
                    height={h}
                    key={i}
                    stroke={i >= 8 ? M : undefined}
                    width={7}
                    x={10 + i * 10.5}
                    y={64 - h}
                  />
                ))}
                <line stroke={T} strokeDasharray="4,3" x1={6} x2={114} y1={28} y2={28} />
              </>
            )}
          </Thumb>
        ),
      },
    ],
  },
  {
    title: 'Compare categories',
    types: [
      {
        name: 'Heatmap with values',
        use: 'A grid (city × month) where every cell has its value written; five classes of one blue, so colour only helps.',
        code: 'create-rain-calendar-chart',
        articles: 'chuva-portugal',
        drawing: (
          <Thumb>
            {() =>
              [
                [4, 3, 2, 0, 1, 3],
                [3, 2, 1, 0, 0, 2],
                [2, 1, 0, 0, 0, 1],
              ].flatMap((row, r) =>
                row.map((step, c) => (
                  <g key={`${r}-${c}`}>
                    <rect
                      fill={blueSteps[step]}
                      height={18}
                      width={16}
                      x={8 + c * 18}
                      y={8 + r * 20}
                    />
                    <rect
                      fill={blueStepsText[step]}
                      height={2}
                      width={7}
                      x={12.5 + c * 18}
                      y={16 + r * 20}
                    />
                  </g>
                )),
              )
            }
          </Thumb>
        ),
      },
      {
        name: 'Labelled scatter',
        use: 'Two measures per item, both axes from zero; the subject in coral, the rest grey, every point named (a label column with leader lines where they crowd).',
        code: 'create-capitals-rain-chart',
        articles: 'chuva-portugal',
        drawing: (
          <Thumb>
            {() => (
              <>
                <Base />
                <line stroke={G} x1={8} x2={8} y1={6} y2={64} />
                {[
                  [70, 30],
                  [76, 26],
                  [80, 34],
                  [66, 38],
                  [90, 14],
                ].map(([x, y]) => (
                  <g key={`${x}-${y}`}>
                    <line stroke={M} x1={x} x2={98} y1={y} y2={y! - 2} />
                    <circle cx={x} cy={y} fill={M} r={3} stroke="white" />
                  </g>
                ))}
                <circle cx={34} cy={18} fill={C} r={4.5} stroke="white" />
              </>
            )}
          </Thumb>
        ),
      },
      {
        name: 'Bands by value with a trend line',
        use: 'Two measures when one takes few values: a band per value, every item named inside it, and the regression line across. Groups differ by symbol as well as colour.',
        code: 'population-clubs, PopulationClubs',
        articles: 'ligas-europeias',
        drawing: (
          <Thumb>
            {() => (
              <>
                {[8, 27, 46].map((y) => (
                  <rect fill={G} height={17} key={y} opacity={0.5} width={108} x={6} y={y} />
                ))}
                <line stroke={T} strokeDasharray="3,2" x1={12} x2={108} y1={62} y2={9} />
                <circle cx={20} cy={54} fill={M} r={3.5} />
                <circle cx={38} cy={54} fill={M} r={3.5} />
                <rect fill={P} height={7} width={7} x={46} y={32} />
                <rect fill={P} height={7} width={7} x={70} y={32} />
                <path d="M46,12l4.5,4.5-4.5,4.5-4.5-4.5z" fill={C} />
                <path d="M88,12l4.5,8h-9z" fill={P} />
                <path d="M104,12l4.5,8h-9z" fill={P} />
              </>
            )}
          </Thumb>
        ),
      },
      {
        name: 'Horizontal bar',
        use: 'Ranking items with long names.',
        code: 'create-everyday-prices-chart',
        articles: 'cabaz-inflacao',
        drawing: (
          <Thumb>
            {() =>
              [96, 74, 56, 38].map((w, i) => (
                <rect fill={i === 1 ? C : P} height={9} key={w} width={w} x={10} y={10 + i * 14} />
              ))
            }
          </Thumb>
        ),
      },
      {
        name: 'Paired bars',
        use: 'Two measures side by side for each category.',
        code: 'create-warming-by-month-chart',
        articles: 'temperatura-portugal',
        drawing: (
          <Thumb patterns={[{ kind: 'hatch', color: temperatureColors.tmin }]}>
            {(fill) => (
              <>
                <Base />
                {[
                  [20, 30],
                  [26, 34],
                  [34, 30],
                  [28, 42],
                  [22, 36],
                ].map(([a, b], i) => (
                  <g key={i}>
                    <rect
                      fill={temperatureColors.tmax}
                      height={a}
                      width={8}
                      x={12 + i * 20}
                      y={64 - a!}
                    />
                    <rect
                      fill={fill(0)}
                      height={b}
                      stroke={temperatureColors.tmin}
                      strokeWidth={0.6}
                      width={8}
                      x={21 + i * 20}
                      y={64 - b!}
                    />
                  </g>
                ))}
              </>
            )}
          </Thumb>
        ),
      },
      {
        name: 'Stacked bar',
        use: 'A total and its parts, over time.',
        code: 'create-transactions-chart',
        articles: 'preco-das-casas',
        drawing: (
          <Thumb>
            {() => (
              <>
                <Base />
                {[
                  [24, 12],
                  [30, 14],
                  [22, 18],
                  [34, 16],
                  [38, 20],
                ].map(([a, b], i) => (
                  <g key={i}>
                    <rect fill={P} height={a} width={14} x={14 + i * 20} y={64 - a!} />
                    <rect fill={H} height={b} width={14} x={14 + i * 20} y={64 - a! - b!} />
                  </g>
                ))}
              </>
            )}
          </Thumb>
        ),
      },
      {
        name: 'Segmented bar (100%)',
        use: 'How the shares changed between two moments.',
        code: 'create-reason-shift-chart',
        articles: 'lei-das-rendas-despejos',
        drawing: (
          <Thumb
            patterns={[
              { kind: 'dots', color: M },
              { kind: 'hatch', color: C },
            ]}
          >
            {(fill) =>
              [
                [60, 22, 18],
                [36, 20, 44],
              ].map(([a, b, c], row) => (
                <g key={row} transform={`translate(10, ${14 + row * 26})`}>
                  <rect fill={P} height={16} width={a} />
                  <rect fill={fill(0)} height={16} width={b} x={a} />
                  <rect fill={fill(1)} height={16} width={c} x={a! + b!} />
                </g>
              ))
            }
          </Thumb>
        ),
      },
      {
        name: 'Diverging bar',
        use: 'Positive and negative effects that add up to a total.',
        code: 'create-births-decomposition-chart',
        articles: 'natalidade',
        drawing: (
          <Thumb>
            {() => (
              <>
                {[30, -18, 12, -36].map((v, i) => (
                  <rect
                    fill={v > 0 ? changeColors.up : changeColors.down}
                    height={9}
                    key={i}
                    width={Math.abs(v)}
                    x={v > 0 ? 60 : 60 + v}
                    y={8 + i * 14}
                  />
                ))}
                <line stroke={T} x1={60} x2={60} y1={4} y2={66} />
              </>
            )}
          </Thumb>
        ),
      },
    ],
  },
  {
    title: 'Before and after',
    types: [
      {
        name: 'Dumbbell',
        use: 'Two moments, or two places, for each item.',
        code: 'create-sales-dumbbell-chart',
        articles: 'preco-das-casas, cabaz-inflacao',
        drawing: (
          <Thumb>
            {() =>
              [
                [20, 92],
                [30, 70],
                [44, 64],
                [24, 50],
              ].map(([a, b], i) => (
                <g key={i}>
                  <line
                    stroke={G}
                    strokeWidth={2}
                    x1={a}
                    x2={b}
                    y1={12 + i * 15}
                    y2={12 + i * 15}
                  />
                  <circle cx={a} cy={12 + i * 15} fill={M} r={4} />
                  <circle cx={b} cy={12 + i * 15} fill={P} r={4} />
                </g>
              ))
            }
          </Thumb>
        ),
      },
      {
        name: 'Dot plot',
        use: 'Estimates and their revisions.',
        code: 'create-tfr-revision-chart',
        articles: 'natalidade',
        drawing: (
          <Thumb>
            {() => (
              <>
                <Base />
                {[
                  [40, 30],
                  [36, 34],
                  [44, 28],
                  [38, 24],
                  [42, 32],
                ].map(([a, b], i) => (
                  <g key={i}>
                    <line stroke={G} x1={16 + i * 22} x2={16 + i * 22} y1={a} y2={b} />
                    <circle
                      cx={16 + i * 22}
                      cy={a}
                      fill="none"
                      r={3.5}
                      stroke={M}
                      strokeWidth={1.5}
                    />
                    <circle cx={16 + i * 22} cy={b} fill={P} r={3.5} />
                  </g>
                ))}
              </>
            )}
          </Thumb>
        ),
      },
    ],
  },
  {
    title: 'Part of a whole',
    types: [
      {
        name: 'Waffle',
        use: 'Shares as countable units ("out of 100…").',
        code: 'create-basket-waffle-chart',
        articles: 'cabaz-inflacao, lei-das-rendas-antigas',
        drawing: (
          <Thumb>
            {() =>
              Array.from({ length: 50 }, (_, i) => (
                <rect
                  fill={waffleFill(i)}
                  height={8}
                  key={i}
                  rx={1}
                  width={8}
                  x={12 + (i % 10) * 10}
                  y={10 + Math.floor(i / 10) * 10}
                />
              ))
            }
          </Thumb>
        ),
      },
      {
        name: 'Donut',
        use: 'Up to three shares.',
        code: 'create-basket-donut-chart',
        articles: 'cabaz-inflacao',
        drawing: (
          <Thumb>
            {() => (
              <g transform="translate(60, 36)">
                {donutSlices.map((slice, i) => (
                  <path d={slice.d} fill={slice.colour} key={i} stroke="white" strokeWidth={1} />
                ))}
              </g>
            )}
          </Thumb>
        ),
      },
    ],
  },
  {
    title: 'Ranges and timelines',
    types: [
      {
        name: 'Estimates with intervals',
        use: 'A value and its 95% interval per row, on one shared axis with the zero marked; rows whose interval crosses zero say so in words.',
        code: 'create-trend-windows-chart',
        articles: 'chuva-portugal',
        drawing: (
          <Thumb>
            {() => (
              <>
                {[
                  [20, 92, 50],
                  [36, 100, 66],
                  [10, 84, 40],
                  [58, 76, 66],
                ].map(([a, b, m], i) => (
                  <g key={i}>
                    <line
                      stroke={P}
                      strokeLinecap="round"
                      strokeWidth={2}
                      x1={a}
                      x2={b}
                      y1={12 + i * 15}
                      y2={12 + i * 15}
                    />
                    <circle cx={m} cy={12 + i * 15} fill={T} r={3} stroke="white" />
                  </g>
                ))}
                <line stroke={T} x1={70} x2={70} y1={4} y2={68} />
              </>
            )}
          </Thumb>
        ),
      },
      {
        name: 'Range bands',
        use: 'Where values fall: groups, thresholds, the median.',
        code: 'create-rent-bands-chart',
        articles: 'lei-das-rendas-antigas, lei-das-rendas-despejos',
        drawing: (
          <Thumb>
            {() => (
              <>
                {[
                  [14, 70, 40],
                  [30, 96, 56],
                  [22, 60, 36],
                ].map(([a, b, m], i) => (
                  <g key={i}>
                    <rect
                      fill={H}
                      height={12}
                      opacity={0.6}
                      width={b! - a!}
                      x={a}
                      y={10 + i * 18}
                    />
                    <line
                      stroke={T}
                      strokeWidth={2}
                      x1={m}
                      x2={m}
                      y1={8 + i * 18}
                      y2={24 + i * 18}
                    />
                  </g>
                ))}
                <line stroke={C} strokeDasharray="3,2" x1={80} x2={80} y1={4} y2={66} />
              </>
            )}
          </Thumb>
        ),
      },
      {
        name: 'Ribbon snake',
        use: 'One slice per season along a winding ribbon that gets thicker when one side dominates. It grows when it reaches the screen; hand-drawn arrows point at events.',
        code: 'champions-snake',
        articles: 'campeonatos-nacionais',
        drawing: (
          <Thumb>
            {() => (
              <>
                <path d="M8,19L40,15V27L8,23Z" fill={P} />
                <path
                  d="M41,15C62,13 78,9 92,10A20,20 0 0 1 92,62L78,61V47L92,48A7,7 0 0 0 92,28C80,28 60,28 41,27Z"
                  fill={C}
                />
                <path d="M77,47V61L42,59V50Z" fill={P} />
                <circle cx={40} cy={54.5} fill={P} r={6} />
                <circle cx={38} cy={52} fill="white" r={1.5} />
                <circle cx={38} cy={57} fill="white" r={1.5} />
                <path d="M22,40C30,42 48,38 56,30M50,31L56,30L55,36" fill="none" stroke={T} />
              </>
            )}
          </Thumb>
        ),
      },
      {
        name: 'Category bands by season',
        use: 'Which category each item was in, season by season. One row per item, grouped by what happened (entered, left, came back, unchanged).',
        code: 'FormatTimeline',
        articles: 'ligas-europeias',
        drawing: (
          <Thumb
            patterns={[
              { kind: 'hatch', color: C },
              { kind: 'dots', color: H },
            ]}
          >
            {(fill) => (
              <>
                {[
                  [54, 0],
                  [74, 0],
                  [38, 1],
                  [106, 1],
                ].map(([split, pattern], i) => (
                  <g key={i}>
                    <rect fill={P} height={10} width={split! - 8} x={8} y={6 + i * 16} />
                    <rect
                      fill={fill(pattern!)}
                      height={10}
                      width={112 - split!}
                      x={split}
                      y={6 + i * 16}
                    />
                  </g>
                ))}
              </>
            )}
          </Thumb>
        ),
      },
      {
        name: 'Timeline',
        use: 'Deadlines and periods, such as those of laws.',
        code: 'create-transition-deadline-chart',
        articles: 'lei-das-rendas',
        drawing: (
          <Thumb>
            {() => (
              <>
                {[
                  [10, 50],
                  [30, 84],
                  [54, 72],
                ].map(([a, b], i) => (
                  <g key={i}>
                    <line
                      stroke={P}
                      strokeWidth={2}
                      x1={a}
                      x2={b}
                      y1={14 + i * 16}
                      y2={14 + i * 16}
                    />
                    <circle cx={a} cy={14 + i * 16} fill={P} r={3} />
                    <circle
                      cx={b}
                      cy={14 + i * 16}
                      fill="white"
                      r={3}
                      stroke={P}
                      strokeWidth={1.5}
                    />
                  </g>
                ))}
                <line
                  stroke={M}
                  strokeDasharray="3,2"
                  strokeWidth={2}
                  x1={70}
                  x2={114}
                  y1={62}
                  y2={62}
                />
                <circle cx={70} cy={62} fill={M} r={3} />
              </>
            )}
          </Thumb>
        ),
      },
    ],
  },
  {
    title: 'Places',
    types: [
      {
        name: 'Map with a country panel',
        use: 'A category or a size per country, with the number written on it. The reader picks a country and the panel compares its two seasons; small countries get a zoomed inset.',
        code: 'leagues-map, LeaguesMap',
        articles: 'ligas-europeias',
        drawing: (
          <Thumb patterns={[{ kind: 'hatch', color: C }]}>
            {(fill) => (
              <>
                <path d="M8,40L24,34L30,46L24,64L10,62Z" fill={P} stroke="white" />
                <path d="M24,34L40,18L58,24L54,42L30,46Z" fill={fill(0)} stroke="white" />
                <path d="M30,46L54,42L64,58L44,64L24,64Z" fill={M} stroke="white" />
                <path d="M58,24L70,12L76,34L64,58L54,42Z" fill={P} stroke="white" />
                <rect fill="white" height={48} stroke={M} width={30} x={84} y={12} />
                <rect fill={T} height={9} width={30} x={84} y={12} />
                <line stroke={M} strokeWidth={2} x1={89} x2={109} y1={30} y2={30} />
                <line stroke={M} strokeWidth={2} x1={89} x2={104} y1={38} y2={38} />
                <line stroke={M} strokeWidth={2} x1={89} x2={107} y1={46} y2={46} />
              </>
            )}
          </Thumb>
        ),
      },
    ],
  },
  {
    title: 'The reader takes part',
    types: [
      {
        name: 'You draw it',
        use: 'The reader draws the rest of the line, then sees the real one.',
        code: 'create-you-draw-it-chart',
        articles: 'casa-em-anos-de-salario, lei-das-rendas-despejos',
        drawing: (
          <Thumb>
            {() => (
              <>
                <rect fill={H} height={56} opacity={0.2} width={52} x={60} y={8} />
                <Base />
                <polyline fill="none" points="8,50 24,46 40,44 60,40" stroke={P} strokeWidth={2} />
                <polyline
                  fill="none"
                  points="60,40 76,38 92,36 112,34"
                  stroke={M}
                  strokeDasharray="3,3"
                  strokeWidth={2}
                />
                <polyline
                  fill="none"
                  points="60,40 76,30 92,22 112,12"
                  stroke={C}
                  strokeWidth={2}
                />
              </>
            )}
          </Thumb>
        ),
      },
      {
        name: 'Rule ruler',
        use: 'The reader moves a slider that changes the definition, and one small ribbon answers. Use it when a result depends on a choice, instead of showing every version at once.',
        code: 'era-ruler',
        articles: 'campeonatos-nacionais',
        drawing: (
          <Thumb>
            {() => (
              <>
                <line
                  stroke={G}
                  strokeLinecap="round"
                  strokeWidth={4}
                  x1={12}
                  x2={76}
                  y1={12}
                  y2={12}
                />
                <circle cx={44} cy={12} fill={T} r={5} />
                <g fill="none" strokeWidth={10}>
                  <path d="M10,32H96A10,10 0 0 1 96,56H10" stroke={G} />
                  <path d="M26,32H58" stroke={P} />
                  <path d="M74,32H96A10,10 0 0 1 96,56H84" stroke={C} />
                  <path d="M58,56H24" stroke={P} />
                </g>
              </>
            )}
          </Thumb>
        ),
      },
      {
        name: 'Guess first',
        use: 'The reader commits to a number before the reveal.',
        code: 'GuessQuiz',
        articles: 'several',
        drawing: (
          <Thumb>
            {() => (
              <>
                <line
                  stroke={G}
                  strokeLinecap="round"
                  strokeWidth={6}
                  x1={12}
                  x2={108}
                  y1={40}
                  y2={40}
                />
                <line
                  stroke={P}
                  strokeLinecap="round"
                  strokeWidth={6}
                  x1={12}
                  x2={46}
                  y1={40}
                  y2={40}
                />
                <circle cx={46} cy={40} fill="white" r={7} stroke={P} strokeWidth={2} />
                <path d="M84,26 l-5,-8 h10 z" fill={C} />
                <line stroke={C} strokeWidth={1.5} x1={84} x2={84} y1={26} y2={50} />
              </>
            )}
          </Thumb>
        ),
      },
      {
        name: 'Animated counter',
        use: 'The hook number at the top of the article.',
        code: 'HeroCounter',
        articles: 'several',
        drawing: (
          <Thumb>
            {() => (
              <>
                <text fill={P} fontSize={26} fontWeight={700} textAnchor="middle" x={60} y={44}>
                  1 234
                </text>
                <line stroke={C} strokeWidth={2} x1={30} x2={90} y1={54} y2={54} />
              </>
            )}
          </Thumb>
        ),
      },
    ],
  },
]

export function ChartTypeGallery({ group }: { group: string }) {
  const found = groups.find((item) => item.title === group)
  if (!found) {
    throw new Error(`No chart type group called "${group}".`)
  }
  return (
    <ChartContainer>
      <ul className={styles.gallery}>
        {found.types.map((type) => (
          <li className={styles.card} key={type.name}>
            <div className={styles.drawing}>{type.drawing}</div>
            <h3 className={styles.name}>{type.name}</h3>
            <p className={styles.use}>{type.use}</p>
            <p className={styles.meta}>
              <span className={styles.code}>{type.code}</span>
              <br />
              {type.articles}
            </p>
          </li>
        ))}
      </ul>
    </ChartContainer>
  )
}

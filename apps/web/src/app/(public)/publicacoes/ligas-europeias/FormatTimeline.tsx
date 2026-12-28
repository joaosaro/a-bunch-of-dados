import type { CSSProperties } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { formatCountWord } from '@/lib/format'
import {
  seasonLabel,
  type FinalPhaseMoves,
  type LeagueFormat,
  type TimelineRow,
} from '@/lib/ligas/ligas'

import styles from './Ligas.module.css'

type FormatTimelineProps = {
  text: { title: string; description: string; caption: string }
  moves: FinalPhaseMoves
  formats: ReadonlyArray<{ key: LeagueFormat; label: string }>
  firstYear: number
  lastYear: number
}

/** G2: as ligas que mudaram de formato, época a época. Sem JavaScript: é HTML com uma grelha de uma coluna por época. */
export function FormatTimeline({ text, moves, formats, firstYear, lastYear }: FormatTimelineProps) {
  const count = (rows: readonly TimelineRow[]) => formatCountWord(rows.length, { feminine: true })
  const groups = [
    { title: `Passaram a ter fase final (${count(moves.entered)})`, rows: moves.entered },
    { title: `Largaram a fase final (${count(moves.left)})`, rows: moves.left },
    { title: `Mudaram e voltaram atrás (${count(moves.returned)})`, rows: moves.returned },
  ]
  const labelOf = (format: LeagueFormat) => formats.find((item) => item.key === format)!.label
  const range = (from: number, to: number) =>
    from === to ? seasonLabel(from) : `${seasonLabel(from)} a ${seasonLabel(to)}`

  return (
    <ChartContainer caption={text.caption} description={text.description} title={text.title}>
      <div
        className={styles.timeline}
        style={{ '--seasons': lastYear - firstYear + 1 } as CSSProperties}
      >
        <ul aria-hidden="true" className={styles.timelineLegend}>
          {formats.map((format) => (
            <li key={format.key}>
              <i className={styles.swatch} data-format={format.key} /> {format.label}
            </li>
          ))}
        </ul>
        <p aria-hidden="true" className={styles.axis}>
          <span>{seasonLabel(firstYear)}</span>
          <span>{seasonLabel((firstYear + lastYear) / 2)}</span>
          <span>{seasonLabel(lastYear)}</span>
        </p>
        {groups.map((group) => (
          <section key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.rows.map((row) => (
                <li key={row.code}>
                  <span className={styles.timelineName}>{row.country}</span>
                  <span className={styles.track}>
                    {row.spans.map((span) => (
                      <span
                        className={styles.band}
                        data-format={span.format}
                        key={span.from}
                        style={{
                          gridColumn: `${span.from - firstYear + 1} / ${span.to - firstYear + 2}`,
                        }}
                      >
                        <span className={styles.srOnly}>
                          {labelOf(span.format)}, {range(span.from, span.to)}.{' '}
                        </span>
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </ChartContainer>
  )
}

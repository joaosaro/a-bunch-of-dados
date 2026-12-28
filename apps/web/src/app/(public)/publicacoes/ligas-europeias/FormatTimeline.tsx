import type { CSSProperties } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { formatCountWord } from '@/lib/format'
import {
  seasonLabel,
  type FinalPhaseMoves,
  type LeagueFormat,
  type TimelineRow,
  type TimelineSpan,
} from '@/lib/ligas/ligas'

import styles from './Ligas.module.css'

type FormatTimelineProps = {
  text: { title: string; description: string; caption: string }
  moves: FinalPhaseMoves
  formats: ReadonlyArray<{ key: LeagueFormat; label: string }>
  firstYear: number
  lastYear: number
}

/** G2: o formato de cada liga, época a época, com as que mudaram primeiro. Sem JavaScript: é HTML com uma grelha de uma coluna por época. */
export function FormatTimeline({ text, moves, formats, firstYear, lastYear }: FormatTimelineProps) {
  const count = (rows: readonly TimelineRow[]) => formatCountWord(rows.length, { feminine: true })
  const groups = [
    { title: `Passaram a ter fase final (${count(moves.entered)})`, rows: moves.entered },
    { title: `Largaram a fase final (${count(moves.left)})`, rows: moves.left },
    { title: `Mudaram e voltaram atrás (${count(moves.returned)})`, rows: moves.returned },
    { title: `Não mudaram de formato (${moves.unchanged.length})`, rows: moves.unchanged },
  ]
  const labelOf = (format: LeagueFormat) => formats.find((item) => item.key === format)!.label
  const range = ({ fromLabel, toLabel }: TimelineSpan) =>
    fromLabel === toLabel ? fromLabel : `${fromLabel} a ${toLabel}`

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
                <li data-steady={row.spans.length === 1 || undefined} key={row.code}>
                  <span className={styles.timelineName}>
                    {row.country}{' '}
                    {row.spans.length > 1 ? (
                      <small>desde {row.spans.at(-1)!.fromLabel}</small>
                    ) : null}
                  </span>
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
                          {labelOf(span.format)}, {range(span)}.{' '}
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

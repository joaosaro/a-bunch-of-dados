import type { CSSProperties } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import {
  layoutPopulationClubs,
  populationAt,
  populationTicks,
  trendLine,
  type ClubsTrend,
  type PopulationClubsItem,
} from '@/lib/charts/population-clubs'

import type { CountryGroup } from './article-data'
import styles from './PopulationClubs.module.css'

type PopulationClubsProps = {
  text: { title: string; description: string; caption: string }
  items: readonly PopulationClubsItem[]
  groups: readonly CountryGroup[]
  trend: ClubsTrend
  /** O que a linha quer dizer, junto do seu traço. */
  trendText: string
  /** Os países com nome no desenho estreito; no largo, todos o têm. */
  named: readonly string[]
  /** O país assinalado. */
  highlight: string
}

/** As duas larguras a que o desenho é feito; o CSS mostra a que couber. */
const layouts = [
  { key: 'narrow', width: 240, all: false },
  { key: 'wide', width: 760, all: true },
] as const

/** G3: a população e o número de clubes de cada país, com os quatro grupos. Sem JavaScript no leitor. */
export function PopulationClubs({
  text,
  items,
  groups,
  trend,
  trendText,
  named,
  highlight,
}: PopulationClubsProps) {
  const line = trendLine(items, trend)
  const groupOf = (code: string) => groups.findIndex((group) => group.codes.includes(code)) + 1
  const countryOf = (code: string) => items.find((item) => item.code === code)!.country

  return (
    <ChartContainer caption={text.caption} description={text.description} title={text.title}>
      <div className={styles.root}>
        <p className={styles.trendKey}>
          <i aria-hidden="true" /> {trendText}
        </p>
        {/* O desenho repete o que as fichas dos grupos dizem em texto. */}
        {layouts.map(({ key, width, all }) => {
          const { rows, bands } = layoutPopulationClubs(items, {
            width,
            isNamed: (code) => all || named.includes(code),
          })
          return (
            <div
              aria-hidden="true"
              className={styles.plot}
              data-layout={key}
              key={key}
              style={{ '--rows': rows } as CSSProperties}
            >
              <p className={styles.axisTitle}>Clubes</p>
              <div className={styles.bands}>
                <div className={styles.grid}>
                  {populationTicks.map((tick) => (
                    <i key={tick} style={{ left: `${populationAt(tick) * 100}%` }} />
                  ))}
                </div>
                <svg className={styles.trend} preserveAspectRatio="none" viewBox="0 0 100 100">
                  <line
                    vectorEffect="non-scaling-stroke"
                    x1={line.from.x}
                    x2={line.to.x}
                    y1={line.from.y}
                    y2={line.to.y}
                  />
                </svg>
                {bands.map((band) => (
                  <div className={styles.band} key={band.clubs}>
                    <b>{band.clubs}</b>
                    <div>
                      {band.places.map((place) => (
                        <span
                          className={styles.place}
                          data-named={place.named || undefined}
                          data-flipped={place.flipped || undefined}
                          data-group={groupOf(place.code)}
                          data-highlight={place.code === highlight || undefined}
                          key={place.code}
                          style={{ left: `${place.left}%`, '--row': place.row } as CSSProperties}
                        >
                          <GroupMark group={groupOf(place.code)} />
                          {place.named ? countryOf(place.code) : null}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.ticks}>
                {populationTicks.map((tick) => (
                  <span key={tick} style={{ left: `${populationAt(tick) * 100}%` }}>
                    {String(tick / 1e6).replace('.', ',')}
                  </span>
                ))}
              </div>
              <p className={styles.axisName}>
                Milhões de habitantes: cada marca é o dobro da anterior
              </p>
            </div>
          )
        })}
        <ul className={styles.groups}>
          {groups.map((group, index) => (
            <li data-group={index + 1} key={group.name}>
              <h3>
                <GroupMark group={index + 1} /> {group.name}
              </h3>
              <p>{group.range}</p>
              <p>{group.countries}</p>
              <p className={styles.format}>{group.format}</p>
            </li>
          ))}
        </ul>
      </div>
    </ChartContainer>
  )
}

/** Círculo, quadrado, losango e triângulo: os grupos distinguem-se também sem a cor. */
function GroupMark({ group }: { group: number }) {
  return (
    <svg aria-hidden="true" className={styles.mark} data-group={group} viewBox="0 0 12 12">
      {group === 1 ? <circle cx="6" cy="6" r="5" /> : null}
      {group === 2 ? <rect height="9" width="9" x="1.5" y="1.5" /> : null}
      {group === 3 ? <path d="M6 0l6 6-6 6-6-6z" /> : null}
      {group === 4 ? <path d="M6 .5l6 11H0z" /> : null}
    </svg>
  )
}

import type { CSSProperties } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import {
  layoutPopulationClubs,
  populationAt,
  populationTicks,
  type PopulationClubsItem,
} from '@/lib/charts/population-clubs'

import type { CountryGroup } from './article-data'
import styles from './PopulationClubs.module.css'

type PopulationClubsProps = {
  text: { title: string; description: string; caption: string }
  items: readonly PopulationClubsItem[]
  groups: readonly CountryGroup[]
  /** O país assinalado. */
  highlight: string
}

/** As duas larguras a que o desenho é feito; o CSS mostra a que couber. */
const layouts = [
  { key: 'narrow', width: 240 },
  { key: 'wide', width: 560 },
] as const

/** G3: a população e o número de clubes de cada país, com os quatro grupos. Sem JavaScript no leitor. */
export function PopulationClubs({ text, items, groups, highlight }: PopulationClubsProps) {
  const groupOf = (code: string) => groups.findIndex((group) => group.codes.includes(code)) + 1
  const countryOf = (code: string) => items.find((item) => item.code === code)!.country

  return (
    <ChartContainer caption={text.caption} description={text.description} title={text.title}>
      <div className={styles.root}>
        {/* O desenho repete o que as fichas dos grupos dizem em texto. */}
        {layouts.map(({ key, width }) => (
          <div aria-hidden="true" className={styles.plot} data-layout={key} key={key}>
            <p className={styles.axisTitle}>Clubes</p>
            <div className={styles.bands}>
              <div className={styles.grid}>
                {populationTicks.map((tick) => (
                  <i key={tick} style={{ left: `${populationAt(tick) * 100}%` }} />
                ))}
              </div>
              {layoutPopulationClubs(items, width).map((band) => (
                <div
                  className={styles.band}
                  key={band.clubs}
                  style={{ '--rows': band.rows } as CSSProperties}
                >
                  <b>{band.clubs}</b>
                  <div>
                    {band.places.map((place) => (
                      <span
                        className={styles.place}
                        data-flipped={place.flipped || undefined}
                        data-group={groupOf(place.code)}
                        data-highlight={place.code === highlight || undefined}
                        key={place.code}
                        style={{ left: `${place.left}%`, '--row': place.row } as CSSProperties}
                      >
                        <GroupMark group={groupOf(place.code)} />
                        {countryOf(place.code)}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.ticks}>
              {populationTicks.map((tick) => (
                <span key={tick} style={{ left: `${populationAt(tick) * 100}%` }}>
                  {tick / 1e6}
                </span>
              ))}
            </div>
            <p className={styles.axisName}>Milhões de habitantes</p>
          </div>
        ))}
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

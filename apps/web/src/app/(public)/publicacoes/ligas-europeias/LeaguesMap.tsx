'use client'

import { useId, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'

import { ModeToggle } from '@/components/article/ModeToggle'
import { RangeSlider, type SliderRange } from '@/components/article/RangeSlider'
import { ChartContainer } from '@/components/charts/ChartContainer'
import { nearestLabel, viewBox, type MapLabel, type MapView } from '@/lib/charts/map-labels'
import { sizePaints } from '@/lib/charts/map-paints'
import { pluralWord } from '@/lib/format'
import {
  isInPopulationRange,
  populationStops,
  sizeClass,
  type LeagueFormat,
  type MapSeason,
} from '@/lib/ligas/ligas'

import type { CountryCard } from './article-data'
import styles from './Ligas.module.css'

type FormatInfo = { key: LeagueFormat; label: string; hint: string }
/** O que a cor do mapa mostra. */
type MapColouring = 'format' | 'clubs'
type MapPanel = {
  view: MapView
  labels: readonly MapLabel[]
  /** Os contornos dos países, desenhados no servidor. */
  drawing: ReactNode
}
type LeaguesMapProps = {
  text: Readonly<Record<MapColouring, { title: string; description: string }>> & { caption: string }
  cards: readonly CountryCard[]
  formats: readonly FormatInfo[]
  /** As classes de tamanho, da menor para a maior. */
  sizes: ReadonlyArray<{ label: string }>
  seasons: Readonly<Record<MapSeason, string>>
  definitions: ReactNode
  europe: MapPanel & { islandNames: ReactNode }
  balkans: MapPanel
  /** O país do quadro ao abrir a página. */
  initial: string
}

/** G1: o mapa das ligas. Escolhe-se a época e um país; o quadro ao lado mostra-o nas duas épocas. */
export function LeaguesMap({
  text,
  cards,
  formats,
  sizes,
  seasons,
  definitions,
  europe,
  balkans,
  initial,
}: LeaguesMapProps) {
  const [season, setSeason] = useState<MapSeason>('now')
  const [colouring, setColouring] = useState<MapColouring>('format')
  const [selected, setSelected] = useState(initial)
  const [range, setRange] = useState<SliderRange>(allPopulations)
  const id = useId()
  const [from, to] = range.map((index) => populationStops[index]!) as [number, number]
  const shown = cards.filter((item) => isInPopulationRange(item.people, from, to))
  const hidden = cards.filter((item) => !shown.includes(item)).map((item) => item.code)
  const count = (test: (item: CountryCard) => boolean) => shown.filter(test).length
  const card = cards.find((item) => item.code === selected)!
  const panel = {
    cards,
    hidden,
    colouring,
    formats,
    season,
    selected,
    onSelect: setSelected,
    name: `${id}-country`,
  }

  return (
    <ChartContainer
      caption={text.caption}
      controls={
        <>
          <ModeToggle
            label="O que a cor mostra"
            onChange={setColouring}
            options={[
              { label: 'Formato', value: 'format' },
              { label: 'N.º de clubes', value: 'clubs' },
            ]}
            value={colouring}
          />
          <ModeToggle
            label="Época do mapa"
            onChange={setSeason}
            options={(['before', 'now'] as const).map((value) => ({
              label: seasons[value],
              value,
            }))}
            value={season}
          />
          <RangeSlider
            formatValue={(value) => `${value} ${value === 1 ? 'milhão' : 'milhões'} de habitantes`}
            label="População do país"
            onChange={setRange}
            resetLabel="Mostrar todos"
            stops={populationStops}
            summary={
              <>
                População: <strong>{`${from} a ${to} milhões`}</strong> ({leaguesText(shown.length)}
                )
              </>
            }
            value={range}
          />
        </>
      }
      description={text[colouring].description}
      title={text[colouring].title}
    >
      {definitions}
      <div className={styles.root}>
        {colouring === 'clubs' ? (
          <ul
            aria-label={`Ligas por número de clubes em ${seasons[season]}`}
            className={`${styles.legend} ${styles.sizeLegend}`}
          >
            {sizes.map((size, index) => (
              <li key={size.label}>
                <i
                  aria-hidden="true"
                  className={styles.swatch}
                  style={{ background: sizePaints[index] }}
                />
                <span>
                  <strong>{size.label}</strong>{' '}
                  <span className={styles.hint}>
                    {leaguesText(count((item) => sizeClass(item[season].clubs) === index))}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <ul aria-label={`Ligas por formato em ${seasons[season]}`} className={styles.legend}>
            {formats.map((format) => (
              <li key={format.key}>
                <Swatch format={format.key} />
                <span>
                  <strong>
                    {format.label}:{' '}
                    {leaguesText(count((item) => item[season].format === format.key))}
                  </strong>{' '}
                  <span className={styles.hint}>{format.hint}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
        <div className={styles.layout}>
          <div className={styles.europe}>
            <MapStage {...europe} {...panel} label="Mapa: escolhe um país">
              {europe.islandNames}
            </MapStage>
            <p className={styles.marks}>
              <span>
                <i aria-hidden="true" data-mark="changed" /> com traço: mudou de tamanho ou de
                formato entre as duas épocas ({count((item) => item.mark === 'changed')})
              </span>
              <span>
                <i aria-hidden="true" data-mark="returned" /> com pontos: igual nas duas, mas mudou
                pelo meio ({count((item) => item.mark === 'returned')})
              </span>
              <span>
                <i aria-hidden="true" className={styles.outside} /> fora da comparação
              </span>
            </p>
            <div className={styles.picker}>
              <label htmlFor={`${id}-select`}>País</label>
              <select
                id={`${id}-select`}
                onChange={(event) => setSelected(event.target.value)}
                value={selected}
              >
                {cards.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.country}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className={styles.side} id={`${id}-card`}>
            <Card card={card} formats={formats} season={season} />
          </div>
          <div className={styles.balkans}>
            <p className={styles.panelTitle}>Os Balcãs ocidentais, mais de perto</p>
            <MapStage {...balkans} {...panel} label="Balcãs ocidentais: escolhe um país" named />
            {balkans.labels.some((item) => item.code === selected) ? (
              <p className={styles.picked}>
                <strong>{card.country}:</strong> {card[season].clubs} clubes.{' '}
                <a href={`#${id}-card`}>Ver o quadro</a>
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </ChartContainer>
  )
}

const allPopulations: SliderRange = [0, populationStops.length - 1]
const leaguesText = (leagues: number) => `${leagues} ${pluralWord(leagues, 'liga', 'ligas')}`

export function Swatch({ format }: { format: LeagueFormat }) {
  return <i aria-hidden="true" className={styles.swatch} data-format={format} />
}

type MapStageProps = MapPanel & {
  label: string
  cards: readonly CountryCard[]
  /** Os países fora do filtro da população: esbatidos e sem número. */
  hidden: readonly string[]
  formats: readonly FormatInfo[]
  season: MapSeason
  colouring: MapColouring
  selected: string
  onSelect: (code: string) => void
  /** O nome do grupo de botões: os dois mapas partilham-no, por isso só um país está escolhido. */
  name: string
  /** Com o nome do país por cima do número. */
  named?: boolean
  children?: ReactNode
}

function MapStage({
  view,
  labels,
  drawing,
  label,
  cards,
  hidden,
  formats,
  season,
  colouring,
  selected,
  onSelect,
  name,
  named = false,
  children,
}: MapStageProps) {
  const stageId = useId()
  const visible = labels.filter(({ code }) => !hidden.includes(code))
  // O rato e o toque escolhem também pela forma do país; o teclado e os leitores de ecrã usam os botões dos números.
  const pick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as Element
    if (target.closest('label')) {
      return
    }
    const box = event.currentTarget.getBoundingClientRect()
    const code =
      target.closest('[data-code]')?.getAttribute('data-code') ??
      nearestLabel(visible, { x: event.clientX - box.left, y: event.clientY - box.top }, box)
    if (code) {
      onSelect(code)
    }
  }

  return (
    <div
      aria-label={label}
      className={styles.stage}
      data-colouring={colouring}
      data-stage={stageId}
      data-named={named || undefined}
      data-season={season}
      onClick={pick}
      role="group"
      style={{ aspectRatio: `${view.width} / ${view.height}` }}
    >
      {/* O desenho vem do servidor, já feito: só uma regra de CSS lhe pode esbater países. */}
      {hidden.length > 0 ? (
        <style>
          {`${hidden.map((code) => `[data-stage="${stageId}"] [data-code="${code}"]`).join()}{opacity:.18}`}
        </style>
      ) : null}
      <svg aria-hidden="true" focusable="false" viewBox={viewBox(view)}>
        {drawing}
        <use className={styles.outline} href={`#liga-${selected}`} />
      </svg>
      {children}
      {visible.map(({ code, left, top, anchor }) => {
        const card = cards.find((item) => item.code === code)!
        const { clubs, format } = card[season]
        const formatName = formats.find((item) => item.key === format)!.label.toLowerCase()
        return (
          <label
            className={styles.label}
            data-tag={anchor ? true : undefined}
            key={code}
            style={{ left: `${left}%`, top: `${top}%` } as CSSProperties}
          >
            <input
              aria-label={`${card.country}: ${clubs} clubes, ${formatName}`}
              checked={selected === code}
              name={name}
              onChange={() => onSelect(code)}
              type="radio"
              value={code}
            />
            <span aria-hidden="true">
              {named ? <small>{card.country}</small> : null}
              <b data-mark={card.mark ?? undefined}>
                {clubs}
                {card.unconfirmed && season === 'now' ? '*' : null}
              </b>
            </span>
          </label>
        )
      })}
    </div>
  )
}

function Card({
  card,
  formats,
  season,
}: {
  card: CountryCard
  formats: readonly FormatInfo[]
  season: MapSeason
}) {
  const columns = (['before', 'now'] as const).map((key) => ({
    key,
    current: key === season || undefined,
    ...card[key],
  }))
  const labelOf = (format: LeagueFormat) => formats.find((item) => item.key === format)!.label
  // «Duas voltas» já está na tabela: se foi sempre assim, não é preciso repeti-lo.
  const explained = columns.some((column) => column.play !== labelOf(column.format))
  const samePlay = card.before.play === card.now.play

  return (
    <section aria-label={`Quadro: ${card.country}`} aria-live="polite" className={styles.card}>
      <header>
        <h3>{card.country}</h3>
        <p className={styles.league}>{card.league}</p>
      </header>
      <table>
        <thead>
          <tr>
            <td />
            {columns.map((column) => (
              <th data-current={column.current} key={column.key} scope="col">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Clubes</th>
            {columns.map((column) => (
              <td data-current={column.current} key={column.key}>
                <strong>{column.clubs}</strong>
              </td>
            ))}
          </tr>
          <tr>
            <th scope="row">Formato</th>
            {columns.map((column) => (
              <td data-current={column.current} key={column.key}>
                <Swatch format={column.format} /> {labelOf(column.format)}
              </td>
            ))}
          </tr>
          <tr>
            <th scope="row">Jogos por clube</th>
            {columns.map((column) => (
              <td data-current={column.current} key={column.key}>
                {column.games}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      <dl>
        {explained ? (
          <>
            <dt>Como se joga ({card.now.label})</dt>
            <dd>
              {card.now.play}.{samePlay ? ` Já era assim em ${card.before.label}.` : null}
            </dd>
          </>
        ) : null}
        {explained && !samePlay ? (
          <>
            <dt>Como se jogava ({card.before.label})</dt>
            <dd>{card.before.play}.</dd>
          </>
        ) : null}
        <dt>O que mudou</dt>
        <dd>
          {card.change}
          {card.middle.length > 0 && card.mark === 'changed' ? ' Pelo meio:' : null}
          {card.middle.length > 0 ? (
            <ul>
              {card.middle.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </dd>
        {card.next ? (
          <>
            <dt>Já aprovado</dt>
            <dd>{card.next}</dd>
          </>
        ) : null}
        <dt>População</dt>
        <dd>
          {card.population}
          {card.populationNote ? (
            <small className={styles.populationNote}>{card.populationNote}</small>
          ) : null}
        </dd>
      </dl>
      {card.notes.length > 0 ? (
        <ul aria-label="Notas" className={styles.cardNotes}>
          {card.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}

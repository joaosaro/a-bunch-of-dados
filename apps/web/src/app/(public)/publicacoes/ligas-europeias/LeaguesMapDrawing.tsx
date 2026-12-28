import type { CSSProperties } from 'react'

import {
  formatPaints,
  islandScene,
  islandsBox,
  shapePath,
  sizePaints,
} from '@/lib/charts/leagues-map'
import { balkansView, europeLabelPlaces, europeView } from '@/lib/charts/leagues-map'
import type { MapPlace } from '@/lib/charts/map-labels'
import { leagueFormats, sizeClass, type LeagueFormat } from '@/lib/ligas/ligas'

import { leagues } from './leagues-data'
import styles from './Ligas.module.css'
import { contextShapes, islandShapes, leagueShapes } from './map-data'

// O desenho do mapa, feito no servidor: o leitor recebe os contornos uma só vez e o mapa e a aproximação reutilizam-nos
// com `<use>`. A cor de cada país vem de quatro variáveis, uma por época e por vista; o CSS escolhe qual usar.

const shapeId = (code: string) => `liga-${code}`
const patternId = (format: LeagueFormat, scale: Scale) => `liga-${format}-${scale}`
type Scale = 'europe' | 'balkans'
/** O passo dos padrões em cada mapa, em quilómetros, para terem um tamanho parecido no ecrã. */
const patternStep: Readonly<Record<Scale, number>> = { europe: 52, balkans: 22 }
const islands = islandScene(islandShapes)

/** As formas e os padrões, sem nada visível. */
export function MapDefinitions() {
  return (
    <svg aria-hidden="true" className={styles.definitions} focusable="false">
      <defs>
        {Object.entries(leagueShapes).map(([code, rings]) => (
          <path
            d={shapePath(rings)}
            fillRule="evenodd"
            id={shapeId(code)}
            key={code}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <path d={shapePath(contextShapes)} fillRule="evenodd" id={shapeId('context')} />
        {(['europe', 'balkans'] as const).flatMap((scale) =>
          leagueFormats.map((format) => (
            <FormatPattern format={format} key={`${scale}-${format}`} scale={scale} />
          )),
        )}
      </defs>
    </svg>
  )
}

function FormatPattern({ format, scale }: { format: LeagueFormat; scale: Scale }) {
  const { kind, base, mark } = formatPaints[format]
  const step = patternStep[scale]
  return (
    <pattern
      height={step}
      id={patternId(format, scale)}
      patternTransform={kind === 'hatch' ? 'rotate(45)' : undefined}
      patternUnits="userSpaceOnUse"
      width={step}
    >
      <rect fill={base} height={step} width={step} />
      {kind === 'hatch' ? <rect fill={mark} height={step} width={step * 0.25} /> : null}
      {kind === 'dots' ? <circle cx={step / 2} cy={step / 2} fill={mark} r={step * 0.19} /> : null}
    </pattern>
  )
}

const paints = (code: string, scale: Scale) => {
  const league = leagues.find((item) => item.code === code)!
  return {
    '--now': `url(#${patternId(league.now.format, scale)})`,
    '--before': `url(#${patternId(league.before.format, scale)})`,
    '--now-size': sizePaints[sizeClass(league.now.clubs)],
    '--before-size': sizePaints[sizeClass(league.before.clubs)],
  } as CSSProperties
}

function Countries({ scale }: { scale: Scale }) {
  return (
    <>
      <use className={styles.context} href={`#${shapeId('context')}`} />
      {leagues.map(({ code }) => (
        <use
          className={styles.country}
          data-code={code}
          href={`#${shapeId(code)}`}
          key={code}
          style={paints(code, scale)}
        />
      ))}
    </>
  )
}

const inEurope = ({ left, top }: MapPlace) => ({
  x: europeView.x + (left / 100) * europeView.width,
  y: europeView.y + (top / 100) * europeView.height,
})

/** O mapa inteiro, com o quadro das ilhas e os traços até às etiquetas que ficam no mar. */
export function EuropeDrawing() {
  return (
    <>
      <Countries scale="europe" />
      <rect
        className={styles.zoomFrame}
        height={balkansView.height}
        vectorEffect="non-scaling-stroke"
        width={balkansView.width}
        x={balkansView.x}
        y={balkansView.y}
      />
      <rect className={styles.islandsBox} vectorEffect="non-scaling-stroke" {...islandsBox} />
      {islands.map(({ key, code, path }) => (
        <path
          className={`${styles.country} ${styles.island}`}
          d={path}
          data-code={code}
          key={key}
          style={paints(code, 'europe')}
        />
      ))}
      {europeLabelPlaces.map(({ code, anchor, ...place }) => {
        if (!anchor) {
          return null
        }
        const from = inEurope(anchor)
        const to = inEurope(place)
        return (
          <g className={styles.leader} data-code={code} key={code}>
            <line vectorEffect="non-scaling-stroke" x1={from.x} x2={to.x} y1={from.y} y2={to.y} />
            <circle cx={from.x} cy={from.y} r={18} />
          </g>
        )
      })}
    </>
  )
}

export function BalkansDrawing() {
  return <Countries scale="balkans" />
}

/** Os nomes das ilhas, em HTML para terem o mesmo tamanho em qualquer ecrã. */
export const IslandNames = () =>
  islands.map(({ key, name, label }) => (
    <span
      className={styles.islandName}
      key={key}
      style={{ left: `${label.left}%`, top: `${label.top}%` }}
    >
      {name}
    </span>
  ))

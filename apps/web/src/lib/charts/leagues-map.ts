import { geoAzimuthalEqualArea } from 'd3'

import type { MapLabel, MapPlace, MapView } from './map-labels'

/**
 * A geometria do mapa das ligas: projeta as formas para um desenho em quilómetros, com o mesmo desenho a servir o mapa
 * inteiro e a aproximação aos Balcãs. Corre no servidor; o leitor só recebe os contornos já feitos.
 */
export type MapRing = readonly number[]

const earthRadius = 6371
/** A projeção que o Eurostat usa nos mapas da Europa (Lambert, áreas iguais), centrada um pouco mais a leste. */
const projectionAt = (longitude: number, latitude: number) =>
  geoAzimuthalEqualArea().rotate([-longitude, -latitude]).scale(earthRadius).translate([0, 0])
const europe = projectionAt(13, 52)

/** O mapa inteiro: de Lisboa ao leste da Ucrânia. O extremo leste da Turquia fica fora da moldura. */
export const europeView: MapView = { x: -2050, y: -2200, width: 4110, height: 4350 }
/** Uma moldura ao baixo, sem o norte da Escandinávia, para a imagem de partilha. */
export const europeLandView: MapView = { x: -2060, y: -850, width: 4200, height: 2625 }
/** Os Balcãs ocidentais, quatro vezes maiores. */
export const balkansView: MapView = { x: -30, y: 550, width: 930, height: 815 }

type Projection = typeof europe
type Point = readonly [number, number]

/** Contornos em coordenadas inteiras e relativas: um quilómetro de precisão e o mínimo de caracteres. */
function ringPath(ring: MapRing, projection: Projection, [dx, dy]: Point): string {
  let path = ''
  let previous: Point | null = null
  for (let index = 0; index < ring.length; index += 2) {
    const [px, py] = projection([ring[index]! / 100, ring[index + 1]! / 100])!
    const point: Point = [Math.round(px + dx), Math.round(py + dy)]
    if (previous === null) {
      path = `M${point[0]} ${point[1]}l`
    } else if (point[0] !== previous[0] || point[1] !== previous[1]) {
      const [stepX, stepY] = [point[0] - previous[0], point[1] - previous[1]]
      const separator = path.endsWith('l') || stepX < 0 ? '' : ' '
      path += `${separator}${stepX}${stepY < 0 ? '' : ' '}${stepY}`
    }
    previous = point
  }
  return `${path}z`
}

export const shapePath = (
  rings: readonly MapRing[],
  projection: Projection = europe,
  offset: Point = [0, 0],
) => rings.map((ring) => ringPath(ring, projection, offset)).join('')

const percentOf = (view: MapView, x: number, y: number): MapPlace => ({
  left: Math.round(((x - view.x) / view.width) * 1000) / 10,
  top: Math.round(((y - view.y) / view.height) * 1000) / 10,
})

/** Onde fica um ponto (longitude, latitude), em percentagem de uma moldura. */
export function placeIn(view: MapView, [longitude, latitude]: Point): MapPlace {
  const [x, y] = europe([longitude, latitude])!
  return percentOf(view, x, y)
}

/** O sítio do número de cada país no mapa inteiro. Escolhido à mão: o centro geométrico cai muitas vezes numa ponta. */
const europeLabels: Readonly<Record<string, { at: Point; tag?: Point }>> = {
  PRT: { at: [-8.1, 39.6] },
  ESP: { at: [-3.8, 40.2] },
  FRA: { at: [2.5, 46.9] },
  BEL: { at: [4.6, 50.7] },
  NLD: { at: [5.7, 52.4] },
  ENG: { at: [-1.3, 52.6] },
  SCT: { at: [-4.2, 57] },
  WLS: { at: [-4.2, 52.1], tag: [-7.6, 50] },
  NIR: { at: [-7.1, 54.8], tag: [-10.8, 56.3] },
  IRL: { at: [-8, 53] },
  NOR: { at: [8.8, 61.2] },
  SWE: { at: [15.4, 62.2] },
  DNK: { at: [8.6, 56], tag: [4.4, 56.6] },
  FIN: { at: [26.4, 62.8] },
  EST: { at: [25.8, 58.8] },
  LVA: { at: [25.4, 56.9] },
  LTU: { at: [23.8, 55.3] },
  DEU: { at: [10.3, 51.1] },
  AUT: { at: [14.4, 47.5] },
  CHE: { at: [8.2, 46.8] },
  CZE: { at: [15.3, 49.8] },
  SVK: { at: [19.5, 48.85] },
  POL: { at: [19.2, 52.1] },
  HUN: { at: [20, 47.2] },
  ITA: { at: [11.2, 43.5] },
  GRC: { at: [22.2, 38.8] },
  ROU: { at: [25.9, 45.8] },
  BGR: { at: [25.5, 42.7] },
  MDA: { at: [29, 46.7], tag: [31.4, 44.3] },
  UKR: { at: [31.2, 49.2] },
  TUR: { at: [32.4, 39.2] },
}

/** Os países que no mapa inteiro mal se veem num telemóvel: o número e o nome vão na aproximação. */
const balkansLabels: Readonly<Record<string, Point>> = {
  SVN: [14.75, 46.12],
  HRV: [16.75, 45.6],
  BIH: [17.75, 44.2],
  SRB: [20.75, 44.1],
  KOS: [20.9, 42.72],
  ALB: [20, 40.75],
  MKD: [21.8, 41.55],
}

export const europeLabelPlaces: readonly MapLabel[] = Object.entries(europeLabels).map(
  ([code, { at, tag }]) =>
    tag
      ? { code, ...placeIn(europeView, tag), anchor: placeIn(europeView, at) }
      : { code, ...placeIn(europeView, at) },
)
export const balkansLabelPlaces: readonly MapLabel[] = Object.entries(balkansLabels).map(
  ([code, at]) => ({ code, ...placeIn(balkansView, at) }),
)

/** O quadro das ilhas do Atlântico, no canto de baixo, por cima do Norte de África. A mesma escala do mapa. */
export const islandsBox: MapView = { x: -2010, y: 1655, width: 1830, height: 465 }
const islandGroups = {
  azores: { code: 'PRT', name: 'Açores', centre: [-28, 38.4], x: -1690 },
  madeira: { code: 'PRT', name: 'Madeira', centre: [-17, 32.75], x: -1120 },
  canaries: { code: 'ESP', name: 'Canárias', centre: [-15.8, 28.4], x: -510 },
} as const
export type IslandGroup = keyof typeof islandGroups

export function islandScene(shapes: Readonly<Record<IslandGroup, readonly MapRing[]>>) {
  return (Object.keys(islandGroups) as IslandGroup[]).map((key) => {
    const { code, name, centre, x } = islandGroups[key]
    return {
      key,
      code,
      name,
      path: shapePath(shapes[key], projectionAt(centre[0], centre[1]), [x, islandsBox.y + 320]),
      /** O sítio do nome, em percentagem do mapa inteiro. */
      label: percentOf(europeView, x, islandsBox.y + 110),
    }
  })
}

/** As cores dos três formatos (azul e coral da marca, mais um âmbar): três tons afastados. O padrão distingue-os sem a cor. */
export const formatPaints = {
  'duas-voltas': { kind: 'solid', base: '#85a2d4', mark: '#85a2d4' },
  'mais-voltas': { kind: 'hatch', base: '#fdeebf', mark: '#dba520' },
  'fase-final': { kind: 'dots', base: '#fdb4a6', mark: '#b23b21' },
} as const
/** Os países que não entram: cinzento liso, sem número. */
export const contextPaint = '#e3e7ee'

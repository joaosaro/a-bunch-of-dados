// Geometria da cobra dos campeões: uma fita contínua com um troço por época, que engorda quando um clube manda. Só
// contas, sem DOM nem React: o mesmo desenho serve a página sem JavaScript, a impressão e a animação.
import { clubLetters, type Champion, type Club, type Span } from '../campeonatos/campeonatos'

type Point = { x: number; y: number }
type Anchor = 'start' | 'middle' | 'end'

/** Onde fica uma etiqueta: posição da primeira linha e alinhamento. */
type LabelPlace = Point & { anchor: Anchor }
/** A etiqueta de uma chegada e a seta: de onde parte e quanto encurva (o sinal diz para que lado). */
type ArrivalPlace = LabelPlace & { from: readonly [number, number]; bow: number; note: NotePlace }
/**
 * Onde abre a explicação: canto esquerdo e limite de cima (ou de baixo, com `up`). Longe das épocas que conta, que ficam
 * destacadas na cobra.
 */
type NotePlace = { x: number; y: number; up?: boolean }

export type SnakeLayout = {
  key: 'wide' | 'narrow'
  width: number
  height: number
  /** A fita: linhas que vão e voltam entre `left` e `right`, com cantos de raio `corner`. */
  left: number
  right: number
  top: number
  rowGap: number
  rows: number
  corner: number
  /** Meia grossura: `thin` para `from` títulos (ou menos), mais `perTitle` por cada título acima disso. */
  thickness: { thin: number; from: number; perTitle: number }
  /** Quanto a sombra de uma era sai para fora da fita. */
  halo: number
  /** O tamanho da letra e o do nome escrito na fita. */
  letter: { min: number; max: number }
  name: number
  type: {
    era: number
    eraDetail: number
    quiet: number
    decade: number
    arrival: number
    detail: number
  }
  /** Colocadas à mão; os testes confirmam que nada se sobrepõe nem sai do desenho. */
  periods: readonly LabelPlace[]
  arrivals: Readonly<Record<string, ArrivalPlace>>
  /** O lado da fita em que se escreve cada década: 1 à direita de quem avança, −1 à esquerda. */
  decades: Readonly<Record<number, 1 | -1>>
}

const start = (x: number, y: number): LabelPlace => ({ x, y, anchor: 'start' })
const end = (x: number, y: number): LabelPlace => ({ x, y, anchor: 'end' })
const arrival = (
  place: LabelPlace,
  from: readonly [number, number],
  bow: number,
  note: NotePlace,
): ArrivalPlace => ({ ...place, from, bow, note })

/** Ecrã largo: cinco linhas, com as curvas em semicírculo. */
export const wideSnake: SnakeLayout = {
  key: 'wide',
  width: 930,
  height: 842,
  left: 130,
  right: 782,
  top: 84,
  rowGap: 164,
  rows: 5,
  corner: 82,
  thickness: { thin: 10.2, from: 4, perTitle: 6 },
  halo: 8,
  letter: { min: 11.5, max: 15 },
  name: 16,
  type: { era: 21, eraDetail: 13.5, quiet: 13.5, decade: 12.5, arrival: 14.5, detail: 13 },
  periods: [
    start(130, 48),
    start(550, 30),
    start(640, 296),
    end(452, 168),
    start(300, 374),
    start(748, 364),
    start(230, 694),
  ],
  arrivals: {
    'ribeiro-ferreira': arrival(start(470, 151), [700, 134], 0.2, { x: 390, y: 179 }),
    'otto-gloria': arrival(start(502, 197), [608, 192], -0.12, { x: 502, y: 294 }),
    guttmann: arrival(start(556, 324), [550, 320], 0.3, { x: 556, y: 352 }),
    pedroto: arrival(start(300, 484), [294, 480], 0.3, { x: 300, y: 512 }),
    'pinto-da-costa': arrival(start(574, 484), [568, 480], 0.3, { x: 574, y: 372, up: true }),
    vieira: arrival(start(372, 650), [366, 646], 0.25, { x: 600, y: 624 }),
    jesus: arrival(start(142, 650), [136, 646], 0.2, { x: 142, y: 632, up: true }),
    amorim: arrival(start(520, 812), [514, 808], 0.3, { x: 520, y: 702, up: true }),
  },
  decades: {
    1940: -1,
    1950: -1,
    1960: 1,
    1970: -1,
    1980: -1,
    1990: -1,
    2000: 1,
    2010: -1,
    2020: -1,
  },
}

/** Telemóvel: sete linhas com cerca de dez épocas cada e espaço entre elas para as chegadas. */
export const narrowSnake: SnakeLayout = {
  key: 'narrow',
  width: 320,
  height: 1042,
  left: 66,
  right: 254,
  top: 72,
  rowGap: 150,
  rows: 7,
  corner: 42,
  thickness: { thin: 9, from: 4, perTitle: 3 },
  halo: 2.8,
  letter: { min: 11.5, max: 13 },
  name: 12,
  type: { era: 16, eraDetail: 12, quiet: 12, decade: 11.5, arrival: 12.5, detail: 12 },
  periods: [
    start(50, 46),
    end(264, 116),
    start(46, 270),
    start(34, 416),
    start(80, 492),
    start(104, 622),
    start(54, 918),
  ],
  arrivals: {
    'ribeiro-ferreira': arrival(start(34, 160), [248, 155], -0.15, { x: 8, y: 252 }),
    'otto-gloria': arrival(start(122, 262), [116, 258], 0.25, { x: 8, y: 342 }),
    guttmann: arrival(start(84, 308), [78, 303], 0.2, { x: 8, y: 398 }),
    pedroto: arrival(start(84, 448), [208, 470], -0.2, { x: 8, y: 430, up: true }),
    'pinto-da-costa': arrival(start(104, 574), [98, 570], 0.2, { x: 8, y: 500, up: true }),
    vieira: arrival(start(54, 730), [204, 752], -0.2, { x: 8, y: 712, up: true }),
    jesus: arrival(start(112, 872), [106, 868], -0.3, { x: 8, y: 786, up: true }),
    amorim: arrival(start(112, 1014), [106, 1010], 0.25, { x: 8, y: 948, up: true }),
  },
  decades: {
    1940: -1,
    1950: 1,
    1960: -1,
    1970: -1,
    1980: 1,
    1990: -1,
    2000: 1,
    2010: 1,
    2020: -1,
  },
}

/** O que a linha do meio da fita precisa de saber. */
export type CurveLayout = Pick<SnakeLayout, 'left' | 'right' | 'top' | 'rowGap' | 'rows' | 'corner'>

export type CurvePoint = Point & {
  /** Para onde a cobra avança (vetor de comprimento 1). */
  tx: number
  ty: number
}
export type SnakeCurve = { length: number; at: (distance: number) => CurvePoint }

/** A linha do meio da fita. Guarda a distância de cada ponto, para os troços terem todos o mesmo comprimento. */
export function snakeCurve(layout: CurveLayout): SnakeCurve {
  const points: Array<Point & { distance: number }> = []
  const add = (x: number, y: number) => {
    const last = points.at(-1)
    const step = last ? Math.hypot(x - last.x, y - last.y) : 0
    if (!last || step > 0.01) {
      points.push({ x, y, distance: (last?.distance ?? 0) + step })
    }
  }
  const line = (x1: number, y1: number, x2: number, y2: number) => {
    const steps = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 2))
    for (let step = 0; step <= steps; step += 1) {
      add(x1 + ((x2 - x1) * step) / steps, y1 + ((y2 - y1) * step) / steps)
    }
  }
  const { left, right, corner, rowGap } = layout
  const quarter = (cx: number, cy: number, side: number, from: number) => {
    for (let step = 0; step <= 30; step += 1) {
      const angle = from + (Math.PI / 2) * (step / 30)
      add(cx + side * corner * Math.cos(angle), cy + corner * Math.sin(angle))
    }
  }
  for (let row = 0; row < layout.rows; row += 1) {
    const y = layout.top + row * rowGap
    const side = row % 2 === 0 ? 1 : -1
    const [from, to] = side === 1 ? [left, right] : [right, left]
    line(from, y, to, y)
    if (row < layout.rows - 1) {
      quarter(to, y + corner, side, -Math.PI / 2)
      line(to + side * corner, y + corner, to + side * corner, y + rowGap - corner)
      quarter(to, y + rowGap - corner, side, 0)
    }
  }
  const { distance: length } = points.at(-1)!
  return {
    length,
    at(distance) {
      const target = Math.max(0, Math.min(length, distance))
      let low = 0
      let high = points.length - 1
      while (high - low > 1) {
        const middle = Math.floor((low + high) / 2)
        if (points[middle]!.distance <= target) {
          low = middle
        } else {
          high = middle
        }
      }
      const [a, b] = [points[low]!, points[high]!]
      const size = b.distance - a.distance
      const share = (target - a.distance) / size
      const [tx, ty] = [(b.x - a.x) / size, (b.y - a.y) / size]
      return { x: a.x + (b.x - a.x) * share, y: a.y + (b.y - a.y) * share, tx, ty }
    },
  }
}

/** A grossura suavizada de uma época: metade dela, um quarto de cada vizinha. Só para a fita não ter degraus. */
export function smoothed(titles: readonly number[], index: number) {
  const at = (position: number) => titles[Math.max(0, Math.min(titles.length - 1, position))]!
  return (at(index - 1) + 2 * at(index) + at(index + 1)) / 4
}

export type SnakeGeometry = {
  layout: SnakeLayout
  curve: SnakeCurve
  /** Comprimento de uma época. */
  unit: number
  count: number
  /** Um ponto a `offset` do meio da fita (positivo: à direita de quem avança), numa posição em épocas. */
  beside: (position: number, offset: number) => Point
  halfWidth: (position: number) => number
}

/** A cobra sem texto: onde passa e que grossura tem, com as posições contadas em épocas (0 = início da primeira). */
export function snakeGeometry(layout: SnakeLayout, titles: readonly number[]): SnakeGeometry {
  const curve = snakeCurve(layout)
  const count = titles.length
  const unit = curve.length / count
  const { thin, from, perTitle } = layout.thickness
  const halfWidth = (position: number) => {
    const middle = Math.max(0, Math.min(count - 1, position - 0.5))
    const index = Math.floor(middle)
    const next = Math.min(count - 1, index + 1)
    const ease = (1 - Math.cos(Math.PI * (middle - index))) / 2
    const value = smoothed(titles, index) * (1 - ease) + smoothed(titles, next) * ease
    // A cauda afila-se na primeira época e meia.
    const tail = Math.min(1, 0.3 + Math.max(0, position) / 1.5)
    return (thin + Math.max(0, value - from) * perTitle) * tail
  }
  const beside = (position: number, offset: number) => {
    const point = curve.at(position * unit)
    return { x: point.x - point.ty * offset, y: point.y + point.tx * offset }
  }
  return { layout, curve, unit, count, beside, halfWidth }
}

const px = (value: number) => Number(value.toFixed(1))
const pair = ({ x, y }: Point) => `${px(x)},${px(y)}`

/** O contorno de uma faixa ao longo da fita, entre duas posições (em épocas). `edges`: as distâncias ao meio da fita. */
export function ribbonPath(
  { unit, beside }: Pick<SnakeGeometry, 'unit' | 'beside'>,
  from: number,
  to: number,
  edges: (position: number) => readonly [number, number],
) {
  const steps = Math.max(2, Math.ceil(((to - from) * unit) / 4))
  const left: string[] = []
  const right: string[] = []
  for (let step = 0; step <= steps; step += 1) {
    const position = from + ((to - from) * step) / steps
    const [first, second] = edges(position)
    left.push(pair(beside(position, first)))
    right.push(pair(beside(position, second)))
  }
  return `M${[...left, ...right.reverse()].join('L')}Z`
}

/** O contorno da fita entre duas posições (em épocas), com uma folga à volta se for preciso. */
export const bandPath = (geometry: SnakeGeometry, from: number, to: number, margin = 0) =>
  ribbonPath(geometry, from, to, (position) => {
    const width = geometry.halfWidth(position) + margin
    return [-width, width]
  })

/** O troço de uma época até `share` (0 a 1). Um corte fino separa-o do anterior, a não ser dentro de uma série. */
export function seasonPath(geometry: SnakeGeometry, index: number, joined: boolean, share = 1) {
  const gap = 1 / geometry.unit
  // Dentro de uma série, os troços sobrepõem-se um pouco, para não se ver a junção.
  const from = index + (joined ? -3 * gap : gap)
  return bandPath(geometry, from, Math.max(from + gap, index + share))
}

/** A sombra de uma era, até `count` épocas desenhadas. */
export const haloPath = (geometry: SnakeGeometry, { from, to }: Span, count = geometry.count) =>
  bandPath(geometry, from, Math.max(from + 0.02, Math.min(to + 1, count)), geometry.layout.halo)

/** Largura de cada letra da Inter a negrito, em partes do tamanho: aproximada, por grupos, um pouco por excesso. */
function letterWidth(letter: string) {
  if (/[iíljI.,·* ]/.test(letter)) {
    return 0.3
  }
  if (/[rtf]/.test(letter)) {
    return 0.4
  }
  if (/[mw→]/i.test(letter)) {
    return 0.9
  }
  return /[A-Z]/.test(letter) ? 0.73 : 0.6
}

/** Largura aproximada de um texto: basta para decidir onde cabe e para os testes verem se algo se sobrepõe. */
export const textWidth = (text: string, size: number, bold = false) =>
  [...text].reduce((sum, letter) => sum + letterWidth(letter), 0) * size * (bold ? 1 : 0.96)

/** A fita é direita entre estas duas posições? */
function isStraight(geometry: SnakeGeometry, from: number, to: number) {
  const a = geometry.curve.at(from * geometry.unit)
  return [0.25, 0.5, 0.75, 1].every((share) => {
    const b = geometry.curve.at((from + (to - from) * share) * geometry.unit)
    return Math.abs(a.tx * b.tx + a.ty * b.ty) > 0.999
  })
}

/**
 * Onde escrever o nome de uma série: no meio, se a fita for direita ou a curva for larga; senão, no troço direito mais
 * perto do meio (as letras amontoam-se numa curva apertada).
 */
function namePlace(geometry: SnakeGeometry, { from, to }: Span, width: number) {
  // Com uma folga, para o nome não ficar encostado ao fim do bloco.
  const half = width / geometry.unit / 2 + 3 / geometry.unit
  const middle = (from + to) / 2
  const options = [middle]
  for (let shift = 0.1; middle - shift - half >= from; shift += 0.1) {
    options.push(middle - shift, middle + shift)
  }
  const place = options.find((option) => isStraight(geometry, option - half, option + half))
  return { middle: place ?? middle, half }
}

export type SnakeText = Point & { text: string; size: number; anchor: Anchor }

/** O nome de uma série, escrito ao longo da fita (sempre da esquerda para a direita). */
function nameOnBand(geometry: SnakeGeometry, streak: Span & { text: string }) {
  const size = geometry.layout.name
  const { middle, half } = namePlace(geometry, streak, textWidth(streak.text, size, true))
  const reversed = geometry.curve.at(middle * geometry.unit).tx < -0.01
  const steps = 24
  const points = Array.from({ length: steps + 1 }, (_, step) => {
    const share = (step / steps) * 2 - 1
    const position = middle + half * 1.3 * (reversed ? -share : share)
    return geometry.beside(position, size * 0.35 * (reversed ? -1 : 1))
  })
  // O meio do nome, medido na linha do texto: numa curva, ela é mais curta ou mais comprida do que a fita.
  const offset = points
    .slice(1, steps / 2 + 1)
    .reduce(
      (sum, point, index) =>
        sum + Math.hypot(point.x - points[index]!.x, point.y - points[index]!.y),
      0,
    )
  return { text: streak.text, size, path: `M${points.map(pair).join('L')}`, offset: px(offset) }
}

/** Uma seta feita à mão: uma curva com um ligeiro tremor e a ponta aberta. `tremor` muda de seta para seta. */
export function handArrow(from: Point, to: Point, bow: number, tremor: number) {
  const control = {
    x: (from.x + to.x) / 2 - (to.y - from.y) * bow,
    y: (from.y + to.y) / 2 + (to.x - from.x) * bow,
  }
  const steps = 14
  const points = Array.from({ length: steps + 1 }, (_, step) => {
    const t = step / steps
    const shake = step % steps === 0 ? 0 : 0.8
    const mix = (a: number, b: number, c: number) =>
      (1 - t) ** 2 * a + 2 * (1 - t) * t * b + t ** 2 * c
    return {
      x: mix(from.x, control.x, to.x) + Math.sin(step * 0.9 + tremor) * shake,
      y: mix(from.y, control.y, to.y) + Math.cos(step * 1.1 + tremor) * shake,
    }
  })
  const curves = points.slice(1, -1).map((point, index) => {
    const next = points[index + 2]!
    return `Q${pair(point)} ${px((point.x + next.x) / 2)},${px((point.y + next.y) / 2)}`
  })
  const near = points[steps - 3]!
  const angle = Math.atan2(to.y - near.y, to.x - near.x)
  const barb = (turn: number, length: number) =>
    pair({ x: to.x - length * Math.cos(angle + turn), y: to.y - length * Math.sin(angle + turn) })
  return {
    points,
    shaft: `M${pair(from)}${curves.join('')}L${pair(to)}`,
    tip: `M${barb(0.55, 10)}L${pair(to)}L${barb(-0.42, 11.5)}`,
  }
}

export type SnakePeriod = Span & { label: string; detail?: string; owner: Club | null }
export type SnakeArrival = {
  id: string
  /** Em épocas: 12 é o início da 13.ª; 11,5, o meio da 12.ª. */
  position: number
  name: string
  /** O nome no telemóvel, se o outro não couber. */
  shortName?: string
  detail: string
  open: boolean
}
export type SnakeData = {
  /** Por época: a letra do campeão e os títulos do clube mais ganhador nas 10 épocas à volta. */
  letters: readonly string[]
  titles: readonly number[]
  firstYear: number
  streaks: ReadonlyArray<Span & { text: string }>
  periods: readonly SnakePeriod[]
  arrivals: readonly SnakeArrival[]
}

/** Dos campeões, dos períodos e das séries do artigo para o que a cobra desenha. */
export const snakeData = ({
  seasons,
  streaks,
  periods,
  arrivals,
}: {
  seasons: readonly Champion[]
  streaks: ReadonlyArray<Span & { club: Club; name: string }>
  periods: readonly SnakePeriod[]
  arrivals: readonly SnakeArrival[]
}): SnakeData => ({
  letters: seasons.map((season) => clubLetters[season.champion]),
  titles: seasons.map((season) => season.around.titles),
  firstYear: seasons[0]!.year,
  streaks: streaks.map(({ from, to, club, name }) => ({ from, to, text: `${club} · ${name}` })),
  periods,
  arrivals,
})

/** Espaço do «i» a seguir ao nome de quem chega (o botão que abre a explicação fica por cima do texto). */
export const infoMark = { gap: 6, size: 15 } as const

/** Espaço entre a ponta da seta e a fita. */
const arrowGap = 5

/** Tudo o que a cobra desenha, com a posição (`at`, em épocas) a partir da qual cada coisa aparece. */
export function snakeScene(layout: SnakeLayout, data: SnakeData) {
  const geometry = snakeGeometry(layout, data.titles)
  const { type } = layout
  const streakOf = (index: number) =>
    data.streaks.find((streak) => index >= streak.from && index <= streak.to)
  const joined = (index: number) => {
    const streak = streakOf(index)
    return streak !== undefined && index > streak.from
  }

  const eras = data.periods.filter((period) => period.owner !== null)
  /** Até onde a cobra ocupa espaço: a fita e, numa era, a sombra. */
  const outerWidth = (position: number) =>
    geometry.halfWidth(position) +
    (eras.some(({ from, to }) => position >= from - 0.2 && position <= to + 1.2) ? layout.halo : 0)

  const letters = data.letters.flatMap((text, index) => {
    if (streakOf(index)) {
      return []
    }
    const position = index + 0.5
    const size = Math.max(
      layout.letter.min,
      Math.min(layout.letter.max, geometry.halfWidth(position) * 0.95),
    )
    const point = geometry.beside(position, 0)
    return [
      {
        index,
        at: index + 1,
        text,
        size,
        x: px(point.x),
        y: px(point.y + size * 0.36),
        anchor: 'middle' as const,
      },
    ]
  })

  const names = data.streaks.map((streak) => ({
    index: streak.from,
    at: streak.to + 1,
    // As posições contam-se a partir do início da época: a última vai até ao início da seguinte.
    ...nameOnBand(geometry, { from: streak.from, to: streak.to + 1, text: streak.text }),
  }))

  const decades = Object.entries(layout.decades).map(([year, side]) => {
    const position = Number(year) - data.firstYear
    const size = type.decade
    const point = geometry.curve.at(position * geometry.unit)
    const width = textWidth(year, size)
    // Afasta o texto o que for preciso para a caixa dele não tocar na fita, seja qual for o sentido.
    const clear =
      outerWidth(position) + 5 + (Math.abs(point.ty) * width) / 2 + Math.abs(point.tx) * size * 0.4
    const place = geometry.beside(position, side * clear)
    return {
      at: position,
      text: year,
      size,
      anchor: 'middle' as const,
      x: px(place.x),
      y: px(place.y + size * 0.36),
    }
  })

  const periods = data.periods.map((period, index) => {
    const place = layout.periods[index]!
    return {
      ...place,
      at: period.from + 1,
      index: period.from,
      owner: period.owner,
      text: period.label,
      size: period.owner ? type.era : type.quiet,
      detail: period.detail,
      detailSize: type.eraDetail,
      detailY: place.y + type.eraDetail * 1.25,
    }
  })

  const arrivals = data.arrivals.map((item, index) => {
    const place = layout.arrivals[item.id]
    if (!place) {
      throw new Error(`Chegada sem lugar na cobra: ${item.id}`)
    }
    const [x, y] = place.from
    const target = geometry.curve.at(item.position * geometry.unit)
    const side = Math.sign((x - target.x) * -target.ty + (y - target.y) * target.tx) || 1
    const touch = geometry.beside(item.position, side * (outerWidth(item.position) + arrowGap))
    const name = layout.key === 'narrow' ? (item.shortName ?? item.name) : item.name
    const nameWidth = textWidth(name, type.arrival, true)
    const width = Math.max(
      nameWidth + infoMark.gap + infoMark.size,
      textWidth(item.detail, type.detail),
    )
    const detailY = place.y + type.detail * 1.28
    const top = place.y - type.arrival
    return {
      id: item.id,
      /** A área do botão, por cima do nome e da conta, e onde fica o «i» dentro dela. */
      hit: {
        x: place.x,
        y: top,
        width,
        height: detailY + type.detail * 0.3 - top,
        info: nameWidth + infoMark.gap,
      },
      at: item.position,
      open: item.open,
      note: place.note,
      text: name,
      x: place.x,
      y: place.y,
      anchor: place.anchor,
      size: type.arrival,
      detail: item.detail,
      detailSize: type.detail,
      detailY,
      touch,
      arrow: handArrow({ x, y }, touch, place.bow, index),
    }
  })

  return {
    layout,
    geometry,
    outerWidth,
    joined,
    halos: eras.map(({ from, to, owner }) => ({
      from,
      to,
      owner: owner!,
      path: haloPath(geometry, { from, to }),
    })),
    seasons: data.letters.map((_, index) => ({
      index,
      path: seasonPath(geometry, index, joined(index)),
    })),
    letters,
    names,
    decades,
    periods,
    arrivals,
  }
}
export type SnakeScene = ReturnType<typeof snakeScene>

/** A cobra inteira cresce em cerca de dez segundos, sempre à mesma velocidade. */
export const growthMs = 10_000
export const snakeCountAt = (elapsed: number, count: number) =>
  Math.max(0, Math.min(count, (elapsed / growthMs) * count))

/** O desenho do gráfico da população e do número de clubes: uma faixa por número de clubes, os países pela população. */
export type PopulationClubsItem = { code: string; country: string; clubs: number; people: number }

/** As pontas do eixo, em habitantes. A escala é logarítmica: a mesma distância é a mesma multiplicação. */
const domain = [1.2e6, 1e8] as const
/** Cada marca é o dobro da anterior: passos iguais no desenho, como diz a linha de tendência. */
export const populationTicks = [1.5e6, 3e6, 6e6, 12e6, 24e6, 48e6, 96e6] as const
/** A posição de uma população no eixo, de 0 a 1. */
export const populationAt = (people: number) =>
  Math.log(people / domain[0]) / Math.log(domain[1] / domain[0])

/** Largura de um nome com o seu símbolo, em píxeis, a 12 px: por excesso, para os nomes nunca se tocarem. */
const labelWidth = (country: string) => 24 + country.length * 6.7

export type PlacedCountry = {
  code: string
  /** O centro do símbolo, em percentagem da largura. */
  left: number
  /** A linha dentro da faixa, a contar de cima; as linhas ficam centradas na faixa. */
  row: number
  /** Com o nome ao lado do símbolo. */
  named: boolean
  /** O nome fica à esquerda do símbolo, quando à direita não cabe. */
  flipped: boolean
}
export type ClubsBand = { clubs: number; places: readonly PlacedCountry[] }

/** Entre duas faixas seguidas. Têm todas a mesma altura, para uma reta em clubes ser uma reta no desenho. */
const clubsStep = 2

/**
 * Faixas da liga maior para a mais pequena, e quantas linhas cada uma tem de ter. `width` é a menor largura, em píxeis, em que o
 * desenho se usa; `isNamed` diz que países levam o nome.
 */
export function layoutPopulationClubs(
  items: readonly PopulationClubsItem[],
  { width, isNamed = () => true }: { width: number; isNamed?: (code: string) => boolean },
): { rows: number; bands: ClubsBand[] } {
  const sizes = items.map((item) => item.clubs)
  const [least, most] = [Math.min(...sizes), Math.max(...sizes)]
  const drawn = Array.from({ length: (most - least) / clubsStep + 1 }, (_, index) => {
    const clubs = most - index * clubsStep
    const rowEnds: number[] = []
    const places = items
      .filter((item) => item.clubs === clubs)
      .map((item) => {
        const x = populationAt(item.people) * width
        const named = isNamed(item.code)
        const size = named ? labelWidth(item.country) : 14
        const flipped = named && x - 9 + size > width
        const nameStart = flipped ? x + 9 - size : x - 9
        const start = named ? nameStart : x - 7
        return { code: item.code, x, named, flipped, start, size }
      })
      .sort((a, b) => a.start - b.start)
      .map(({ code, x, named, flipped, start, size }) => {
        const free = rowEnds.findIndex((end) => end <= start)
        const row = free === -1 ? rowEnds.length : free
        rowEnds[row] = start + size
        return { code, left: (x / width) * 100, row, named, flipped }
      })
    return { clubs, places, used: rowEnds.length }
  })
  const rows = Math.max(...drawn.map((band) => band.used))
  return {
    rows,
    bands: drawn.map(({ clubs, places, used }) => ({
      clubs,
      places: places.map((place) => ({ ...place, row: place.row + (rows - used) / 2 })),
    })),
  }
}

export type ClubsTrend = { intercept: number; perDoubling: number }
/** O número de clubes que a regressão dá a uma população. */
export const clubsOnTrend = ({ intercept, perDoubling }: ClubsTrend, people: number) =>
  intercept + perDoubling * Math.log2(people / 1e6)

/** A linha de tendência, do país menos para o mais populoso, em percentagem do desenho. */
export function trendLine(items: readonly PopulationClubsItem[], trend: ClubsTrend) {
  const sizes = items.map((item) => item.clubs)
  const [least, most] = [Math.min(...sizes), Math.max(...sizes)]
  const point = (people: number) => ({
    x: populationAt(people) * 100,
    y:
      (((most - clubsOnTrend(trend, people)) / clubsStep + 0.5) /
        ((most - least) / clubsStep + 1)) *
      100,
  })
  const people = items.map((item) => item.people)
  return { from: point(Math.min(...people)), to: point(Math.max(...people)) }
}

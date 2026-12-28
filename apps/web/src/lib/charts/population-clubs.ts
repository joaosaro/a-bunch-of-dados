/** O desenho do gráfico da população e do número de clubes: uma faixa por número de clubes, os países pela população. */
export type PopulationClubsItem = { code: string; country: string; clubs: number; people: number }

/** As pontas do eixo, em habitantes. A escala é logarítmica: a mesma distância é a mesma multiplicação. */
const domain = [1.2e6, 1e8] as const
export const populationTicks = [2e6, 5e6, 1e7, 2e7, 5e7] as const
/** A posição de uma população no eixo, de 0 a 1. */
export const populationAt = (people: number) =>
  Math.log(people / domain[0]) / Math.log(domain[1] / domain[0])

/** Largura de um nome com o seu símbolo, em píxeis, a 12 px: por excesso, para os nomes nunca se tocarem. */
const labelWidth = (country: string) => 24 + country.length * 6.7

export type PlacedCountry = {
  code: string
  /** O centro do símbolo, em percentagem da largura. */
  left: number
  /** A linha dentro da faixa, a contar de cima. */
  row: number
  /** O nome fica à esquerda do símbolo, quando à direita não cabe. */
  flipped: boolean
}
export type ClubsBand = { clubs: number; rows: number; places: readonly PlacedCountry[] }

/** Faixas da liga maior para a mais pequena. `width` é a menor largura, em píxeis, em que o desenho se usa. */
export function layoutPopulationClubs(
  items: readonly PopulationClubsItem[],
  width: number,
): ClubsBand[] {
  const sizes = [...new Set(items.map((item) => item.clubs))].sort((a, b) => b - a)
  return sizes.map((clubs) => {
    const rowEnds: number[] = []
    const places = items
      .filter((item) => item.clubs === clubs)
      .map((item) => {
        const x = populationAt(item.people) * width
        const size = labelWidth(item.country)
        const flipped = x - 9 + size > width
        return { ...item, x, flipped, start: flipped ? x + 9 - size : x - 9, size }
      })
      .sort((a, b) => a.start - b.start)
      .map(({ code, x, flipped, start, size }) => {
        const free = rowEnds.findIndex((end) => end <= start)
        const row = free === -1 ? rowEnds.length : free
        rowEnds[row] = start + size
        return { code, left: (x / width) * 100, row, flipped }
      })
    return { clubs, rows: rowEnds.length, places }
  })
}

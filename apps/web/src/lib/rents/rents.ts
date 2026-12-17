// Rendas e salários por local: contas e formas dos dados que os gráficos do artigo `rendas-evolucao` usam.

import { formatInteger } from '../format'

export type Place = 'Portugal' | 'Lisboa' | 'Porto' | 'Coimbra' | 'Braga' | 'Faro'

/** A ordem dos painéis: o país primeiro, depois os concelhos pela ordem do artigo. */
export const rentPlaces: readonly Place[] = [
  'Portugal',
  'Lisboa',
  'Porto',
  'Coimbra',
  'Braga',
  'Faro',
]

/** Subida relativa de um valor para outro: 100 → 172 dá 0,72. */
export const rise = (from: number, to: number) => to / from - 1

/** Subida em % inteira, com sinal: 1,717 → «+172%»; −0,03 → «−3%». */
export function signedPct(change: number) {
  const points = Math.round(change * 100)
  if (points === 0) {
    return '0%'
  }
  return `${points > 0 ? '+' : '−'}${formatInteger(Math.abs(points))}%`
}

/** Fração em % inteira: 0,623 → «62%». */
export const wholeShare = (share: number) => `${formatInteger(share * 100)}%`

/** A subida real de uma renda conhecida só por escalões, contra a do salário. */
export type RiseRange = {
  place: Place
  from: number
  to: number
  realRise: number
  realRiseLow: number
  realRiseHigh: number
  realWageRise: number
}

export type RiseVerdict = 'above' | 'within' | 'below'

/** Só há resposta segura quando a subida do salário fica fora de todas as subidas possíveis da renda. */
export function riseVerdict({ realRiseLow, realRiseHigh, realWageRise }: RiseRange): RiseVerdict {
  if (realRiseLow > realWageRise) {
    return 'above'
  }
  return realRiseHigh < realWageRise ? 'below' : 'within'
}

/** As duas maneiras de ver os euros: descontada a inflação (euros de 2025) ou em euros de cada ano. */
export type Basis = 'real' | 'nominal'
/** Uma versão de cada coisa para cada maneira de ver os euros. */
export type ByBasis<T> = Readonly<Record<Basis, T>>
export const byBasis = <T>(make: (basis: Basis) => T): ByBasis<T> => ({
  real: make('real'),
  nominal: make('nominal'),
})

/** Um ponto de uma linha, em fração: uma subida ou uma parte do salário. */
export type RisePoint = { place: Place; year: number; value: number; estimated: boolean }

type StockDatum = { place: Place; year: number; rent: number; realRent: number; kind: string }
type WageDatum = {
  place: Place
  year: number
  mean: number
  realMean: number
  kind: 'observado' | 'estimativa'
}

/**
 * A renda média de todos os contratos em parte do salário médio do mesmo ano e local. O salário vai repartido por 12 meses
 * (`paymentsPerYear` pagamentos por ano), para se comparar com uma renda que se paga 12 vezes.
 */
export function stockShares(
  rents: readonly StockDatum[],
  wages: readonly WageDatum[],
  { from, to, paymentsPerYear }: { from: number; to: number; paymentsPerYear: number },
): RisePoint[] {
  return rents
    .filter((row) => row.year >= from && row.year <= to)
    .flatMap((row) => {
      const wage = wages.find((item) => item.place === row.place && item.year === row.year)
      return wage
        ? [
            {
              place: row.place,
              year: row.year,
              value: row.realRent / ((wage.realMean * paymentsPerYear) / 12),
              estimated: row.kind === 'estimativa',
            },
          ]
        : []
    })
}

/** O salário médio em euros reais por mês, com os pagamentos do ano repartidos por 12 meses. */
export function wageEuros(
  wages: readonly WageDatum[],
  { from, to, paymentsPerYear }: { from: number; to: number; paymentsPerYear: number },
): EuroPoint[] {
  return wages
    .filter((row) => row.year >= from && row.year <= to)
    .map((row) => ({
      place: row.place,
      year: row.year,
      euros: (row.realMean * paymentsPerYear) / 12,
      estimated: row.kind === 'estimativa',
    }))
}

/** Um ponto em euros por mês (o gráfico de stock contra fluxo). */
export type EuroPoint = { place: Place; year: number; euros: number; estimated: boolean }

type LeaseDatum = { place: Place; year: number; method: string; rent: number; realRent: number }

const toTens = (value: number) => Math.round(value / 10) * 10

/** A renda mediana dos Censos pronta para o gráfico: às dezenas, porque é calculada dentro de um escalão. */
export function roundedMedians(
  rows: readonly Omit<StockDatum, 'kind'>[],
): Array<StockDatum & { kind: 'observado' }> {
  return rows.map(({ place, year, rent, realRent }) => ({
    place,
    year,
    rent: toTens(rent),
    realRent: toTens(realRent),
    kind: 'observado',
  }))
}

/**
 * Stock contra fluxo, em euros por mês: a renda de todos os contratos e a de um contrato novo, que muda de
 * metodologia em `link` (as duas têm valor nesse ano: as linhas não se emendam).
 */
export function stockAndFlow(
  rents: readonly StockDatum[],
  leases: readonly LeaseDatum[],
  {
    from,
    link,
    old,
    current,
    basis,
  }: { from: number; link: number; old: string; current: string; basis: Basis },
) {
  const euros = (row: { rent: number; realRent: number }) =>
    basis === 'real' ? row.realRent : row.rent
  const lease = (rows: readonly LeaseDatum[]) =>
    rows.map((row): EuroPoint => ({
      place: row.place,
      year: row.year,
      euros: euros(row),
      estimated: false,
    }))
  return {
    stock: rents
      .filter((row) => row.year >= from)
      .map((row): EuroPoint => ({
        place: row.place,
        year: row.year,
        euros: euros(row),
        estimated: row.kind === 'estimativa',
      })),
    old: lease(leases.filter((row) => row.method === old && row.year <= link)),
    current: lease(leases.filter((row) => row.method === current && row.year >= link)),
  }
}

/** A renda inferida depois do último Censo: o ponto de partida (Censo) e o valor inferido, com o intervalo. */
export type InferredPoint = {
  place: Place
  from: { year: number; value: number }
  year: number
  value: number
  low: number
  high: number
}

type InferredDatum = { place: Place; year: number; rent: number; low: number; high: number }

/**
 * Liga o último Censo ao valor inferido. `from` é a renda do Censo na vista pedida; o valor inferido já está nos euros do
 * último ano, iguais nas duas vistas.
 */
export function inferredFrom(
  rows: readonly InferredDatum[],
  rents: readonly Omit<StockDatum, 'kind'>[],
  { census, basis }: { census: number; basis: Basis },
): InferredPoint[] {
  return rows.map((row) => {
    const last = rents.find((item) => item.place === row.place && item.year === census)!
    return {
      place: row.place,
      from: { year: census, value: basis === 'real' ? last.realRent : last.rent },
      year: row.year,
      value: row.rent,
      low: row.low,
      high: row.high,
    }
  })
}

/** Uma barra do peso no salário: a parte do salário que leva a renda, no ano inicial e no final. */
export type BurdenBar = {
  place: Place
  wage: 'median' | 'mean'
  before: number
  after: number
  rent: number
}

type BurdenDatum = {
  place: Place
  year: number
  method: string
  rent: number
  shareOfMean: number
  shareOfMedian: number | null
}

/**
 * A parte do salário médio que leva um contrato novo, ano a ano. A metodologia muda no ano de ligação, que aparece nas
 * duas linhas: não se emendam.
 */
export function leaseShares(
  rows: ReadonlyArray<BurdenDatum & { wageKind: 'observado' | 'estimativa' }>,
  { link, old, current }: { link: number; old: string; current: string },
) {
  const line = (method: string, inRange: (year: number) => boolean) =>
    rows
      .filter((row) => row.method === method && inRange(row.year))
      .map((row): RisePoint => ({
        place: row.place,
        year: row.year,
        value: row.shareOfMean,
        estimated: row.wageKind === 'estimativa',
      }))
  return {
    old: line(old, (year) => year <= link),
    current: line(current, (year) => year >= link),
  }
}

/** As barras do peso no salário (salário mediano e médio por local), do local onde a renda mais pesa para o que menos pesa. */
export function burdenBars(
  rows: readonly BurdenDatum[],
  { method, from, to }: { method: string; from: number; to: number },
): BurdenBar[] {
  const at = (place: Place, year: number) =>
    rows.find((row) => row.place === place && row.year === year && row.method === method)
  return rentPlaces
    .flatMap((place) => {
      const first = at(place, from)
      const last = at(place, to)
      if (first?.shareOfMedian == null || last?.shareOfMedian == null) {
        return []
      }
      return [
        {
          median: last.shareOfMedian,
          bars: [
            {
              place,
              wage: 'median' as const,
              before: first.shareOfMedian,
              after: last.shareOfMedian,
              rent: last.rent,
            },
            {
              place,
              wage: 'mean' as const,
              before: first.shareOfMean,
              after: last.shareOfMean,
              rent: last.rent,
            },
          ],
        },
      ]
    })
    .sort((a, b) => b.median - a.median)
    .flatMap((group) => group.bars)
}

/** A resposta por extenso, na tabela dos contratos recentes. */
export const verdictText: Readonly<Record<RiseVerdict, string>> = {
  above: 'subiu mais do que o salário',
  within: 'não dá para dizer',
  below: 'subiu menos do que o salário',
}

// Contas do artigo sobre natalidade. Sem React: recebem as linhas dos dados gerados pelo script
// (scripts/build-natalidade.py) e devolvem os números que o texto, os gráficos e as tabelas citam.

import { requireValue } from '../article/data'

export type PopulationBasis = 'definitiva' | 'transição' | 'nova'

export type SeriesYear = {
  year: number
  births: number | null
  crudeBirthRate: number | null
  tfrEurostat: number | null
  tfrIne: number | null
  meanAgeMother: number | null
  meanAgeFirstChild: number | null
  women15to49: number | null
  women15to49Jan: number | null
  populationBasis: PopulationBasis
  status: string
}
export type TfrRevisionRow = {
  year: number
  before: number | null
  beforeAlt: number | null
  revisedIne: number
}
export type PopulationRevisionRow = { date: string; before: number; revised: number }
export type DecompositionRow = {
  from: number
  to: number
  birthsFrom: number
  birthsTo: number
  change: number
  womenEffect: number
  ageStructureEffect: number
  ratesEffect: number
  rebuilt: boolean
  sameSeries: boolean
  sensitivity: boolean
}
export type CounterfactualRow = {
  womenYear: number
  ratesYear: number
  births: number
  actual: number
}
export type MotherYear = {
  year: number
  births: number
  motherPortuguese: number
  motherForeign: number
  motherForeignShare: number
  motherBornPortugal: number | null
  motherBornAbroad: number | null
  motherBornAbroadShare: number | null
}
export type WomenCitizenshipYear = {
  year: number
  total: number
  portuguese: number
  foreign: number
  foreignShare: number
}

/** Arredonda metades para cima (como se arredonda no texto), com `digits` casas. */
export function round(value: number, digits = 0) {
  const factor = 10 ** digits
  return (Math.sign(value) * Math.round(Math.abs(value) * factor + 1e-9)) / factor
}

/** Variação em %, de `from` para `to`. */
export const pctChange = (from: number, to: number) => (to / from - 1) * 100

/** A linha de um ano; falha se não existir, para a página não publicar um buraco. */
export function rowOf<T extends { year: number }>(rows: readonly T[], year: number, label: string) {
  return requireValue(
    rows.find((row) => row.year === year),
    `${label} ${year}`,
  )
}

/** Um valor de um ano da série; falha se for nulo. */
export function valueOf(
  rows: readonly SeriesYear[],
  year: number,
  key: keyof Omit<SeriesYear, 'year' | 'populationBasis' | 'status'>,
) {
  return requireValue(rowOf(rows, year, 'série anual')[key], `série anual ${key} ${year}`)
}

/** O ano com menos nascimentos. */
export function minBirths(rows: readonly SeriesYear[]) {
  const withBirths = rows.filter(
    (row): row is SeriesYear & { births: number } => row.births !== null,
  )
  return withBirths.reduce((best, row) => (row.births < best.births ? row : best))
}

/** O ano com o ISF (INE) mais baixo da série. */
export function minTfr(rows: readonly SeriesYear[]) {
  const withTfr = rows.filter((row): row is SeriesYear & { tfrIne: number } => row.tfrIne !== null)
  return withTfr.reduce((best, row) => (row.tfrIne < best.tfrIne ? row : best))
}

/** O primeiro ano a partir do qual o ISF (INE) fica sempre abaixo do limiar (por omissão, 2,1: substituição das gerações). */
export function firstYearAlwaysBelow(rows: readonly SeriesYear[], threshold: number) {
  const lastAbove = rows.filter((row) => row.tfrIne !== null && row.tfrIne >= threshold).at(-1)
  return requireValue(lastAbove, `ano com ISF acima de ${threshold}`).year + 1
}

/** O mínimo e o máximo de um indicador num intervalo de anos (ambos inclusive). */
export function rangeOf(
  rows: readonly SeriesYear[],
  from: number,
  to: number,
  key: 'meanAgeFirstChild' | 'tfrIne',
) {
  const values = rows
    .filter((row) => row.year >= from && row.year <= to)
    .map((row) => requireValue(row[key], `${key} ${row.year}`))
  return [Math.min(...values), Math.max(...values)] as const
}

/** A linha da decomposição entre dois anos. */
export function decompositionBetween(
  rows: readonly DecompositionRow[],
  from: number,
  to: number,
  { sensitivity = false } = {},
) {
  return requireValue(
    rows.find((row) => row.from === from && row.to === to && row.sensitivity === sensitivity),
    `decomposição ${from}→${to}`,
  )
}

/** Os três efeitos somam a variação (a menos de arredondamentos de 1 nascimento por efeito). */
export const effectsSum = (row: DecompositionRow) =>
  row.womenEffect + row.ageStructureEffect + row.ratesEffect

/** O que domina a variação: as taxas, as mulheres (número e idades) ou nenhum dos dois. */
export function birthsDriver(row: DecompositionRow): 'rates' | 'women' | 'mixed' {
  const women = row.womenEffect + row.ageStructureEffect
  if (row.ratesEffect < 0 && women > 0) {
    return 'women'
  }
  if (row.ratesEffect > 0 && women < 0) {
    return 'rates'
  }
  return 'mixed'
}

/** O contrafactual de dois anos: mulheres de um ano com as taxas de outro. */
export function counterfactualBetween(
  rows: readonly CounterfactualRow[],
  womenYear: number,
  ratesYear: number,
) {
  const row = requireValue(
    rows.find((item) => item.womenYear === womenYear && item.ratesYear === ratesYear),
    `contrafactual ${womenYear}/${ratesYear}`,
  )
  return { ...row, gap: row.births - row.actual, gapPct: pctChange(row.actual, row.births) }
}

/** Pontos de um gráfico de nascimentos e ISF: um por ano, com a base de população (a quebra de série). */
export function birthsTfrRows(rows: readonly SeriesYear[], from: number, to: number) {
  return rows
    .filter((row) => row.year >= from && row.year <= to)
    .map((row) => ({
      year: row.year,
      births: row.births,
      tfr: row.tfrIne,
      basis: row.populationBasis,
    }))
}

/** Nascimentos de mães portuguesas nascidas no estrangeiro, no mínimo: nascidas fora menos de nacionalidade estrangeira. */
export function portugueseBornAbroad(row: MotherYear) {
  return (
    requireValue(row.motherBornAbroad, `mães nascidas no estrangeiro ${row.year}`) -
    row.motherForeign
  )
}

export type RelationYear = {
  year: number
  birthsShare: number
  womenShare: number
  ratio: number
  ageAdjustedRatio: number
  populationBasis: PopulationBasis
}

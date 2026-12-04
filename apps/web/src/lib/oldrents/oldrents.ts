// Contas do artigo sobre as rendas antigas (lei das rendas, parte 3). Sem React: recebem os números dos Censos e da
// PlanAPP gerados pelo script (scripts/build-lei-das-rendas-antigas.py) e devolvem o que o texto, os gráficos e as
// tabelas citam. Os testes comparam estas contas com os CSV publicados.

export type PlanappValue = { key: string; value: number }
export type AgeRow = { age: string; n: number }
export type IncomeRow = { band: string; n: number }

/**
 * Arredonda «à mão», metades para cima, sobre o número tal como está escrito: multiplicar por 10 em vírgula flutuante
 * podia dar 68,4999… e 6,8.
 */
export function round(value: number, digits = 1) {
  const sign = value < 0 ? -1 : 1
  return sign * Number(`${Math.round(Number(`${Math.abs(value)}e${digits}`))}e-${digits}`)
}

export const sum = (values: readonly number[]) => values.reduce((total, value) => total + value, 0)

/** Parte em % de um total, arredondada. */
export const shareOf = (part: number, total: number, digits = 1) =>
  round((part / total) * 100, digits)

/** Variação em % de `from` para `to`, arredondada. */
export const percentChange = (from: number, to: number, digits = 1) =>
  round((to / from - 1) * 100, digits)

/** O valor de uma linha da PlanAPP, ou um erro se faltar (o build falha em vez de publicar um buraco). */
export function planappValue(rows: readonly PlanappValue[], key: string) {
  const row = rows.find((item) => item.key === key)
  if (!row) {
    throw new Error(`Valor da PlanAPP em falta: ${key}`)
  }
  return row.value
}

/** Escalão de renda: limite inferior em euros por mês (0 para «Menos de 20 euros»). */
export function bandLowerBound(label: string) {
  if (/^menos de/i.test(label)) {
    return 0
  }
  const match = /(\d+)/.exec(label)
  if (!match) {
    throw new Error(`Escalão sem número: ${label}`)
  }
  return Number(match[1])
}

/**
 * Rótulo curto de um escalão para dentro dos gráficos, com «€» (como nas páginas publicadas): «De 20 a 49,99 euros»
 * → «20 a 49,99 €»; «Menos de 20 euros» → «Menos de 20 €»; «1000 euros ou mais» → «1000 € ou mais».
 */
export function shortBandLabel(label: string) {
  return label
    .replace(/^De /, '')
    .replace(/ - /, ' a ')
    .replace(/ euros ou mais$/, ' € ou mais')
    .replace(/ euros$/, ' €')
}

/**
 * O escalão por extenso, para o texto: «De 100 a 149,99 euros» → «100 e 149,99 euros» (para «entre … e …») ou, com
 * `joiner` «a», «100 a 149,99 euros».
 */
export function bandRangeText(label: string, joiner: 'e' | 'a' = 'e') {
  return label.replace(/^De /, '').replace(/ a /, ` ${joiner} `)
}

/** Percentagem de cada escalão no total do grupo (uma casa decimal, como no CSV). */
export const bandShares = (counts: readonly number[]) =>
  counts.map((count) => shareOf(count, sum(counts)))

/** Percentagem acumulada até cada escalão (sobre os números exatos, não sobre os arredondados). */
export function cumulativeShares(counts: readonly number[]) {
  const total = sum(counts)
  let running = 0
  return counts.map((count) => {
    running += count
    return shareOf(running, total)
  })
}

/**
 * Parte dos contratos com renda abaixo de um limiar (em euros por mês): soma os escalões que acabam antes do limiar.
 * Só serve se o limiar for o início de um escalão (100 ou 200, por exemplo).
 */
export function shareBelow(bands: readonly string[], counts: readonly number[], threshold: number) {
  const index = bands.findIndex((label) => bandLowerBound(label) === threshold)
  if (index < 1) {
    throw new Error(`Nenhum escalão começa em ${threshold} euros`)
  }
  return shareOf(sum(counts.slice(0, index)), sum(counts))
}

/** O escalão onde cai a mediana (o primeiro com mais de metade dos contratos acumulados). */
export function medianBand(bands: readonly string[], counts: readonly number[]) {
  const half = sum(counts) / 2
  let running = 0
  for (const [index, count] of counts.entries()) {
    running += count
    if (running >= half) {
      return bands[index]!
    }
  }
  throw new Error('Sem escalões')
}

export type RentBandRow = {
  label: string
  shortLabel: string
  count: number
  share: number
  cumulative: number
}

/** Uma linha por escalão, para o gráfico, a descrição e a tabela. */
export function rentBandRows(bands: readonly string[], counts: readonly number[]): RentBandRow[] {
  const shares = bandShares(counts)
  const cumulative = cumulativeShares(counts)
  return bands.map((label, index) => ({
    label,
    shortLabel: shortBandLabel(label),
    count: counts[index]!,
    share: shares[index]!,
    cumulative: cumulative[index]!,
  }))
}

export type BandGroup = {
  /** «Menos de 100 €», «100 a 199,99 €», «400 € ou mais». */
  label: string
  /** Limite inferior do grupo, em euros por mês. */
  from: number
  count: number
  /** Parte do grupo no total, em % (uma casa decimal, sobre as contagens exatas). */
  share: number
}

/**
 * Junta escalões consecutivos do INE em grupos que começam nos limites dados (cada um tem de ser o início de um escalão):
 * com [100, 200, 400], menos de 100, 100 a 199,99, 200 a 399,99 e 400 euros ou mais.
 */
export function groupBands(
  bands: readonly string[],
  counts: readonly number[],
  limits: readonly number[],
): BandGroup[] {
  const starts = limits.map((limit) => {
    const index = bands.findIndex((label) => bandLowerBound(label) === limit)
    if (index < 1) {
      throw new Error(`Nenhum escalão começa em ${limit} euros`)
    }
    return index
  })
  if (starts.some((start, index) => index > 0 && start <= starts[index - 1]!)) {
    throw new Error('Os limites têm de crescer')
  }
  const edges = [0, ...starts, bands.length]
  const total = sum(counts)
  return edges.slice(0, -1).map((start, index) => {
    const end = edges[index + 1]!
    const count = sum(counts.slice(start, end))
    const from = bandLowerBound(bands[start]!)
    const upper = /a ([\d,]+) euros$/.exec(bands[end - 1]!)?.[1]
    let label = `${from} a ${upper} €`
    if (index === 0) {
      label = `Menos de ${limits[0]} €`
    } else if (end === bands.length || !upper) {
      label = `${from} € ou mais`
    }
    return { label, from, count, share: shareOf(count, total) }
  })
}

/** Parte (em %) das pessoas com idade acima de um limite, nas faixas da PlanAPP («71 a 80», «mais de 90»). */
export function shareOverAge(rows: readonly AgeRow[], age: number) {
  const over = rows.filter((row) => {
    const numbers = [...row.age.matchAll(/\d+/g)].map((match) => Number(match[0]))
    const lower = /^até/.test(row.age) ? 0 : Math.min(...numbers)
    return /^mais de/.test(row.age) ? numbers[0]! >= age : lower > age
  })
  return shareOf(sum(over.map((row) => row.n)), sum(rows.map((row) => row.n)))
}

/** Parte (em %) dos agregados com rendimento declarado até ao limite superior de um escalão da PlanAPP («11 285 a 15 992 €»). */
export function shareUpToIncome(rows: readonly IncomeRow[], upperLimit: number) {
  const upper = (band: string) => {
    const numbers = [...band.replaceAll(/(\d) (\d)/g, '$1$2').matchAll(/\d+/g)].map((match) =>
      Number(match[0]),
    )
    return /^mais de/.test(band) ? Infinity : numbers.at(-1)!
  }
  return shareOf(
    sum(rows.filter((row) => upper(row.band) <= upperLimit).map((row) => row.n)),
    sum(rows.map((row) => row.n)),
  )
}

/** Quantos «em cada N» corresponde a uma percentagem («16,4%» → 6), arredondado. */
export const oneInEvery = (percent: number) => Math.round(100 / percent)

/** Número redondo de milhares: 124 083 → 124. */
export const inThousands = (value: number) => Math.round(value / 1000)

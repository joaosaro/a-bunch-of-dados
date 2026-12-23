import { requireValue } from '@/lib/article/data'
import type { Post } from '@/lib/article/post'
import { formatDate } from '@/lib/format'
import { paymentsPerYear } from '@/lib/housing/effort'
import {
  burdenBars,
  byBasis,
  inferredFrom,
  leaseShares,
  rentPlaces,
  rise,
  roundedMedians,
  stockAndFlow,
  stockShares,
  wageEuros,
  type Place,
} from '@/lib/rents/rents'

import {
  burdenArea,
  flowLinkYear,
  flowRises,
  inferenceTests,
  inferredMedians,
  inferredStock,
  localWages,
  medianStock,
  medianTests,
  newLeaseBurden,
  newLeaseRentsByYear,
  recentLeaseRises,
  stockDrivers,
  stockRents,
  stockRiseTopBracket,
  wageEstimate,
  type FlowMethod,
} from './rents-wages-data'

// Escolhas do artigo: os períodos de cada gráfico.
export const census = { first: 2001, middle: 2011, last: 2021 } as const
/** A série dos contratos novos: primeiro e último ano de rendas, e o último ano com salários publicados. */
export const flow = { first: 2017, last: 2025, lastWage: 2024 } as const
/** O peso no salário: o primeiro ano com salário mediano por concelho e o último (estimado). */
export const weight = { first: 2021, steadySince: 2023, last: 2025 } as const
/** O ano dos euros dos valores reais. */
export const realYear = 2025
export const oldMethod: FlowMethod = 'Metodologia 2021'
export const currentMethod: FlowMethod = 'Metodologia 2026'
/** O ano em que o INE publicou o método atual. */
export const methodChangedIn = 2026
export const recentWindow = '10 anos'
/** Factos do Método que não estão nos módulos de dados (dossier, N26, N190 e nota do salário de 2025). */
export const method = {
  activeTenantsBias: 0.14,
  backcastError: 0.0085,
  backcastMax: 0.03,
  /** A subida de 2025 usada em `casa-em-anos-de-salario`, antes de o INE rever o valor. */
  earlierPayGrowth: 0.056,
} as const
export const press = { date: 'julho de 2025', since: 2020 } as const
export const consulted = '2026-12-15'
export const consultedText = formatDate(consulted, { dateStyle: 'long' })
/** Quando mudou um número já publicado (nota no fim do artigo). */
export const correctedText = formatDate('2026-12-23', { dateStyle: 'long' })

const stockAt = (place: Place, year: number) =>
  requireValue(
    stockRents.find((row) => row.place === place && row.year === year),
    `renda média, ${place}, ${year}`,
  )
const rentAt = (place: Place, year: number, name: FlowMethod) =>
  requireValue(
    newLeaseRentsByYear.find(
      (row) => row.place === place && row.year === year && row.method === name,
    ),
    `contratos novos, ${place}, ${year}, ${name}`,
  )
const wageAt = (place: Place, year: number) =>
  requireValue(
    localWages.find((row) => row.place === place && row.year === year),
    `salário, ${place}, ${year}`,
  )
const firstLeaseShare = (place: Place) =>
  requireValue(
    newLeaseBurden.find(
      (row) => row.place === place && row.year === flow.first && row.method === oldMethod,
    ),
    `peso da renda, ${place}, ${flow.first}`,
  ).shareOfMean
/** O peso do primeiro ano no método atual do INE: acerta a renda pela diferença entre os dois métodos em `year`. */
const firstLeaseShareInCurrentMethod = (place: Place, year: number) =>
  (firstLeaseShare(place) * rentAt(place, year, currentMethod).median) /
  rentAt(place, year, oldMethod).median
const burdenAt = (place: Place, year: number) =>
  requireValue(
    newLeaseBurden.find(
      (row) => row.place === place && row.year === year && row.method === currentMethod,
    ),
    `peso da renda, ${place}, ${year}`,
  )
const medianShare = (place: Place, year: number) =>
  requireValue(burdenAt(place, year).shareOfMedian, `peso, ${place}, ${year}`)

/** As subidas dos contratos recentes, por local . */
const riseOf = (place: Place) =>
  requireValue(
    recentLeaseRises.find((row) => row.place === place),
    `subida dos contratos recentes, ${place}`,
  )
/** As subidas dos contratos novos e do salário médio, por local, com as duas metodologias ligadas. */
export const flowRiseOf = (place: Place) =>
  requireValue(
    flowRises.find((row) => row.place === place),
    `subida dos contratos novos, ${place}`,
  )
/** A subida real da renda média de todos os contratos e do salário médio, entre o primeiro e o último Censo. */
export const stockRiseOf = (place: Place) => ({
  rent: rise(stockAt(place, census.first).realRent, stockAt(place, census.last).realRent),
  wage: rise(wageAt(place, census.first).realMean, wageAt(place, census.last).realMean),
})
const methodGap = (place: Place) =>
  rise(
    rentAt(place, flow.lastWage, oldMethod).median,
    rentAt(place, flow.lastWage, currentMethod).median,
  )
const range = (values: readonly number[]) => ({
  low: Math.min(...values),
  high: Math.max(...values),
})
const drivers = requireValue(
  stockDrivers.find((row) => row.place === 'Portugal' && row.to === census.last),
  'novos contra antigos, Portugal',
)
const inferredAt = (place: Place) =>
  requireValue(
    inferredStock.find((row) => row.place === place),
    `renda média inferida, ${place}`,
  )
const testsOf = (to: number) => inferenceTests.filter((row) => row.to === to)

const inferredMedianAt = (place: Place) =>
  requireValue(
    inferredMedians.find((row) => row.place === place),
    `renda mediana inferida, ${place}`,
  )
/** A renda mediana de todos os contratos nos Censos, às dezenas. */
const censusMedians = roundedMedians(medianStock)
const medianAt = (place: Place, year: number) =>
  requireValue(
    censusMedians.find((row) => row.place === place && row.year === year),
    `renda mediana, ${place}, ${year}`,
  ).realRent
const medianTestsOf = (to: number) => medianTests.filter((row) => row.to === to)

/** As linhas e barras dos gráficos, prontas para os componentes, em valores reais e nominais. */
export const stockFlowSeries = byBasis((basis) => ({
  inferred: inferredFrom(inferredStock, stockRents, { census: census.last, basis }),
  ...stockAndFlow(stockRents, newLeaseBurden, {
    from: census.first,
    link: flowLinkYear,
    old: oldMethod,
    current: currentMethod,
    basis,
  }),
}))
/** O primeiro gráfico: a mediana de todos os contratos contra a renda de um contrato novo, também mediana. */
export const medianFlowSeries = byBasis((basis) => ({
  ...stockFlowSeries[basis],
  inferred: inferredFrom(inferredMedians, censusMedians, { census: census.last, basis }),
  stock: stockAndFlow(censusMedians, [], {
    from: census.first,
    link: flowLinkYear,
    old: oldMethod,
    current: currentMethod,
    basis,
  }).stock,
}))
export const stockShareSeries = stockShares(stockRents, localWages, {
  from: census.first,
  to: census.last,
  paymentsPerYear,
})
/** O salário médio ao lado das rendas, em euros reais por mês. */
export const wageEuroSeries = wageEuros(localWages, {
  from: census.first,
  to: flow.last,
  paymentsPerYear,
})
export const leaseShareSeries = leaseShares(newLeaseBurden, {
  link: flowLinkYear,
  old: oldMethod,
  current: currentMethod,
})
export const burden = burdenBars(newLeaseBurden, {
  method: currentMethod,
  from: weight.first,
  to: weight.last,
})

const stockPair = (place: Place) => ({
  first: stockAt(place, census.first),
  last: stockAt(place, census.last),
  newLease: burdenAt(place, census.last).realRent,
  latestLease: burdenAt(place, flow.last).realRent,
})

/** Todos os números que a página cita, calculados a partir dos dados gerados. Reais, salvo indicação. */
export const figures = {
  stock: {
    portugal: {
      ...stockPair('Portugal'),
      ...stockRiseOf('Portugal'),
      nominalRent: rise(
        stockAt('Portugal', census.first).rent,
        stockAt('Portugal', census.last).rent,
      ),
      nominalWage: riseOf('Portugal').wageRise,
    },
    lisbon: stockPair('Lisboa'),
    newShare: drivers.newShare,
    newMean: drivers.realNewMean,
    oldMean: drivers.realOldMean,
  },
  /** A renda média de 2025: inferência nossa, com intervalo, e o teste do método com os Censos. */
  inferred: {
    portugal: inferredAt('Portugal'),
    lisbon: inferredAt('Lisboa'),
    porto: inferredAt('Porto'),
    tests: {
      lastDecade: range(testsOf(census.last).map((row) => row.error)),
      lastDecadeIndex: range(testsOf(census.last).map((row) => row.indexError)),
      firstDecade: range(testsOf(census.middle).map((row) => row.error)),
    },
  },
  /** A renda mediana de todos os contratos: o último Censo, a inferência de 2025 e o teste. */
  median: {
    census: {
      portugal: medianAt('Portugal', census.last),
      lisbon: medianAt('Lisboa', census.last),
    },
    bracket: requireValue(
      medianStock.find((row) => row.place === 'Portugal' && row.year === census.last),
      'escalão da mediana, Portugal',
    ),
    portugal: inferredMedianAt('Portugal'),
    lisbon: inferredMedianAt('Lisboa'),
    porto: inferredMedianAt('Porto'),
    tests: {
      lastDecade: range(medianTestsOf(census.last).map((row) => row.error)),
      firstDecade: range(medianTestsOf(census.middle).map((row) => row.error)),
      blindLast: range(medianTestsOf(census.last).map((row) => row.blindError)),
      blindFirst: range(medianTestsOf(census.middle).map((row) => row.blindError)),
    },
  },
  flow: {
    portugal: flowRiseOf('Portugal'),
    lisbon: flowRiseOf('Lisboa'),
    braga: flowRiseOf('Braga'),
    /** Quanto baixa a subida real se a ligação das metodologias for noutro ano (a maior diferença dos seis). */
    linkSpread: Math.max(...flowRises.map((row) => row.realRiseHigh - row.realRiseLow)),
  },
  burden: {
    area: burdenArea,
    portugal: burdenAt('Portugal', weight.last),
    /** A parte do salário médio no primeiro ano da série (metodologia antiga). */
    first: { portugal: firstLeaseShare('Portugal'), lisbon: firstLeaseShare('Lisboa') },
    /** O mesmo, acertado para o método atual: é o que se compara com o último ano. */
    firstAdjusted: {
      portugal: firstLeaseShareInCurrentMethod('Portugal', flowLinkYear),
      lisbon: firstLeaseShareInCurrentMethod('Lisboa', flowLinkYear),
    },
    /** O acerto feito com a diferença do último ano comum aos dois métodos. */
    firstAdjustedLate: {
      portugal: firstLeaseShareInCurrentMethod('Portugal', flow.lastWage),
      lisbon: firstLeaseShareInCurrentMethod('Lisboa', flow.lastWage),
    },
    lisbon: burdenAt('Lisboa', weight.last),
    porto: burdenAt('Porto', weight.last),
    braga: burdenAt('Braga', weight.last),
    others: range(
      rentPlaces
        .filter((place) => place !== 'Lisboa' && place !== 'Porto')
        .map((place) => medianShare(place, weight.last)),
    ),
  },
  wageEstimate,
  /** Quanto a metodologia atual fica acima da antiga no último ano comum. */
  methodGap: { portugal: methodGap('Portugal'), lisbon: methodGap('Lisboa') },
  topBracket: {
    portugal: stockRiseTopBracket.find((row) => row.place === 'Portugal')!,
    lisbon: stockRiseTopBracket.find((row) => row.place === 'Lisboa')!,
  },
} as const

const f = figures
const stockGap = (place: Place) => stockRiseOf(place).rent - stockRiseOf(place).wage
const shareGain = (place: Place) =>
  requireValue(stockAt(place, census.last).shareOfMean, `peso, ${place}`) -
  requireValue(stockAt(place, census.first).shareOfMean, `peso, ${place}`)
const byFlowRise = [...flowRises].sort((a, b) => b.realRise - a.realRise).map((row) => row.place)

// O texto afirma estas coisas por extenso: se os dados mudarem, o build falha em vez de publicar um erro.
const claims: ReadonlyArray<[boolean, string]> = [
  [
    rentPlaces.every((place) =>
      [flowLinkYear, flow.lastWage].every(
        (year) =>
          burdenAt(place, flow.last).shareOfMean > firstLeaseShareInCurrentMethod(place, year),
      ),
    ),
    'no mesmo método, o peso de um contrato novo subiu nos seis locais',
  ],
  [
    rentPlaces.every(
      (place) =>
        // Contra o limite de cima do desvio em 2025, e não só contra o valor central.
        burdenAt(place, census.last).realRent > medianAt(place, census.last) &&
        burdenAt(place, flow.last).realRent > inferredMedianAt(place).high,
    ),
    'um contrato novo custa mais do que a renda mediana de todos os contratos nos seis locais',
  ],
  [
    // O título vale para todos os anos desenhados desde o último Censo, nas duas vistas, contra o cimo da faixa.
    (['real', 'nominal'] as const).every((basis) =>
      medianFlowSeries[basis].inferred.every((point) =>
        medianFlowSeries[basis].current
          .filter((lease) => lease.place === point.place && lease.year >= point.from.year)
          .every((lease) => {
            const elapsed = (lease.year - point.from.year) / (point.year - point.from.year)
            return lease.euros > point.from.value + (point.high - point.from.value) * elapsed
          }),
      ),
    ),
    'desde 2021, o contrato novo fica acima da faixa da mediana em todos os anos',
  ],
  [
    medianTests.every((row) => row.to !== census.last || row.error > 0) &&
      f.median.tests.lastDecade.high > f.median.tests.blindLast.high,
    'em 2021 o método da mediana ficou acima do Censo e errou mais do que a primeira maneira (Método)',
  ],
  [
    inferredMedians.every(
      (row) =>
        row.place === 'Lisboa' || row.place === 'Porto' || row.margin < f.median.lisbon.margin,
    ) && f.median.porto.margin >= f.median.lisbon.margin,
    'as maiores margens da mediana são as do Porto e de Lisboa (Método)',
  ],
  [
    rentPlaces.every((place) => stockGap(place) > 0),
    'a renda média subiu mais do que o salário médio nos seis locais',
  ],
  [
    f.stock.lisbon.first.realRent < f.stock.portugal.first.realRent &&
      rentPlaces.every(
        (place) => stockAt(place, census.last).realRent <= f.stock.lisbon.last.realRent,
      ),
    'Lisboa: renda média abaixo do país em 2001 e a mais alta dos seis em 2021',
  ],
  [
    rentPlaces.every((place) => shareGain(place) > 0 && shareGain(place) <= shareGain('Lisboa')),
    'a renda média pesa mais no salário médio nos seis locais e a maior mudança é a de Lisboa',
  ],
  [
    Math.abs(f.stock.portugal.rent - 1) < 0.05,
    'a renda média do país duplicou, descontada a inflação',
  ],
  [
    inferenceTests.every((row) => Math.abs(row.error) < Math.abs(row.indexError)),
    'o método da inferência erra menos do que a conta só com o índice, em todos os testes',
  ],
  [
    f.inferred.tests.firstDecade.high < 0 &&
      inferredStock.every((row) => row.margin <= f.inferred.lisbon.margin) &&
      inferredStock.every((row) => row.place === 'Lisboa' || row.margin <= f.inferred.porto.margin),
    'de 2001 a 2011 o método ficou sempre abaixo; as maiores margens são as de Lisboa e do Porto',
  ],
  [
    // Com o maior erro conhecido do salário de 2025 e com a ligação das metodologias menos favorável.
    flowRises.every(
      (row) => row.realRiseLow > (1 + row.realWageRise) / (1 - wageEstimate.meanMaxError) - 1,
    ),
    'as rendas novas subiram mais do que o salário médio nos seis locais, mesmo no pior caso',
  ],
  [
    byFlowRise[0] === 'Braga' &&
      flowRises.every((row) => row.realRiseLow <= f.flow.braga.realRiseLow),
    'a maior subida é a de Braga em todas as ligações (Método)',
  ],
  [
    flowRises.every((row) => row.realRise === row.realRiseHigh),
    'mudar o ano de ligação só baixa as subidas',
  ],
  [
    rentPlaces.every(
      (place) =>
        medianShare(place, weight.last) * (1 - wageEstimate.medianMaxError) >
        medianShare(place, weight.first),
    ),
    'o peso subiu nos seis locais desde 2021, mesmo com o maior erro do salário de 2025',
  ],
  [
    (['Lisboa', 'Porto'] as const).every(
      (place) =>
        Math.abs(medianShare(place, weight.last) - medianShare(place, weight.steadySince)) < 0.02,
    ),
    'em Lisboa e no Porto o peso quase não mexe desde 2023',
  ],
]
for (const [holds, claim] of claims) {
  if (!holds) {
    throw new Error(`O texto já não bate com os dados: ${claim}`)
  }
}

export const rentsPost = {
  category: 'Habitação',
  title: 'Quanto subiram as rendas e os salários, de Braga a Faro?',
  summary:
    'Rendas e salários em Portugal, Lisboa, Porto, Coimbra, Braga e Faro, descontada a inflação: em todos os contratos e só nos novos.',
  date: '16 de dezembro de 2026',
  dataPeriod: `${census.first}–${flow.last}`,
  byline: { workflow: '5.0', editor: 'João Saro' },
  image: {
    alt: 'Uma chave junto a casas em miniatura, ao lado de uma calculadora',
    credit: 'Jakub Żerdzicki',
    creditUrl: 'https://unsplash.com/@jakubzerdzicki',
    photoUrl:
      'https://unsplash.com/pt-br/fotografias/chave-e-calculadora-da-casa-para-imoveis-RVk8EwpRwNs',
    src: '/images/publicacoes/rendas-evolucao/house-key-calculator-jakub-zerdzicki.jpg',
  },
  slug: '/publicacoes/rendas-evolucao',
  tabs: ['dados', 'metodo'] as const,
} satisfies Post

const ine = (code: string) => `https://www.ine.pt/xurl/indx/${code}/PT`
const pordata =
  'https://www.pordata.pt/municipios/ganho+medio+mensal+dos+trabalhadores+por+conta+de+outrem+total+e+por+sexo-282'
const inePublication = (boui: string) =>
  `https://www.ine.pt/xportal/xmain?xpid=INE&xpgid=ine_publicacoes&PUBLICACOESpub_boui=${boui}&PUBLICACOESmodo=2&xlang=pt`

export const pressUrl =
  'https://eco.sapo.pt/2025/07/02/rendas-aumentaram-ate-76-em-cinco-anos-veja-aqui-a-sua-regiao/'
export const methodChangeUrl =
  'https://www.ine.pt/xportal/xmain?xpid=INE&xpgid=ine_destaques&DESTAQUESdest_boui=770299120&DESTAQUESmodo=2'

export const rentsSources = [
  { label: 'INE, Censos 2001, renda média mensal (0000777)', url: ine('0000777') },
  { label: 'INE, Censos 2011, renda média mensal (0006995)', url: ine('0006995') },
  { label: 'INE, Censos 2021, renda média mensal (0012522)', url: ine('0012522') },
  {
    label: 'INE, Censos 2001, casas por escalão de renda e época do contrato (0003888)',
    url: ine('0003888'),
  },
  {
    label: 'INE, Censos 2011, casas por escalão de renda e época do contrato (0006333)',
    url: ine('0006333'),
  },
  {
    label: 'INE, Censos 2021, casas por escalão de renda e época do contrato (0012508)',
    url: ine('0012508'),
  },
  {
    label: 'INE, Censos 2021, casas arrendadas por apoio ao arrendamento (0012529)',
    url: ine('0012529'),
  },
  { label: 'INE, Censos 1991, resultados definitivos', url: inePublication('66198294') },
  { label: 'INE, Censos 1981, resultados definitivos', url: inePublication('65587858') },
  {
    label: 'INE, renda mediana por m² dos novos contratos, 2017–2023 (0009631)',
    url: ine('0009631'),
  },
  {
    label: 'INE, renda mediana por m² dos novos contratos, Metodologia 2021 (0012600)',
    url: ine('0012600'),
  },
  {
    label: 'INE, renda mediana por m² dos novos contratos, Metodologia 2026, anual (0014698)',
    url: ine('0014698'),
  },
  {
    label: 'INE, renda mediana por m² dos novos contratos, Metodologia 2026, 12 meses (0014696)',
    url: ine('0014696'),
  },
  {
    label: 'INE, número de novos contratos, 2017–2023 (0009632)',
    url: ine('0009632'),
  },
  {
    label: 'INE, número de novos contratos, Metodologia 2021 (0012601)',
    url: ine('0012601'),
  },
  {
    label: 'INE, número de novos contratos, Metodologia 2026 (0014697)',
    url: ine('0014697'),
  },
  {
    label: 'INE, destaque de 26 de junho de 2026 (explica a mudança de método)',
    url: methodChangeUrl,
  },
  { label: 'INE, Índice de Preços no Consumidor, rendas (0014641)', url: ine('0014641') },
  {
    label: 'INE, remuneração bruta mensal média por trabalhador, 2014–2025 (0011137)',
    url: ine('0011137'),
  },
  {
    label: 'INE, ganho médio mensal por concelho, Quadros de Pessoal, 2004–2012 (0001982)',
    url: ine('0001982'),
  },
  {
    label: 'INE, ganho médio mensal por concelho, Quadros de Pessoal, 2011–2022 (0009047)',
    url: ine('0009047'),
  },
  {
    label: 'INE, ganho médio mensal por concelho, Quadros de Pessoal, 2021–2024 (0012656)',
    url: ine('0012656'),
  },
  {
    label: 'INE, ganho mensal por concelho e quartis, 2021–2024 (0013008)',
    url: ine('0013008'),
  },
  { label: 'PORDATA, ganho médio mensal por município (1991, 2002 e 2010)', url: pordata },
  { label: 'ECO, 2 de julho de 2025 (a frase citada na abertura)', url: pressUrl },
] as const

const csv = (name: string) => `/data/rendas-evolucao/${name}`

export const rentsDownloads = [
  {
    label: 'Todos os contratos: renda mediana nos Censos, calculada por nós com os escalões',
    href: csv('stock-renda-mediana-censos.csv'),
  },
  {
    label:
      'Todos os contratos em 2025: a nossa inferência da renda mediana (não é um dado do INE), com intervalo',
    href: csv('stock-2025-mediana-inferencia.csv'),
  },
  {
    label: 'Teste da inferência da mediana: o mesmo método de um Censo para o seguinte',
    href: csv('stock-2025-mediana-teste-da-inferencia.csv'),
  },
  {
    label: 'Todos os contratos: renda média nos Censos, estimativas entre Censos e peso no salário',
    href: csv('stock-renda-media-censos.csv'),
  },
  {
    label:
      'Todos os contratos em 2025: a nossa inferência da renda média (não é um dado do INE), com intervalo',
    href: csv('stock-2025-inferencia.csv'),
  },
  {
    label: 'Teste da inferência da média: o mesmo método de um Censo para o seguinte',
    href: csv('stock-2025-teste-da-inferencia.csv'),
  },
  {
    label: 'Renda média, salário médio e o índice usado nas estimativas entre Censos, 2001 = 100',
    href: csv('indices-2001-100.csv'),
  },
  {
    label: 'Renda média, 2011 a 2021, com o mesmo valor para o escalão mais alto',
    href: csv('stock-subida-2011-2021-mesmo-escalao.csv'),
  },
  {
    label: 'Contratos novos contra antigos: porque sobe a renda média',
    href: csv('porque-sobe-a-renda-media.csv'),
  },
  {
    label: 'Contratos recentes nos Censos: renda mediana, escalão e quartis',
    href: csv('fluxo-contratos-recentes-censos.csv'),
  },
  {
    label: 'Contratos recentes: subida de 2001 a 2021, com a margem dos escalões',
    href: csv('fluxo-contratos-recentes-subida-2001-2021.csv'),
  },
  {
    label: 'Casas arrendadas por escalão de renda e época do contrato',
    href: csv('censos-casas-por-escalao-e-epoca.csv'),
  },
  {
    label: 'Contratos novos: renda mediana por m², por ano e metodologia',
    href: csv('fluxo-renda-mediana-m2-anual.csv'),
  },
  {
    label: 'Contratos novos: renda mediana por m², últimos 12 meses, por trimestre',
    href: csv('fluxo-renda-mediana-m2-12-meses.csv'),
  },
  {
    label: 'Contratos novos: subida de 2017 a 2025, conforme o ano em que se ligam as metodologias',
    href: csv('fluxo-subida-2017-2025-encadeada.csv'),
  },
  {
    label: 'As duas metodologias do INE lado a lado, 2020–2024',
    href: csv('quebra-de-metodologia-2020-2024.csv'),
  },
  { label: 'Salário médio e mediano por local', href: csv('salarios-por-local.csv') },
  {
    label: 'Salário de 2025: teste da estimativa nos anos anteriores',
    href: csv('salario-2025-teste-do-metodo.csv'),
  },
  {
    label: 'Peso de um contrato novo de 70 m² no salário médio e mediano',
    href: csv('peso-contrato-novo-70m2.csv'),
  },
] as const

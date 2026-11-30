import { requireValue } from '@/lib/article/data'
import type { Post } from '@/lib/article/post'
import { formatDate, formatDecimal } from '@/lib/format'
import {
  birthsDriver,
  counterfactualBetween,
  decompositionBetween,
  firstYearAlwaysBelow,
  minBirths,
  minTfr,
  pctChange,
  portugueseBornAbroad,
  rangeOf,
  round,
  rowOf,
  valueOf,
} from '@/lib/natalidade/natalidade'

import {
  annualSeries,
  counterfactuals,
  decomposition,
  fertilityCurves,
  foreignMothers,
  foreignMothersChange2022,
  foreignMothersRelation,
  populationRevision,
  tfrRevision,
  womenByCitizenship,
} from './natalidade-data'

// Parâmetros que não vêm dos dados: datas de consulta e de revisão, e as escolhas do artigo. Ficam aqui, com nome,
// para a página não ter números soltos.
export const dates = { consulted: '2026-11-28', revision: '2026-06-22' } as const
export const consultedText = formatDate(dates.consulted, { dateStyle: 'long' })
export const revisionDay = formatDate(dates.revision, { dateStyle: 'long' })
export const revisionMonth = formatDate(dates.revision, { month: 'long', year: 'numeric' })

/** Nível de substituição das gerações (ISF): a referência dos gráficos. */
export const replacementTfr = 2.1
/** O ano em que o INE publicou o ISF de 2023 antes da revisão (indicador 0008274, atualização de 18/06/2024). */
export const oldReadingYear = 2024
/** O último ano das estimativas da ONU usadas pelo Our World in Data (anteriores à revisão do INE). */
export const owidLastYear = 2023
/** Eixo do gráfico da revisão do ISF: não começa em zero. */
export const revisionAxis = [1.2, 1.5] as const
/** A turma usada para dar escala (conversão ilustrativa). */
export const classSize = 24

const series = annualSeries
const births = (year: number) => valueOf(series, year, 'births')
const tfr = (year: number) => valueOf(series, year, 'tfrIne')
const firstNew = requireValue(
  series.find((row) => row.populationBasis === 'nova'),
  'primeiro ano da série nova de população',
)
const lastRow = requireValue(series.at(-1), 'último ano da série')

/** Os anos que o artigo cita. */
const years = {
  first: requireValue(series[0], 'primeiro ano da série').year,
  /** Início da comparação: o primeiro ano da série nova de população. */
  base: firstNew.year,
  /** Último ano com nascimentos. */
  last: lastRow.year,
  /** Último ano com nascimentos por idade e população por idade. */
  age: Math.max(...fertilityCurves.map((point) => point.year)),
  /** Antes da pandemia. */
  preCovid: 2019,
  /** O ano com menos nascimentos. */
  min: minBirths(series).year,
  /** O ano de transição entre as duas bases de população. */
  transition: requireValue(
    series.find((row) => row.populationBasis === 'transição'),
    'ano de transição',
  ).year,
  /** Início da idade ao 1.º filho estável. */
  stableAge: 2020,
  /** Os anos 1990 (comparação de idades) e 1960 (a mais antiga). */
  nineties: 1990,
} as const
/** Anos dos blocos da decomposição, na mesma série de população (V3); o primeiro é o de abertura. */
const decompositionPeriods = [
  [years.base, years.age],
  [2013, 2019],
  [2000, 2013],
] as const

const rev = (year: number) => rowOf(tfrRevision, year, 'revisão do ISF')
const dec = decompositionBetween(decomposition, years.base, years.age)
const counterfactual = counterfactualBetween(counterfactuals, years.age, years.base)
const popRevision = (date: string) =>
  requireValue(
    populationRevision.find((row) => row.date === date),
    `população ${date}`,
  )
const pop2023 = popRevision(`${rev(2023).year}-12-31`)
const pop2024 = popRevision(`${rev(2024).year}-12-31`)
const mothers = (year: number) => rowOf(foreignMothers, year, 'mães por nacionalidade')
const women = (year: number) => rowOf(womenByCitizenship, year, 'mulheres por nacionalidade')
/** Maior diferença entre o ISF do Eurostat e o do INE, fora do ano de transição (em que a revisão os separa). */
const eurostatGap = round(
  Math.max(
    ...series
      .filter(
        (row) =>
          row.populationBasis !== 'transição' && row.tfrEurostat !== null && row.tfrIne !== null,
      )
      .map((row) => Math.abs(row.tfrEurostat! - row.tfrIne!)),
  ),
  2,
)
/** Anos de que se mede o adiamento da maternidade (idade ao 1.º filho). */
const postponement = { from: years.nineties, to: 2015 } as const
const rebuiltRow = requireValue(
  decomposition.find((row) => row.rebuilt),
  'decomposição reconstruída',
)
/** Anos com a relação escrita no gráfico da comparação, em pares dentro de cada série: 2011 e 2019; 2022 e 2024. */
const relationYears = [
  foreignMothersRelation[0]!.year,
  years.preCovid,
  years.base,
  years.age,
] as const
const relation = (year: number) =>
  rowOf(foreignMothersRelation, year, 'relação das mães estrangeiras')
const curveAges = [...new Set(fertilityCurves.map((point) => point.age))]
const tfrRange = rangeOf(series, years.base, years.last, 'tfrIne')
const firstChildRange = rangeOf(series, years.stableAge, years.age, 'meanAgeFirstChild')

/** Todos os números que a página cita, calculados a partir dos dados gerados. */
export const figures = {
  years,
  decompositionPeriods,
  births: {
    first: births(years.first),
    base: births(years.base),
    min: births(years.min),
    prev: births(years.age),
    last: births(years.last),
    preCovid: births(years.preCovid),
    changeBaseToLast: births(years.last) - births(years.base),
    pctBaseToLast: pctChange(births(years.base), births(years.last)),
    pctSinceMin: pctChange(births(years.min), births(years.last)),
    pctVsPreCovid: pctChange(births(years.preCovid), births(years.last)),
    pctFirstToAge: pctChange(births(years.first), births(years.age)),
    pctFirstToLast: pctChange(births(years.first), births(years.last)),
  },
  tfr: {
    first: tfr(years.first),
    eurostat1960: valueOf(series, years.first, 'tfrEurostat'),
    base: tfr(years.base),
    age: tfr(years.age),
    last: tfr(years.last),
    preCovid: tfr(years.preCovid),
    min: minTfr(series),
    belowReplacementSince: firstYearAlwaysBelow(series, replacementTfr),
    range: tfrRange,
    lastVsAge: round(tfr(years.last) - tfr(years.age), 2),
  },
  relation: {
    years: relationYears,
    of: relation,
    /** Relação ajustada à idade (nossa estimativa) nos dois anos citados na nota. */
    adjusted: (year: number) => relation(year).ageAdjustedRatio,
  },
  ages: {
    min: Math.min(...curveAges),
    max: Math.max(...curveAges),
    count: curveAges.length,
  },
  eurostatGap,
  postponement: {
    ...postponement,
    perYear:
      (valueOf(series, postponement.to, 'meanAgeFirstChild') -
        valueOf(series, postponement.from, 'meanAgeFirstChild')) /
      (postponement.to - postponement.from),
  },
  rebuilt: {
    year: rebuiltRow.from,
    rebuilt: rebuiltRow.birthsFrom,
    observed: births(rebuiltRow.from),
  },
  women: {
    janBase: valueOf(series, years.base, 'women15to49Jan'),
    janLast: valueOf(series, years.last, 'women15to49Jan'),
    pctJan: pctChange(
      valueOf(series, years.base, 'women15to49Jan'),
      valueOf(series, years.last, 'women15to49Jan'),
    ),
  },
  decomposition: {
    main: dec,
    mainDriver: birthsDriver(dec),
    counterfactual,
  },
  revision: {
    before2021: rev(years.transition),
    before2022: rev(years.base),
    before2023: rev(2023),
    before2024: rev(2024),
    /** Subida do ISF de 2021 a 2023 na série revista. */
    newRise: round(rev(2023).revisedIne - rev(years.transition).revisedIne, 2),
    pop2023,
    pop2024,
    pop2023Diff: pop2023.revised - pop2023.before,
    pop2024Diff: pop2024.revised - pop2024.before,
    pop2024Pct: pctChange(pop2024.before, pop2024.revised),
  },
  mothers: {
    last: mothers(years.age),
    transition: mothers(years.transition),
    base: mothers(years.base),
    first: mothers(2007),
    foreignRatioVsTransition:
      mothers(years.age).motherForeignShare / mothers(years.transition).motherForeignShare,
    portugueseBornAbroad: portugueseBornAbroad(mothers(years.age)),
    change: foreignMothersChange2022,
    womenBase: women(years.base),
    womenLast: women(years.last),
    portugueseWomenDrop: women(years.base).portuguese - women(years.last).portuguese,
  },
  firstChildAge: { range: firstChildRange },
} as const

export const natalidadePost = {
  category: 'Sociedade',
  title: 'Nascem mais bebés, mas não mais filhos por mulher',
  summary: `De ${years.base} para ${years.last} nasceram ${formatDecimal(figures.births.pctBaseToLast)}% mais bebés, mas cada mulher teria menos filhos: ${formatDecimal(figures.tfr.base, 2)} em ${years.base}, ${formatDecimal(figures.tfr.age, 2)} em ${years.age}. Até ${years.age}, os bebés a mais vêm de haver mais mulheres em idade fértil.`,
  date: '30 de novembro de 2026',
  dataPeriod: `${years.first}–${years.last}`,
  byline: {
    ai: 'Claude Code, com os modelos Opus 5.5 (investigação e texto) e Sonnet 5.5 (revisão e implementação)',
    editor: 'João Saro',
  },
  image: {
    alt: 'Ilustração de uma fila de berços vistos de cima, a maioria vazios, com um a mais na ponta da fila',
    src: '/images/publicacoes/natalidade/bercos.svg',
    caption: 'Ilustração: mais berços ocupados não querem dizer mais filhos por mulher.',
  },
  slug: '/publicacoes/natalidade',
  tabs: ['dados', 'metodo'] as const,
} satisfies Post

/** Fontes (secção 9 do dossier). As cópias arquivadas e as fontes em segunda mão estão assinaladas. */
export const natalidadeSources = {
  eurostatGind: {
    label: 'Eurostat, demo_gind: variação da população, balanço demográfico e taxas brutas',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_gind/default/table?lang=en',
  },
  eurostatFind: {
    label: 'Eurostat, demo_find: indicadores de fecundidade',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_find/default/table?lang=en',
  },
  eurostatFrate: {
    label: 'Eurostat, demo_frate: taxas de fecundidade por idade',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_frate/default/table?lang=en',
  },
  eurostatFordagec: {
    label: 'Eurostat, demo_fordagec: nados-vivos por idade da mãe e ordem de nascimento',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_fordagec/default/table?lang=en',
  },
  eurostatPjan: {
    label: 'Eurostat, demo_pjan: população a 1 de janeiro por idade e sexo',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjan/default/table?lang=en',
  },
  eurostatPop1ctz: {
    label:
      'Eurostat, migr_pop1ctz: população a 1 de janeiro por grupo etário, sexo e nacionalidade',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table?lang=en',
  },
  eurostatFaczc: {
    label: 'Eurostat, demo_faczc: nados-vivos por idade e nacionalidade da mãe',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_faczc/default/table?lang=en',
  },
  eurostatFacbc: {
    label: 'Eurostat, demo_facbc: nados-vivos por idade e país de nascimento da mãe',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_facbc/default/table?lang=en',
  },
  pordata: {
    label: `PORDATA (fonte: INE), Índice sintético de fecundidade, 1960–${years.last} (atualizado a 26 de novembro de 2026)`,
    url: 'https://www.pordata.pt/pt/estatisticas/populacao/nascimentos-e-fecundidade/indice-sintetico-de-fecundidade',
  },
  ine0008274: {
    label:
      'INE, indicador 0008274 (ISF por NUTS 2013), atualização de 18 de junho de 2024; cópia arquivada na Wayback Machine, 12 de fevereiro de 2026',
    url: 'http://web.archive.org/web/20260212151034/https://www.ine.pt/ine/json_indicador/pindica.jsp?op=2&varcd=0008274&lang=PT',
  },
  ineEstimativas2024: {
    label:
      'INE, Estimativas de População Residente em Portugal 2024 (18 de junho de 2025); cópia arquivada na Wayback Machine, 21 de outubro de 2025',
    url: 'http://web.archive.org/web/20251021234128/https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=733216006&att_display=n&att_download=y',
  },
  inePin: {
    label:
      'INE (Espanha), Península Ibérica em Números 2024 e 2025: ISF de Portugal em 2023 e 2024, série anterior à revisão',
    url: 'https://ine.es/prodyser/pubweb/pin/pin2025/27/',
  },
  rtpRevisao: {
    label: `INE, Estimativas de População Residente 2025 e revisão de 2021–2024 (${revisionDay}), citadas pela RTP (fonte em segunda mão)`,
    url: 'https://www.rtp.pt/noticias/pais/populacao-residente-em-portugal-atinge-114-milhoes-14-sao-estrangeiros_n1748664',
  },
  dnVitais: {
    label:
      'INE, Estatísticas Vitais 2025 (30 de abril de 2026), citadas pelo DN/Lusa (fonte em segunda mão)',
    url: 'https://www.dn.pt/sociedade/nascimentos-aumentaram-em-portugal-um-tero-dos-bebs-so-de-mes-estrangeiras',
  },
  renascenca: {
    label:
      'Renascença, «Muito mais bebés nascidos em 2025» (15 de janeiro de 2026; título lido no endereço da página, que não abriu)',
    url: 'https://rr.pt/noticia/pais/2026/01/15/muito-mais-bebes-nascidos-em-2025-aumento-e-um-pouco-maior-do-que-esperavamos/455362/',
  },
  owid: {
    label:
      'Our World in Data, «Fertility rate: births per woman» (estimativas da ONU, World Population Prospects 2024; consultado a 30 de novembro de 2026)',
    url: 'https://ourworldindata.org/grapher/children-born-per-woman?country=~PRT',
  },
} as const

export const natalidadeSourceList = Object.values(natalidadeSources)

const csv = (name: string) => `/data/natalidade/${name}`

export const natalidadeDownloads = [
  {
    label: `Nascimentos e índice sintético de fecundidade, ${years.first}–${years.last}`,
    href: csv(`nascimentos-isf-${years.first}-${years.last}.csv`),
  },
  {
    label: `ISF antes e depois da revisão, ${years.transition}–${years.last}`,
    href: csv(`isf-revisao-${years.transition}-${years.last}.csv`),
  },
  {
    label: 'População antes e depois da revisão',
    href: csv(`populacao-revisao-${years.transition}-${years.age}.csv`),
  },
  {
    label: 'Decomposição da variação dos nascimentos',
    href: csv('decomposicao-nascimentos.csv'),
  },
  {
    label: 'Nascimentos com outras taxas (contrafactuais)',
    href: csv('contrafactuais-nascimentos.csv'),
  },
  { label: 'Taxas de fecundidade por idade', href: csv('taxas-fecundidade-idade.csv') },
  {
    label: `Nascimentos por nacionalidade e naturalidade da mãe, ${figures.mothers.first.year}–${years.age}`,
    href: csv(`nascimentos-nacionalidade-mae-${figures.mothers.first.year}-${years.age}.csv`),
  },
  {
    label: `Mulheres de 15 a 49 anos por nacionalidade, ${womenByCitizenship[0]!.year}–${years.last}`,
    href: csv(`mulheres-15-49-nacionalidade-${womenByCitizenship[0]!.year}-${years.last}.csv`),
  },
  {
    label: `Relação entre a parte dos bebés e a das mulheres, por nacionalidade, ${foreignMothersRelation[0]!.year}–${years.age}`,
    href: csv(`relacao-maes-estrangeiras-${foreignMothersRelation[0]!.year}-${years.age}.csv`),
  },
  { label: `ISF na UE27, ${years.age}`, href: csv(`isf-ue-${years.age}.csv`) },
] as const

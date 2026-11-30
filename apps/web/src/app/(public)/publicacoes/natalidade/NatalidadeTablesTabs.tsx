import { TablesTabs, type DataTable } from '@/components/article/TablesTabs'
import { formatDecimal, formatInteger } from '@/lib/format'

import { dates, figures } from './article-data'
import {
  annualSeries,
  counterfactuals,
  decomposition,
  europeTfr2024,
  fertilityCurves,
  foreignMothers,
  foreignMothersRelation,
  populationRevision,
  tfrRevision,
  womenByCitizenship,
} from './natalidade-data'

const dash = '—'
const int = (value: number | null) => (value === null ? dash : formatInteger(value))
const decimal = (value: number | null, digits = 1) =>
  value === null ? dash : formatDecimal(value, digits)
const signSymbol = (value: number) => {
  if (value > 0) {
    return '+'
  }
  return value < 0 ? '−' : ''
}
const signed = (value: number) => `${signSymbol(value)}${formatInteger(Math.abs(value))}`
const ptDate = (value: string) =>
  new Intl.DateTimeFormat('pt-PT', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${value}T12:00:00Z`),
  )

const y = figures.years
/** Primeiro ano com o país de nascimento da mãe (falta 2012). */
const firstBornAbroadYear = foreignMothers.find((row) => row.motherBornAbroad !== null)!.year
const basisLabel = { definitiva: 'definitiva', transição: 'transição', nova: 'nova' } as const

const countryNames: Record<string, string> = {
  AT: 'Áustria',
  BE: 'Bélgica',
  BG: 'Bulgária',
  CY: 'Chipre',
  CZ: 'Chéquia',
  DE: 'Alemanha',
  DK: 'Dinamarca',
  EE: 'Estónia',
  EL: 'Grécia',
  ES: 'Espanha',
  FI: 'Finlândia',
  FR: 'França',
  HR: 'Croácia',
  HU: 'Hungria',
  IE: 'Irlanda',
  IT: 'Itália',
  LT: 'Lituânia',
  LU: 'Luxemburgo',
  LV: 'Letónia',
  MT: 'Malta',
  NL: 'Países Baixos',
  PL: 'Polónia',
  PT: 'Portugal',
  RO: 'Roménia',
  SE: 'Suécia',
  SI: 'Eslovénia',
  SK: 'Eslováquia',
}

/** As tabelas do separador Dados, uma por CSV publicado, já calculadas no servidor. */
function buildTables(): DataTable[] {
  const curveYears = [...new Set(fertilityCurves.map((point) => point.year))]
  const ages = [...new Set(fertilityCurves.map((point) => point.age))]

  return [
    {
      key: 'nascimentos',
      label: 'Nascimentos e ISF',
      caption: `Nados-vivos, taxa bruta de natalidade, índice sintético de fecundidade (Eurostat e INE), idade média da mãe ao nascimento e ao 1.º filho e mulheres de 15 a 49 anos, ${y.first}–${y.last}, com a base de população de cada ano (definitiva até ${y.transition - 2}, transição em ${y.transition}, nova desde ${y.base}). Os indicadores por mulher ou por habitante só se comparam dentro da mesma base. ${y.last}: ISF do INE sem estado indicado; ainda sem idades médias nem ISF do Eurostat.`,
      head: [
        'Ano',
        'Nados-vivos',
        'Taxa bruta (por mil)',
        'ISF Eurostat',
        'ISF INE',
        'Idade média da mãe',
        'Idade média ao 1.º filho',
        'Mulheres 15–49 (média anual)',
        'Base de população',
      ],
      rows: annualSeries.map((row) => [
        row.year,
        int(row.births),
        decimal(row.crudeBirthRate),
        decimal(row.tfrEurostat, 2),
        decimal(row.tfrIne, 2),
        decimal(row.meanAgeMother),
        decimal(row.meanAgeFirstChild),
        int(row.women15to49),
        basisLabel[row.populationBasis],
      ]),
    },
    {
      key: 'revisao',
      label: 'ISF antes e depois da revisão',
      caption: `Índice sintético de fecundidade de ${tfrRevision[0]!.year} a ${y.last}: valor publicado antes da revisão das estimativas de população, valor revisto do INE, valor do Eurostat e o nosso cálculo. O valor de ${y.base} antes da revisão (${decimal(figures.revision.before2022.before, 2)}; uma publicação do INE dá ${decimal(figures.revision.before2022.beforeAlt, 2)}) não foi confirmado numa publicação primária do INE. O ${decimal(figures.revision.before2021.revisedIne, 2)} de ${y.transition} do INE não é reprodutível com os dados do Eurostat.`,
      head: [
        'Ano',
        'Antes da revisão',
        'Outro valor antes',
        'Qualidade do valor anterior',
        'INE revisto',
        'Eurostat',
        'Cálculo próprio',
      ],
      rows: tfrRevision.map((row) => [
        row.year,
        decimal(row.before, 2),
        decimal(row.beforeAlt, 2),
        row.beforeQuality || dash,
        decimal(row.revisedIne, 2),
        decimal(row.eurostat, 2),
        decimal(row.computed, 3),
      ]),
    },
    {
      key: 'populacao',
      label: 'População antes e depois da revisão',
      caption: `População residente no fim de ${populationRevision.map((row) => row.date.slice(0, 4)).join(', ')}, antes e depois da revisão de ${ptDate(dates.revision)}.`,
      head: ['Data', 'Antes da revisão', 'Revista', 'Diferença'],
      rows: populationRevision.map((row) => [
        ptDate(row.date),
        int(row.before),
        int(row.revised),
        signed(row.revised - row.before),
      ]),
    },
    {
      key: 'decomposicao',
      label: 'De onde vem a variação dos nascimentos',
      caption: `Variação dos nascimentos entre dois anos, repartida em três efeitos: número de mulheres de 15 a 49 anos, estrutura etária e taxas de fecundidade por idade (método de Das Gupta). A coluna «Mesma série» indica se os dois anos usam a mesma base de população; nas linhas que atravessam a quebra (${decomposition
        .filter((row) => !row.sameSeries && !row.sensitivity)
        .map((row) => `${row.from}→${row.to}`)
        .join(
          ', ',
        )}), o efeito «mulheres» inclui mudança de método. Antes de ${y.nineties}, os nascimentos são reconstruídos com as taxas por idade do Eurostat.`,
      head: [
        'Período',
        'Descrição',
        'Mesma série',
        'Nascimentos (início)',
        'Nascimentos (fim)',
        'Variação',
        'Efeito mulheres',
        'Efeito idades',
        'Efeito taxas',
      ],
      rows: decomposition.map((row) => [
        `${row.from}→${row.to}`,
        row.label,
        row.sameSeries ? 'sim' : 'não',
        int(row.birthsFrom),
        int(row.birthsTo),
        signed(row.change),
        signed(row.womenEffect),
        signed(row.ageStructureEffect),
        signed(row.ratesEffect),
      ]),
    },
    {
      key: 'contrafactuais',
      label: 'E se as taxas fossem outras',
      caption:
        'Nascimentos que teria havido com as mulheres de um ano e as taxas por idade de outro. Só as linhas com os dois anos na mesma base são comparáveis.',
      head: ['Mulheres de', 'Taxas de', 'Nascimentos hipotéticos', 'Nascimentos observados'],
      rows: counterfactuals.map((row) => [
        row.womenYear,
        row.ratesYear,
        int(row.births),
        int(row.actual),
      ]),
    },
    {
      key: 'idades',
      label: 'Fecundidade por idade',
      caption: `Nascimentos por mil mulheres de cada idade, dos ${figures.ages.min} aos ${figures.ages.max} anos, em ${curveYears.join(', ')}. Sem gráfico no texto.`,
      head: ['Idade', ...curveYears.map(String)],
      rows: ages.map((age) => [
        age,
        ...curveYears.map((year) =>
          decimal(
            fertilityCurves.find((point) => point.year === year && point.age === age)?.rate ?? null,
            1,
          ),
        ),
      ]),
    },
    {
      key: 'maes',
      label: 'Nascimentos por nacionalidade da mãe',
      caption: `Nados-vivos por nacionalidade da mãe (${figures.mothers.first.year}–${y.age}) e por país de nascimento da mãe (${firstBornAbroadYear}–${y.age}; falta 2012). Nacionalidade e naturalidade são classificações diferentes.`,
      head: [
        'Ano',
        'Nados-vivos',
        'Mãe portuguesa',
        'Mãe estrangeira',
        '% mãe estrangeira',
        'Mãe nascida em Portugal',
        'Mãe nascida no estrangeiro',
        '% nascida no estrangeiro',
      ],
      rows: foreignMothers.map((row) => [
        row.year,
        int(row.births),
        int(row.motherPortuguese),
        int(row.motherForeign),
        decimal(row.motherForeignShare),
        int(row.motherBornPortugal),
        int(row.motherBornAbroad),
        decimal(row.motherBornAbroadShare),
      ]),
    },
    {
      key: 'mulheres',
      label: 'Mulheres de 15 a 49 anos por nacionalidade',
      caption: `Mulheres de 15 a 49 anos a 1 de janeiro, portuguesas e estrangeiras (incluindo apátridas e nacionalidade desconhecida), ${womenByCitizenship[0]!.year}–${y.last}. Quebra de série em ${y.base}.`,
      head: [
        '1 de janeiro',
        'Total',
        'Portuguesas',
        'Estrangeiras',
        '% estrangeiras',
        'Base de população',
      ],
      rows: womenByCitizenship.map((row) => [
        row.year,
        int(row.total),
        int(row.portuguese),
        int(row.foreign),
        decimal(row.foreignShare),
        basisLabel[row.populationBasis],
      ]),
    },
    {
      key: 'relacao',
      label: 'Bebés e mulheres por nacionalidade',
      caption: `Parte dos bebés com mãe de nacionalidade estrangeira e parte das estrangeiras nas mulheres de ${figures.ages.min} a ${figures.ages.max} anos (média de 1 de janeiro desse ano e do seguinte), ${foreignMothersRelation[0]!.year}–${y.age}. A relação é a primeira parte a dividir pela segunda. A relação ajustada à idade é uma estimativa nossa: bebés observados de mães estrangeiras a dividir pelos que teriam nascido com as taxas de fecundidade por idade das portuguesas (padronização indireta). Só se comparam anos da mesma base de população; ${y.transition} mistura as duas.`,
      head: [
        'Ano',
        '% bebés com mãe estrangeira',
        '% estrangeiras nas mulheres 15–49',
        'Relação',
        '% de bebés esperada com as taxas das portuguesas',
        'Relação ajustada à idade',
        'Base de população',
      ],
      rows: foreignMothersRelation.map((row) => [
        row.year,
        decimal(row.birthsShare),
        decimal(row.womenShare),
        decimal(row.ratio, 2),
        decimal(row.expectedBirthsShare),
        decimal(row.ageAdjustedRatio, 2),
        basisLabel[row.populationBasis],
      ]),
    },
    {
      key: 'europa',
      label: 'ISF nos países da UE',
      caption: `Índice sintético de fecundidade em ${y.age}, por país da UE27. O agregado da UE27 de ${y.age} ainda não está publicado.`,
      head: ['País', `ISF ${y.age}`],
      rows: europeTfr2024.map((row) => [countryNames[row.geo] ?? row.geo, decimal(row.tfr, 2)]),
    },
  ]
}

export function NatalidadeTablesTabs() {
  return <TablesTabs label="Tabelas com os dados do artigo" tables={buildTables()} />
}

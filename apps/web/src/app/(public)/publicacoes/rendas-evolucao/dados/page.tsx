import { DownloadList } from '@/components/article/DownloadList'
import { TablesTabs, type DataTable } from '@/components/article/TablesTabs'
import { formatDecimal, formatInteger, formatRate } from '@/lib/format'
import { rentPlaces, riseVerdict, signedPct, verdictText } from '@/lib/rents/rents'
import { articleTabMetadata } from '@/lib/social/metadata'

import styles from '../../../page.module.css'
import {
  census,
  currentMethod,
  figures,
  flow,
  oldMethod,
  realYear,
  recentWindow,
  rentsDownloads,
  rentsPost,
  weight,
} from '../article-data'
import local from '../Rents.module.css'
import {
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
  recentLeases,
  stockDrivers,
  stockRents,
} from '../rents-wages-data'

export const metadata = articleTabMetadata(rentsPost, 'dados')

/** A nota do asterisco. Tem `key` porque chega ao separador (cliente) como elemento do servidor. */
const estimateNote = (text: string) => (
  <p className={styles.sourceNote} key="note">
    {text}
  </p>
)
const dash = '—'
const euros = (value: number | null) => (value === null ? dash : `${formatInteger(value)} €`)
const perM2 = (value: number | undefined) =>
  value === undefined ? dash : `${formatDecimal(value, 2)} €`
const share = (value: number | null) => (value === null ? dash : formatRate(value))

/** O título de uma coluna em valores reais. */
const realHead = (name: string) => `${name}, € de ${realYear}`

const stockKind = {
  observado: 'Censos',
  'observado só ativos': 'Censos (parcial)',
  estimativa: 'Estimativa',
} as const

const stockTable: DataTable = {
  key: 'todos',
  className: local.numbers,
  label: 'Todos os contratos: renda média',
  caption: `Renda média mensal de todos os contratos e salário médio bruto. Entre Censos, a renda é uma estimativa. Em 1991, os Censos só publicaram a renda dos inquilinos que trabalhavam, o que a faz parecer mais alta: não a compares com a dos outros anos. Em 1981, só há valor para o país.`,
  head: [
    'Local',
    'Ano',
    'Tipo',
    realHead('Renda'),
    'Renda nominal',
    realHead('Salário'),
    'Salário nominal',
    '% do salário',
  ],
  rows: stockRents.map((row) => {
    const mark = row.wageKind === 'estimativa' ? '*' : ''
    return [
      row.place,
      String(row.year),
      stockKind[row.kind],
      euros(row.realRent),
      row.year < 1991 ? `${formatDecimal(row.rent, 2)} €` : euros(row.rent),
      `${euros(row.realMeanWage)}${mark}`,
      `${euros(row.meanWage)}${mark}`,
      `${share(row.shareOfMean)}${mark}`,
    ]
  }),
  note: estimateNote('* Com o salário estimado.'),
}

const about = (value: number) => `cerca de ${euros(value)}`
const inferredTable: DataTable = {
  key: 'inferencia',
  className: local.numbers,
  label: `Renda média em ${flow.last} (inferência)`,
  caption: `INFERÊNCIA NOSSA, não é um dado do INE: renda média de todos os contratos em ${flow.last}, arredondada às dezenas, com o intervalo. Em ${flow.last}, o valor real e o nominal são iguais. As subidas são calculadas antes de arredondar.`,
  head: [
    'Local',
    `Censo de ${census.last}, € de ${realYear}`,
    `Censo de ${census.last}, nominal`,
    `${flow.last}, inferida`,
    'Intervalo',
    'Subida real',
    'Subida nominal',
    'Parte de contratos novos',
    'Só com o índice',
  ],
  rows: inferredStock.map((row) => {
    const last = stockRents.find((item) => item.place === row.place && item.year === census.last)!
    return [
      row.place,
      euros(last.realRent),
      euros(last.rent),
      about(row.rent),
      `${formatInteger(row.low)} a ${euros(row.high)}`,
      `${signedPct(row.realRise)} (${signedPct(row.realRiseLow)} a ${signedPct(row.realRiseHigh)})`,
      signedPct(row.rise),
      share(row.newShare),
      euros(row.indexOnly),
    ]
  }),
}

const medianTable: DataTable = {
  key: 'mediana',
  className: local.numbers,
  label: 'Todos os contratos: renda mediana',
  caption: `Renda mediana mensal de todos os contratos, por casa. Nos Censos, calculada por nós dentro do escalão onde cai. Em ${flow.last}, INFERÊNCIA NOSSA, não é um dado do INE: o intervalo é o desvio possível. Tudo arredondado às dezenas, menos os escalões.`,
  head: [
    'Local',
    'Ano',
    'Tipo',
    realHead('Renda'),
    'Renda nominal',
    'Escalão ou intervalo, nominal',
  ],
  rows: rentPlaces.flatMap((place) => [
    ...medianStock
      .filter((row) => row.place === place)
      .map((row) => [
        row.place,
        String(row.year),
        'Censos',
        about(Math.round(row.realRent / 10) * 10),
        about(Math.round(row.rent / 10) * 10),
        `${formatInteger(row.low)} a ${euros(row.high)}`,
      ]),
    ...inferredMedians
      .filter((row) => row.place === place)
      .map((row) => [
        row.place,
        String(row.year),
        'Inferência',
        about(row.rent),
        about(row.rent),
        `${formatInteger(row.low)} a ${euros(row.high)}`,
      ]),
  ]),
}

const medianTestsTable: DataTable = {
  key: 'teste-mediana',
  className: local.numbers,
  label: 'Teste da inferência da mediana',
  caption:
    'O método aplicado de um Censo para o seguinte, com a parte de contratos novos medida no Censo (é este erro que dá o desvio do gráfico) e com a da década anterior. Valores nominais.',
  head: [
    'Local',
    'De um Censo para o outro',
    'Mediana no Censo',
    'Prevista',
    'Erro',
    'Prevista com a parte da década anterior',
    'Erro com a parte da década anterior',
    'Erro só com o índice',
  ],
  rows: medianTests.map((row) => [
    row.place,
    `${row.from}–${row.to}`,
    euros(row.actual),
    euros(row.predicted),
    signedPct(row.error),
    euros(row.blind),
    signedPct(row.blindError),
    signedPct(row.indexError),
  ]),
}

const testsTable: DataTable = {
  key: 'teste-inferencia',
  className: local.numbers,
  label: 'Teste da inferência da média',
  caption:
    'O método da inferência aplicado de um Censo para o seguinte, contra a renda média que o Censo mediu e contra a conta só com o índice de rendas. Valores nominais, calculados com os escalões dos Censos.',
  head: [
    'Local',
    'De um Censo para o outro',
    'Renda no Censo',
    'Prevista pelo método',
    'Erro',
    'Só com o índice',
    'Erro só com o índice',
  ],
  rows: inferenceTests.map((row) => [
    row.place,
    `${row.from}–${row.to}`,
    euros(row.actual),
    euros(row.predicted),
    signedPct(row.error),
    euros(row.indexOnly),
    signedPct(row.indexError),
  ]),
}

const driversTable: DataTable = {
  key: 'novos-antigos',
  className: local.numbers,
  label: 'Novos contra antigos',
  caption: `Porque sobe a renda média: em cada Censo, os contratos assinados depois do Censo anterior e os que já existiam. As últimas colunas, em euros de cada ano, mostram a renda média de todos e a que haveria se as rendas do Censo anterior só tivessem acompanhado o índice de rendas.`,
  head: [
    'Local',
    'Censos',
    'Contratos desde o Censo anterior',
    realHead('Renda desses'),
    realHead('Renda dos que já existiam'),
    'Renda desses, nominal',
    'Renda dos que já existiam, nominal',
    'Renda de todos, nominal',
    'Se seguisse o índice, nominal',
  ],
  rows: stockDrivers.map((row) => [
    row.place,
    String(row.to),
    share(row.newShare),
    euros(row.realNewMean),
    euros(row.realOldMean),
    euros(row.newMean),
    euros(row.oldMean),
    euros(row.meanAfter),
    euros(row.cpiOnly),
  ]),
}

const recentTable: DataTable = {
  key: 'recentes',
  className: local.numbers,
  label: 'Contratos recentes',
  caption:
    'Renda mediana dos contratos com menos de cerca de dez anos em cada Censo, por casa. Os Censos só dizem o escalão onde está a mediana; o valor é calculado dentro dele.',
  head: [
    'Local',
    'Censos',
    realHead('Renda mediana'),
    'Renda mediana nominal',
    'Escalão da mediana, nominal',
    '% do salário médio',
    'Casas',
  ],
  rows: recentLeases
    .filter((row) => row.window === recentWindow)
    .map((row) => [
      row.place,
      String(row.year),
      euros(row.realMedian),
      euros(row.median),
      `${formatInteger(row.low)} a ${row.high === null ? 'mais' : `${formatInteger(row.high)} €`}`,
      share(row.shareOfMean),
      formatInteger(row.leases),
    ]),
}

const risesTable: DataTable = {
  key: 'subidas',
  className: local.numbers,
  label: 'Contratos recentes: subidas',
  caption: `Subida de ${census.first} a ${census.last} da renda mediana dos contratos recentes, com a menor e a maior subida possíveis dentro dos escalões, e do salário médio. Primeiro descontada a inflação, depois sem a descontar.`,
  head: [
    'Local',
    'Renda, real',
    'Margem, real',
    'Salário, real',
    'Renda, nominal',
    'Margem, nominal',
    'Salário, nominal',
    'Resposta',
  ],
  rows: recentLeaseRises.map((row) => [
    row.place,
    signedPct(row.realRise),
    `${signedPct(row.realRiseLow)} a ${signedPct(row.realRiseHigh)}`,
    signedPct(row.realWageRise),
    signedPct(row.rise),
    `${signedPct(row.riseLow)} a ${signedPct(row.riseHigh)}`,
    signedPct(row.wageRise),
    verdictText[riseVerdict(row)],
  ]),
}

const flowYears = Array.from(
  { length: flow.last - flow.first + 1 },
  (_, offset) => flow.first + offset,
)
const flowTable: DataTable = {
  key: 'novos',
  className: local.numbers,
  label: 'Contratos novos, € por m²',
  caption: `Renda mediana por m² dos contratos novos em cada ano, em euros de ${realYear} (real) e em euros de cada ano (nominal). O INE mudou de método: a ${oldMethod} acaba em ${flow.lastWage} e a ${currentMethod} começa em ${flowLinkYear}.`,
  head: ['Local', 'Método', 'Euros', ...flowYears.map(String)],
  rows: rentPlaces.flatMap((place) =>
    (['realMedian', 'median'] as const).flatMap((key) =>
      [oldMethod, currentMethod].map((name) => [
        place,
        name,
        key === 'realMedian' ? 'reais' : 'nominais',
        ...flowYears.map((year) =>
          perM2(
            newLeaseRentsByYear.find(
              (row) => row.place === place && row.year === year && row.method === name,
            )?.[key],
          ),
        ),
      ]),
    ),
  ),
}

const flowRisesTable: DataTable = {
  key: 'novos-subidas',
  className: local.numbers,
  label: 'Contratos novos: subidas',
  caption: `Subida de ${flow.first} a ${flow.last} da renda por m² e do salário médio (o de ${flow.last} é estimado). A renda junta as duas metodologias em ${flowLinkYear}; a margem mostra a menor e a maior subida conforme o ano de ligação, de ${flowLinkYear} a ${flow.lastWage}.`,
  head: [
    'Local',
    'Renda, real',
    'Margem, real',
    'Salário, real',
    `Renda desde ${flowLinkYear}, real`,
    'Renda, nominal',
    'Salário, nominal',
  ],
  rows: flowRises.map((row) => [
    row.place,
    signedPct(row.realRise),
    `${signedPct(row.realRiseLow)} a ${signedPct(row.realRiseHigh)}`,
    signedPct(row.realWageRise),
    signedPct(row.realRiseSinceLink),
    signedPct(row.rise),
    signedPct(row.wageRise),
  ]),
}

const wagesTable: DataTable = {
  key: 'salarios',
  className: local.numbers,
  label: 'Salários',
  caption: `Ganho mensal bruto em outubro (março em 1991) dos trabalhadores por conta de outrem a tempo completo, pelo concelho onde trabalham. O mediano por concelho só existe desde ${weight.first}; o do continente, desde 2002.`,
  head: [
    'Local',
    'Ano',
    realHead('Médio'),
    realHead('Mediano'),
    realHead('Mediano do continente'),
    'Médio, nominal',
    'Mediano, nominal',
    'Mediano do continente, nominal',
  ],
  rows: localWages.map((row) => {
    const mean = row.kind === 'estimativa' ? '*' : ''
    const median = row.medianKind === 'estimativa' ? '*' : ''
    const marked = (value: number | null, mark: string) =>
      value === null ? dash : `${euros(value)}${mark}`
    return [
      row.place,
      String(row.year),
      marked(row.realMean, mean),
      marked(row.realMedian, median),
      marked(row.realMedianMainland, median),
      marked(row.mean, mean),
      marked(row.median, median),
      marked(row.medianMainland, median),
    ]
  }),
  note: estimateNote('* Estimativa.'),
}

const burdenTable: DataTable = {
  key: 'peso',
  className: local.numbers,
  label: `Contrato novo de ${figures.burden.area} m²`,
  caption: `Renda de um contrato novo de ${figures.burden.area} m² (mediana por m² vezes ${figures.burden.area}, ${currentMethod}) e o seu peso no salário bruto de quem trabalha no mesmo local, com 14 salários repartidos por 12 meses. A percentagem é igual em valores reais e nominais.`,
  head: [
    'Local',
    'Ano',
    realHead('Renda'),
    'Renda nominal',
    '% do salário mediano',
    '% do salário médio',
  ],
  rows: newLeaseBurden
    .filter((row) => row.method === currentMethod)
    .map((row) => {
      const mark = row.wageKind === 'estimativa' ? '*' : ''
      return [
        row.place,
        String(row.year),
        euros(row.realRent),
        euros(row.rent),
        row.shareOfMedian === null ? dash : `${share(row.shareOfMedian)}${mark}`,
        `${share(row.shareOfMean)}${mark}`,
      ]
    }),
  note: estimateNote('* Com o salário estimado.'),
}

export default function RendasEvolucaoDadosPage() {
  return (
    <>
      <div className={styles.articleBody}>
        <p>
          Os números do artigo, em valores reais (euros de {realYear}, descontada a inflação) e
          nominais (euros de cada ano). Os concelhos são os de Lisboa, Porto, Coimbra, Braga e Faro.
        </p>
      </div>
      <TablesTabs
        tables={[
          medianTable,
          medianTestsTable,
          stockTable,
          inferredTable,
          testsTable,
          driversTable,
          recentTable,
          risesTable,
          flowTable,
          flowRisesTable,
          wagesTable,
          burdenTable,
        ]}
      />
      <DownloadList downloads={rentsDownloads} />
    </>
  )
}

import type { DataTable } from '@/components/article/TablesTabs'
import { DownloadList } from '@/components/article/DownloadList'
import {
  citiesByRainDays,
  dryRank,
  monthName,
  periodText,
  signedWhole,
  statusName,
  wetRank,
} from '@/lib/chuva/chuva'
import { formatCountWord, formatDecimal, formatInteger, formatList } from '@/lib/format'
import { articleTabMetadata } from '@/lib/social/metadata'

import styles from '../../../page.module.css'
import { chuvaDownloads, chuvaPost, drawFrom, figures, method } from '../article-data'
import {
  capitals,
  cityNormals,
  districtCapitalNormals,
  mainlandAnnual,
  mainlandCalendar,
  mainlandMonthly,
  summary,
} from '../chuva-portugal-data'
import local from '../Chuva.module.css'
import { ChuvaTables, type MonthlyTable } from '../ChuvaTables'

export const metadata = articleTabMetadata(chuvaPost, 'dados')

const f = figures
const one = (value: number) => formatDecimal(value)
/** Com uma casa e o sinal tipográfico: «+109,1», «−63,2». */
function signedOne(value: number) {
  if (value === 0) {
    return one(0)
  }
  return `${value > 0 ? '+' : '−'}${one(Math.abs(value))}`
}
const months = Array.from({ length: 12 }, (_, index) => index + 1)
/** Símbolo dos valores provisórios na tabela mês a mês. */
const provisionalMark = '*'

function annualTable(): DataTable {
  const dry = dryRank(mainlandAnnual)
  const wet = wetRank(mainlandAnnual)
  return {
    key: 'anual',
    className: `${local.numbers} ${local.secondNumeric} ${local.lastText}`,
    label: `O continente, ano a ano (${periodText(f.firstYear, f.lastYear)})`,
    caption: `O continente, ano a ano: precipitação em mm, diferença para a normal ${periodText(f.normal.from, f.normal.to)} (${formatDecimal(f.normal.mean)} mm), percentagem da normal e posição entre os anos mais secos e mais chuvosos desde ${f.firstYear} (1 = o mais seco ou o mais chuvoso). Desde ${f.provisional.from}, valores provisórios dos boletins do IPMA.`,
    head: [
      'Ano',
      'mm',
      'Diferença para a normal (mm)',
      '% da normal',
      'Posição entre os mais secos',
      'Posição entre os mais chuvosos',
      'Estado',
    ],
    rows: mainlandAnnual.map((row) => [
      String(row.year),
      one(row.mm),
      signedOne(row.anomaly),
      `${formatInteger(row.pctNormal)}%`,
      String(dry.get(row.year)),
      String(wet.get(row.year)),
      statusName(row.provisional),
    ]),
  }
}

function monthlyTable(): MonthlyTable {
  const normalOf = new Map(mainlandCalendar.map((row) => [row.month, row.normal]))
  const years = [...new Set(mainlandMonthly.map((row) => row.year))]
  const cell = (year: number, month: number, mode: 'pct' | 'mm') => {
    const row = mainlandMonthly.find((item) => item.year === year && item.month === month)
    if (!row) {
      return ''
    }
    const value =
      mode === 'pct' ? `${formatInteger((row.mm / normalOf.get(month)!) * 100)}%` : one(row.mm)
    return `${value}${row.provisional ? provisionalMark : ''}`
  }
  const grid = (mode: 'pct' | 'mm') =>
    years.map((year) => [String(year), ...months.map((month) => cell(year, month, mode))])
  const tail = `${provisionalMark} Provisório (boletins mensais do IPMA, desde ${f.provisional.from}).`
  return {
    key: 'mensal',
    className: `${local.numbers} ${local.secondNumeric}`,
    label: `O continente, mês a mês (${periodText(drawFrom, f.lastYear)})`,
    head: ['Ano', ...months.map(monthName)],
    modeLabels: { pct: '% da normal', mm: 'mm' },
    captions: {
      pct: `O continente, mês a mês, em percentagem da normal ${periodText(f.normal.from, f.normal.to)} desse mês (100% = um mês normal). ${tail}`,
      mm: `O continente, mês a mês, em mm. ${tail}`,
    },
    rows: { pct: grid('pct'), mm: grid('mm') },
  }
}

function trendsTable(): DataTable {
  return {
    key: 'tendencias',
    className: `${local.numbers} ${local.secondNumeric}`,
    label: 'Tendências',
    caption: `Todas as janelas calculadas: reta pelos totais anuais (mínimos quadrados), em mm por década, com o intervalo de confiança a 95%. Desde ${f.provisional.from}, valores provisórios.`,
    head: [
      'Período',
      'Anos',
      'Média (mm por ano)',
      'Declive (mm por década)',
      'IC 95%: de',
      'IC 95%: a',
    ],
    rows: Object.values(summary.mainland.trends).map((trend) => [
      periodText(trend.from, trend.to),
      String(trend.n),
      one(trend.mean),
      signedWhole(trend.slopePerDecade),
      signedWhole(trend.ci95Low),
      signedWhole(trend.ci95High),
    ]),
  }
}

function citiesTable(): DataTable {
  const order = citiesByRainDays(cityNormals)
  return {
    key: 'cidades',
    className: `${local.numbers} ${local.thirdText}`,
    label: `${formatCountWord(f.cities.count, { capitalize: true, feminine: true })} cidades, ano normal (${periodText(f.normal.from, f.normal.to)})`,
    caption: `${formatCountWord(f.cities.count, { capitalize: true, feminine: true })} cidades, ano normal (${periodText(f.normal.from, f.normal.to)}), por mês: mm, dias de chuva (pelo menos ${formatInteger(f.thresholdMm)} mm) e percentagem dos dias. Normais do IPMA, séries híbridas (observações e modelo WRF).`,
    head: ['Cidade', 'Estação', 'Mês', 'mm', 'Dias de chuva', '% dos dias'],
    rows: order.flatMap((city) =>
      [...months, 0].map((month) => {
        const row = cityNormals.find((item) => item.city === city.city && item.month === month)!
        return [
          row.name,
          row.station,
          month === 0 ? 'Ano' : monthName(month),
          one(row.mm),
          one(row.rainDays),
          `${one(row.pctRainDays)}%`,
        ]
      }),
    ),
  }
}

function normalsTable(): DataTable {
  const n = f.normals
  const dash = '—'
  const normalsText = periodText(n.from, n.to)
  const missing = districtCapitalNormals.filter((row) => row.mm === null)
  const rows = [
    ...n.portugal.map((row) => ({ ...row, source: 'IPMA, normal' })),
    ...n.europe.map((row) => ({ ...row, source: 'ECA&D' })),
  ]
  return {
    key: 'normais-cidades-capitais',
    className: `${local.numbers} ${local.thirdText}`,
    label: `Cidades portuguesas e capitais europeias, ano normal (${normalsText})`,
    caption: `Cidades portuguesas e capitais europeias, ano normal (${normalsText}): mm por ano, dias de chuva (pelo menos ${formatInteger(f.thresholdMm)} mm) e chuva por dia de chuva (total do ano a dividir pelos dias de chuva).`,
    head: [
      'Cidade',
      'Estação',
      'Fonte',
      'mm por ano',
      'Dias de chuva por ano',
      'Chuva por dia de chuva (mm)',
    ],
    rows: [
      ...rows.map((row) => [
        row.name,
        row.station,
        row.source,
        one(row.mm),
        one(row.rainDays),
        one(row.perRainDay),
      ]),
      ...missing.map((row) => [row.city, dash, 'IPMA, sem normal publicada', dash, dash, dash]),
    ],
    note: (
      <p className={styles.sourceNote}>
        Normais do IPMA ({formatInteger(n.hybridCount)} das {formatInteger(n.portugal.length)} em
        séries híbridas) e observações do ECA&amp;D: tipos de dados diferentes.{' '}
        {formatList(n.missing)} sem normal publicada; {formatList(n.excludedCapitals)} fora por anos
        incompletos.
      </p>
    ),
  }
}

function capitalsTable(): DataTable {
  const dash = '—'
  const period = f.capitals.period.replace('-', '–')
  const recentPeriod = f.capitals.recentPeriod.replace('-', '–')
  return {
    key: 'capitais',
    className: `${local.numbers} ${local.thirdText}`,
    label: `Lisboa e as capitais, ${period} e ${recentPeriod}`,
    caption: `Lisboa e as capitais: médias anuais em ${period} (mm, dias de chuva, % dos dias, média da chuva nos dias de chuva) e em ${recentPeriod} (mm; dias só das capitais).`,
    head: [
      'Período',
      'Cidade',
      'Estação',
      'mm por ano',
      'Dias de chuva por ano',
      '% dos dias',
      'Média num dia de chuva (mm)',
    ],
    rows: capitals.map((row) => [
      row.period.replace('-', '–'),
      row.name,
      row.station,
      one(row.mm),
      row.rainDays === null ? dash : one(row.rainDays),
      row.pctRainDays === null ? dash : `${one(row.pctRainDays)}%`,
      row.wetDayMean === null ? dash : one(row.wetDayMean),
    ]),
    note: (
      <p className={styles.sourceNote}>
        Uma estação por cidade. Lisboa em {recentPeriod}: soma dos valores mensais dos boletins do
        IPMA, de três estações ({method.lisbonBulletinStations}), sem dias de chuva.
      </p>
    ),
  }
}

export default function ChuvaDadosPage() {
  return (
    <>
      <div className={styles.articleBody}>
        <p>
          Os números do artigo, ano a ano e mês a mês. Precipitação em mm. Desde{' '}
          {f.provisional.from}, os valores do continente são provisórios.
        </p>
      </div>
      <ChuvaTables
        after={[trendsTable(), citiesTable(), normalsTable(), capitalsTable()]}
        before={[annualTable()]}
        monthly={monthlyTable()}
      />
      <DownloadList downloads={chuvaDownloads} />
    </>
  )
}

import type { DataTable } from '@/components/article/TablesTabs'
import { formatDecimal } from '@/lib/format'
import {
  monthName,
  seriesTitle,
  signedDecimal,
  viewLabel,
  yearGrid,
  type TemperatureKey,
} from '@/lib/temperatura/temperatura'

import { figures } from './article-data'
import {
  annualNormal,
  monthlyAnomalies,
  monthlySeries,
  normal1991to2020,
  periodChanges,
  periods,
  recentMonths,
} from './temperatura-portugal-data'
import styles from './Temperatura.module.css'
import { TemperaturaTables, type MonthlyTable, type MonthlyValue } from './TemperaturaTables'

const two = (value: number) => formatDecimal(value, 2)
const rowName = (month: number) => (month === 0 ? 'Ano' : monthName(month))
const { long, normal, cycle, thisYear } = figures

/** As tabelas do separador Dados, calculadas no servidor. */
function buildTables(): DataTable[] {
  const periodKeys = Object.keys(periods[0]!.tmax)
  const periodText = (key: string) => key.replace('-', '–')
  const change = (view: string, month: number) =>
    periodChanges.find((row) => row.view === view && row.month === month)!
  const comparisons = [long.view, normal.view]

  return [
    {
      key: 'normal',
      label: `Um ano normal (${cycle.years.text})`,
      caption: `Um ano normal (${cycle.years.text}), em °C: média das máximas, temperatura média, média das mínimas e diferença entre máximas e mínimas.`,
      head: [
        'Mês',
        'Média das máximas',
        'Temperatura média',
        'Média das mínimas',
        'Diferença entre máximas e mínimas',
      ],
      rows: [
        ...normal1991to2020.map((row) => [
          rowName(row.month),
          two(row.tmax),
          two(row.tmed),
          two(row.tmin),
          two(row.range),
        ]),
        [
          'Ano',
          two(annualNormal.tmax),
          two(annualNormal.tmed),
          two(annualNormal.tmin),
          two(figures.cycle.annualRange),
        ],
      ],
    },
    {
      key: 'subida',
      label: 'Quanto subiu, por mês',
      caption: `Média das máximas e das mínimas em quatro períodos e diferenças entre eles, em °C. As diferenças são calculadas antes de arredondar. Desde ${figures.series.bulletinsStartText}, valores provisórios.`,
      head: [
        'Mês',
        ...(['tmax', 'tmin'] as const).flatMap((key) =>
          periodKeys.map(
            (period) => `${key === 'tmax' ? 'Máximas' : 'Mínimas'} ${periodText(period)}`,
          ),
        ),
        ...comparisons.flatMap((view) => [
          `Diferença nas máximas, ${viewLabel(view)}`,
          `Diferença nas mínimas, ${viewLabel(view)}`,
        ]),
      ],
      rows: periods.map((row) => [
        rowName(row.month),
        ...periodKeys.map((period) => two(row.tmax[period]!)),
        ...periodKeys.map((period) => two(row.tmin[period]!)),
        ...comparisons.flatMap((view) => [
          signedDecimal(change(view, row.month).tmax),
          signedDecimal(change(view, row.month).tmin),
        ]),
      ]),
    },
    {
      key: 'ano-em-curso',
      label: `${thisYear.year} mês a mês`,
      caption: `${thisYear.year}, de janeiro a ${figures.last.name}, em °C, e a diferença para a normal ${cycle.years.text}. Todos os valores são provisórios.`,
      head: [
        'Mês',
        'Média das máximas',
        'Temperatura média',
        'Média das mínimas',
        'Máximas face à normal',
        'Média face à normal',
        'Mínimas face à normal',
        'Estado',
      ],
      rows: recentMonths
        .filter((row) => row.year === thisYear.year)
        .map((row) => [
          rowName(row.month),
          two(row.tmax),
          two(row.tmed),
          two(row.tmin),
          signedDecimal(row.anomalyTmax, 2),
          signedDecimal(row.anomalyTmed, 2),
          signedDecimal(row.anomalyTmin, 2),
          row.provisional ? 'provisório' : 'definitivo',
        ]),
    },
  ]
}

/** Símbolo dos meses provisórios na tabela de todos os meses. */
const provisionalMark = '*'

/** Tabela 4, a alternativa à espiral: uma linha por ano, uma coluna por mês, para cada série. */
function buildMonthlyTable(): MonthlyTable {
  const reference = long.from.text
  const sources = { anomaly: monthlyAnomalies, absolute: monthlySeries } as const
  const format = {
    anomaly: (value: number) => signedDecimal(value, 2),
    absolute: two,
  } as const
  const grid = (key: TemperatureKey, value: MonthlyValue) =>
    yearGrid(sources[value], key).map((row) => [
      String(row.year),
      ...row.months.map((cell) =>
        cell ? `${format[value](cell.value)}${cell.provisional ? provisionalMark : ''}` : '',
      ),
    ])
  const caption = (key: TemperatureKey, value: MonthlyValue) =>
    `Todos os meses desde ${figures.firstYear}, em °C: ${seriesTitle(key).toLowerCase()}${value === 'anomaly' ? `, diferença face à média desse mês em ${reference}` : ''}. ${provisionalMark} Provisório (desde ${figures.series.bulletinsStartText}); ${figures.thisYear.year} só até ${figures.last.name}.`
  /** Uma entrada por escolha (série e valor). */
  const byChoice = <T,>(make: (key: TemperatureKey, value: MonthlyValue) => T) => ({
    'tmax-anomaly': make('tmax', 'anomaly'),
    'tmax-absolute': make('tmax', 'absolute'),
    'tmed-anomaly': make('tmed', 'anomaly'),
    'tmed-absolute': make('tmed', 'absolute'),
    'tmin-anomaly': make('tmin', 'anomaly'),
    'tmin-absolute': make('tmin', 'absolute'),
  })

  return {
    key: 'todos-os-meses',
    label: `Todos os meses desde ${figures.firstYear}`,
    head: ['Ano', ...Array.from({ length: 12 }, (_, index) => monthName(index + 1))],
    className: `${styles.numbers} ${styles.monthly}`,
    wrapClassName: styles.monthlyWrap,
    valueLabels: { anomaly: `Diferença face a ${reference}`, absolute: 'Temperatura' },
    captions: byChoice(caption),
    rows: byChoice(grid),
  }
}

export function TemperaturaTablesTabs() {
  return (
    <TemperaturaTables
      monthly={buildMonthlyTable()}
      tables={buildTables().map((table) => ({
        ...table,
        className: styles.numbers,
        wrapClassName: styles.fullHeight,
      }))}
    />
  )
}

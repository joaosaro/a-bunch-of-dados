import type { ReactNode } from 'react'

import { DownloadList } from '@/components/article/DownloadList'
import { TablesTabs, type DataTable } from '@/components/article/TablesTabs'
import { formatDate, formatInteger } from '@/lib/format'
import { gamesText, leagueFormats, playText, seasonLabel, startYear } from '@/lib/ligas/ligas'
import { articleTabMetadata } from '@/lib/social/metadata'

import styles from '../../../page.module.css'
import {
  calendarYears,
  countryCards,
  figures,
  leaguesDownloads,
  leaguesPost,
  seasons,
} from '../article-data'
import { formatLabels, groupNames, leagues } from '../leagues-data'
import local from '../Ligas.module.css'

export const metadata = articleTabMetadata(leaguesPost, 'dados')

const f = figures
const dash = '—'
/** Por ordem alfabética, como na lista do mapa. */
const rows = countryCards.map((card) => leagues.find((league) => league.code === card.code)!)
/** Uma nota por baixo da tabela. Tem `key` porque chega ao separador (cliente) como elemento do servidor. */
const note = (text: ReactNode) => (
  <p className={styles.sourceNote} key="note">
    {text}
  </p>
)
const external = (href: string, label: string) => (
  <a href={href} key={href} rel="noreferrer" target="_blank">
    {label}
  </a>
)
/** O formato e, quando há mais a dizer, como se joga. */
const formatCell = (season: (typeof leagues)[number]['now']) => {
  const [format, play] = [formatLabels[season.format], playText(season)]
  return play === format ? format : `${format}. ${play}`
}
const signed = (value: number) => (value > 0 ? `+${value}` : `−${-value}`)
const lowConfidence = rows.filter((league) => league.source.confidence !== 'alta')

const leaguesTable: DataTable = {
  key: 'ligas',
  className: `${local.text} ${local.wide}`,
  label: `As ${f.leagues} ligas`,
  caption: `Clubes, formato e jogos por clube em ${seasons.before} e em ${seasons.now}. Nas ligas de ano civil, 2016 e 2026.`,
  head: [
    'País',
    'Liga',
    `Clubes ${seasons.before}`,
    `Clubes ${seasons.now}`,
    'Diferença',
    `Formato ${seasons.before}`,
    `Formato ${seasons.now}`,
    `Jogos ${seasons.before}`,
    `Jogos ${seasons.now}`,
    'Assim desde',
  ],
  rows: rows.map((league) => {
    const { before, now } = league
    return [
      league.country,
      league.league,
      String(before.clubs),
      `${now.clubs}${league.source.confidence === 'baixa' ? '*' : ''}`,
      now.clubs === before.clubs ? dash : signed(now.clubs - before.clubs),
      formatCell(before),
      formatCell(now),
      gamesText(before),
      gamesText(now),
      league.since ?? `${before.season} ou antes`,
    ]
  }),
  note: note(
    '«Assim desde» é a primeira época com o número de clubes e o formato atuais, juntos. Jogos previstos por clube, sem os play-offs à parte. O asterisco marca um número de clubes e um formato por confirmar.',
  ),
}

const historyTable: DataTable = {
  key: 'epocas',
  className: local.text,
  label: 'Época a época',
  caption: `Todos os modelos de cada liga entre ${seasons.before} e ${seasons.now}. Conta o formato previsto; as exceções da pandemia estão no separador Método.`,
  head: ['País', 'De', 'A', 'Clubes', 'Formato', 'Como se jogava'],
  rows: rows.flatMap((league) =>
    league.history.map((row, index) => {
      const next = league.history[index + 1]
      const last = next ? startYear(next.from) - 1 : calendarYears.now
      return [
        league.country,
        row.from,
        // As épocas de ano civil escrevem-se só com um ano.
        row.from.includes('/') ? seasonLabel(last) : String(last),
        String(row.clubs),
        formatLabels[row.format],
        row.description,
      ]
    }),
  ),
}

const populationTable: DataTable = {
  key: 'populacao',
  className: local.text,
  label: 'Habitantes por clube',
  caption: `A população mais recente a dividir pelos clubes de ${seasons.now}, da que tem menos habitantes por clube para a que tem mais.`,
  head: ['País', 'População', 'Data', 'Estado', 'Clubes', 'Habitantes por clube'],
  rows: [...rows]
    .sort((a, b) => a.peoplePerClubRank - b.peoplePerClubRank)
    .map((league) => [
      league.country,
      formatInteger(league.population),
      formatDate(league.populationDate, { day: 'numeric', month: 'short', year: 'numeric' }),
      league.populationStatus,
      String(league.now.clubs),
      formatInteger(league.peoplePerClub),
    ]),
  note: note(
    'Eurostat, exceto o Reino Unido (ONS), o Kosovo (instituto de estatística) e a Ucrânia. A população da Ucrânia é uma estimativa do Instituto Ptukha para o território controlado pelo governo: não há número oficial. A da Moldávia não inclui a Transnístria, de onde vem um dos clubes. Não calculámos esta conta para 2016/17.',
  ),
}

const groupsTable: DataTable = {
  key: 'grupos',
  className: local.text,
  label: 'Grupos de países',
  caption: `Os grupos pela população mais recente e pelo número de clubes de ${seasons.now}, do país menos para o mais populoso em cada um.`,
  head: ['Grupo', 'País', 'População', 'Clubes', 'Formato', 'De fronteira'],
  rows: [...rows]
    .sort((a, b) => a.group - b.group || a.population - b.population)
    .map((league) => [
      groupNames[league.group]!,
      league.country,
      formatInteger(league.population),
      String(league.now.clubs),
      formatLabels[league.now.format],
      league.groupEdge ? 'sim' : dash,
    ]),
  note: note(
    '«De fronteira»: muda de grupo com outra forma de fazer a conta, explicada no separador Método. O formato não entrou no agrupamento.',
  ),
}

const formatsTable: DataTable = {
  key: 'formatos',
  className: local.text,
  label: 'Ligas por formato',
  caption: `Quantas das ${f.leagues} ligas usam cada formato, e quais em ${seasons.now}.`,
  head: ['Formato', seasons.before, seasons.now, `Países em ${seasons.now}`],
  rows: leagueFormats.map((format) => [
    formatLabels[format],
    String(f.before[format]),
    String(f.now[format]),
    rows
      .filter((league) => league.now.format === format)
      .map((league) => `${league.country} (${league.now.clubs})`)
      .join(', '),
  ]),
}

const sourcesTable: DataTable = {
  key: 'fontes',
  className: local.text,
  label: 'Fontes por liga',
  caption:
    'De onde vêm o número de clubes e o formato de cada liga, e a confiança nos desta época.',
  head: ['País', seasons.before, seasons.now, 'Confiança'],
  rows: rows.map(({ country, before, source }) => [
    country,
    external(source.before, `RSSSF, ${before.season}`),
    external(source.now, source.nowName),
    source.confidence,
  ]),
  note: note(
    `Confiança média ou baixa em ${lowConfidence.length} ligas: não encontrámos o regulamento desta época. O porquê de cada caso está no separador Método.`,
  ),
}

export default function LigasEuropeiasDadosPage() {
  return (
    <>
      <div className={styles.articleBody}>
        <p>
          Os números do artigo, liga a liga. Contam as ligas principais masculinas de {f.leagues}{' '}
          países, com o número de clubes que começaram cada época.
        </p>
      </div>
      <TablesTabs
        tables={[
          leaguesTable,
          historyTable,
          populationTable,
          groupsTable,
          formatsTable,
          sourcesTable,
        ]}
      />
      <DownloadList downloads={leaguesDownloads} />
    </>
  )
}

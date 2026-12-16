import { DownloadList } from '@/components/article/DownloadList'
import { TablesTabs, type DataTable } from '@/components/article/TablesTabs'
import { seasonPosition, wonWithText } from '@/lib/campeonatos/campeonatos'
import { formatInteger, formatRate } from '@/lib/format'
import { articleTabMetadata } from '@/lib/social/metadata'

import styles from '../../../page.module.css'
import {
  championshipsDownloads,
  championshipsPost,
  eraRules,
  figures,
  ofClub,
} from '../article-data'
import local from '../Campeonatos.module.css'
import {
  arrivals,
  bigThreeGap,
  championships,
  bigThreeGapPeriods,
  coachExtraTests,
  periods,
  streaks,
  type ArrivalRow,
} from '../championships-data'

export const metadata = articleTabMetadata(championshipsPost, 'dados')

const f = figures
/** A era do FC Porto antes de se alargar a títulos vizinhos. */
const core = f.eras.porto.core!
const dash = '—'
/** Uma nota por baixo da tabela. Tem `key` porque chega ao separador (cliente) como elemento do servidor. */
const note = (text: string) => (
  <p className={styles.sourceNote} key="note">
    {text}
  </p>
)
const titlesList = (titles: ReadonlyArray<{ club: string; titles: number }>) =>
  titles.map((row) => `${row.club} ${row.titles}`).join(', ')
const periodName = (id: number) => {
  const { owner } = periods.find((period) => period.id === id)!
  return owner ? `Era ${ofClub(owner)}` : 'Sem dono'
}

const championsTable: DataTable = {
  key: 'campeoes',
  className: local.text,
  label: 'Campeões',
  caption:
    'O campeão e o segundo de cada época, e os pontos de avanço. Zero: acabaram com os mesmos pontos.',
  head: ['Época', 'Campeão', 'Título n.º', 'Segundo', 'Avanço', 'Período', 'Seguidos', 'À volta'],
  rows: championships.map((row) => [
    row.season,
    row.champion,
    String(row.titleNumber),
    row.runnerUp,
    String(row.gap),
    periodName(row.period),
    row.streak ?? dash,
    `${row.around.titles} (${row.around.clubs.join(' e ')})`,
  ]),
  note: note(
    '«À volta» são os títulos do clube mais ganhador nas 10 épocas à volta, a grossura da cobra. Até 1994/95 a vitória valia 2 pontos; desde 1995/96 vale 3. Os avanços das duas fases não se comparam. Em 1944/45, o Sporting e o Belenenses acabaram com os mesmos pontos e as fontes divergem no segundo lugar. Em 1986/87, a lista da RSSSF dá 2 pontos de avanço; usamos os 3 da classificação final. Em 2007/08, contamos os 6 pontos que o FC Porto perdeu no Apito Final e recuperou em 2017.',
  ),
}

const periodsTable: DataTable = {
  key: 'periodos',
  className: local.text,
  label: 'Eras e períodos sem dono',
  caption: `Era: pelo menos ${f.rule.minTitles} títulos em ${f.rule.window} épocas seguidas, alargada a títulos vizinhos do clube se a percentagem de títulos, arredondada, não baixar. É uma regra nossa. O último período está em aberto.`,
  head: ['Período', 'De', 'A', 'Épocas', 'Títulos'],
  rows: periods.map((row) => [
    periodName(row.id),
    row.from,
    row.to,
    String(row.seasons),
    titlesList(row.titles),
  ]),
  note: note(
    `O alargamento só muda a era do FC Porto: sem ele, ia de ${core.from} a ${core.to}, com ${core.titles} títulos em ${core.seasons} épocas.`,
  ),
}

const streaksTable: DataTable = {
  key: 'seguidos',
  className: local.text,
  label: 'Três ou mais seguidos',
  caption: 'Todas as vezes que um clube ganhou três ou mais campeonatos seguidos.',
  head: ['Clube', 'De', 'A', 'Títulos seguidos', 'Nome'],
  rows: streaks.map((row) => [row.club, row.from, row.to, String(row.titles), row.name]),
}

const rulesTable: DataTable = {
  key: 'regras',
  className: local.text,
  label: 'Outras regras',
  caption: `As eras encontradas com ${eraRules.length} regras, todas com o mesmo alargamento a títulos vizinhos. Com as mais largas, as eras de dois clubes podem sobrepor-se.`,
  head: ['Regra', 'Clube', 'Era'],
  rows: eraRules.flatMap((rule) => rule.eras.map((era) => [rule.label, era.club, era.text])),
}

const inChart: Record<ArrivalRow['verdict'], string> = {
  passa: 'Com mudança documentada',
  exceção: 'Exceção, sem mudança documentada',
  'em aberto': 'Em aberto',
  comparação: 'Para comparar',
}
const inTen = (row: ArrivalRow) => `${row.before} em ${row.beforeSeasons}`

const arrivalsTable: DataTable = {
  key: 'chegadas',
  className: local.text,
  label: 'Chegadas',
  caption: `Campeonatos do clube no mandato de um presidente, ou na passagem de um treinador e em mais ${f.coachExtra} épocas, e nas ${f.arrivalSpan} épocas antes.`,
  head: [
    'Pessoa',
    'Cargo',
    'Clube',
    'Épocas contadas',
    'Antes',
    'Depois',
    'Com quem foram ganhos',
    'No clube',
    'Porque está aqui',
  ],
  rows: arrivals.map((row) => [
    row.person,
    row.role,
    row.club,
    `${row.firstSeason} a ${row.until}${row.open ? ' (em aberto)' : ''}`,
    inTen(row),
    `${row.titles} em ${row.seasons}`,
    wonWith(row),
    row.documentedChange ?? 'Não encontrámos uma mudança documentada',
    inChart[row.verdict],
  ]),
  note: note(
    `Contam os campeonatos do clube, com qualquer treinador. Jorge Jesus é uma exceção, por decisão do editor: está na cobra, mas não encontrámos uma mudança concreta documentada no clube. Ruben Amorim e Frederico Varandas estão em aberto: a conta de Amorim vai até ${f.arrivals.amorim.planned} e a de Varandas até ao fim do mandato. Ficam de fora Camacho (Benfica, 2007/08) e Guttmann no FC Porto (1958/59), que pegaram na equipa com o campeonato a decorrer, e Szabo (Sporting, 1937), porque antes dele só havia ${seasonPosition(championships, '1937/38')} campeonatos para contar. Cândido de Oliveira foi contratado por Ribeiro Ferreira e entra nessa conta. Bogalho, Vieira de Brito e os treinadores para comparar não têm seta na cobra.`,
  ),
}

/** «3 com Jorge Jesus e 2 com Rui Vitória». */
function wonWith(row: ArrivalRow) {
  if (row.wonWith === null) {
    return 'Vários treinadores'
  }
  return row.wonWith.length === 0 ? dash : wonWithText(row.wonWith)
}

const extraTable: DataTable = {
  key: 'epocas-a-mais',
  className: local.text,
  label: 'Épocas a mais',
  caption: `A conta de cada treinador se contassem 0, 1, 2 ou 3 épocas depois da saída. A nossa regra são ${f.coachExtra}.`,
  head: [
    'Treinador',
    'Clube',
    'Antes',
    ...coachExtraTests[0]!.counts.map(({ extra }) => `Mais ${extra}`),
  ],
  rows: coachExtraTests.map((test) => {
    const row = arrivals.find((item) => item.id === test.id)!
    return [
      row.person,
      row.club,
      inTen(row),
      ...test.counts.map((item) => `${item.titles} em ${item.seasons}${item.open ? '*' : ''}`),
    ]
  }),
  note: note(
    'O intervalo entre as duas passagens de Pedroto conta sempre. O asterisco marca as contas em aberto.',
  ),
}

const gapTable: DataTable = {
  key: 'outros',
  className: local.text,
  label: 'Três grandes contra os outros',
  caption:
    'Jogos de campeonato de Benfica, FC Porto e Sporting contra os outros clubes. As últimas colunas dão a parte de vitórias.',
  head: [
    'Época',
    'Clubes',
    'Jogos',
    'Vitórias',
    'Empates',
    'Derrotas',
    'Os três',
    'Benfica',
    'FC Porto',
    'Sporting',
  ],
  rows: bigThreeGap.map((row) => [
    row.season,
    String(row.clubs),
    String(row.games),
    String(row.won),
    String(row.drawn),
    String(row.lost),
    formatRate(row.wonShare),
    formatRate(row.byClub.Benfica),
    formatRate(row.byClub['FC Porto']),
    formatRate(row.byClub.Sporting),
  ]),
  note: note(
    'Resultados da RSSSF até 1993/94 e do football-data.co.uk desde 1994/95. De 1994/95 a 2004/05, as duas fontes dão os mesmos números.',
  ),
}

const gapPeriodsTable: DataTable = {
  key: 'outros-periodos',
  className: local.text,
  label: 'Três grandes, por período',
  caption: 'A mesma conta, somando os jogos de cada período. Os períodos são os da cobra.',
  head: [
    'Período',
    'De',
    'A',
    'Épocas',
    'Clubes',
    'Jogos',
    'Vitórias',
    'Empates',
    'Derrotas',
    'Parte de vitórias',
  ],
  rows: bigThreeGapPeriods.map((row) => [
    periodName(row.period),
    row.from,
    row.to,
    String(row.seasons),
    row.fewestClubs === row.mostClubs
      ? String(row.mostClubs)
      : `${row.fewestClubs} a ${row.mostClubs}`,
    formatInteger(row.games),
    formatInteger(row.won),
    formatInteger(row.drawn),
    formatInteger(row.lost),
    formatRate(row.wonShare),
  ]),
  note: note(
    `No primeiro período, o Belenenses acabou nos três primeiros em ${f.gap.belenenses.topThree} das ${f.gap.belenenses.seasons} épocas. Sem os jogos contra ele, os três grandes ganharam ${formatRate(f.gap.belenenses.wonShare)} (${f.gap.belenenses.won} em ${f.gap.belenenses.games}).`,
  ),
}

export default function CampeonatosNacionaisDadosPage() {
  return (
    <>
      <div className={styles.articleBody}>
        <p>
          Os números do artigo, época a época. Contam só os campeonatos oficialmente reconhecidos,
          de {f.first} a {f.last}; a época de 2026/27 está em curso e não entra.
        </p>
      </div>
      <TablesTabs
        tables={[
          championsTable,
          periodsTable,
          streaksTable,
          rulesTable,
          arrivalsTable,
          extraTable,
          gapTable,
          gapPeriodsTable,
        ]}
      />
      <DownloadList downloads={championshipsDownloads} />
    </>
  )
}

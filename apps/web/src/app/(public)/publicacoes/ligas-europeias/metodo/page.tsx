import { formatCountWord, formatDecimal, formatList } from '@/lib/format'
import { capitalize, inCountry, theCountry } from '@/lib/ligas/ligas'
import { articleTabMetadata } from '@/lib/social/metadata'

import styles from '../../../page.module.css'
import {
  calendarYears,
  consultedText,
  countryCards,
  figures,
  leaguesPost,
  previousSeason,
  seasons,
} from '../article-data'
import {
  clubsTrend,
  groupMoves,
  groupNames,
  leagues,
  leaguesCheckedInResults,
} from '../leagues-data'

export const metadata = articleTabMetadata(leaguesPost, 'metodo')

const f = figures
const leagueOf = (code: string) => leagues.find((league) => league.code === code)!
const withConfidence = (level: 'média' | 'baixa') =>
  countryCards
    .filter((card) => leagueOf(card.code).source.confidence === level)
    .map((card) => card.country)
const kosovo = leagueOf('KOS')
const ukraine = leagueOf('UKR')
/** O último número oficial do Eurostat para a Ucrânia, a 1 de janeiro de 2022 (na nota dos dados). */
const ukraine2022 = Number(
  ukraine.populationNote!.match(/é (\d+[\s\d]*),/)![1]!.replaceAll(/\s/g, ''),
)
const firm = leagues.filter((league) => league.source.confidence === 'alta').length
const eurostat = leagues.filter(
  (league) => league.populationDate === `${calendarYears.now}-01-01`,
).length

export default function LigasEuropeiasMetodoPage() {
  return (
    <div className={styles.articleBody}>
      <section aria-labelledby="method-title" className={styles.methodBox} id="metodo">
        <h2 id="method-title">Como fizemos isto</h2>
        <ul>
          <li>
            <strong>O que conta.</strong> A liga principal masculina de {f.leagues} países europeus
            com mais de um milhão de habitantes, escolhidos pelo editor. Ficam de fora, entre
            outros, a Rússia, a Bielorrússia, Chipre e Israel. Por isso falamos sempre das{' '}
            {f.leagues} ligas, e não de toda a Europa.
          </li>
          <li>
            <strong>As épocas.</strong> Comparamos {seasons.before} com {seasons.now}.{' '}
            {capitalize(formatList(f.calendarYear.map(inCountry)))}, a época é o ano civil:
            comparamos {calendarYears.before} com {calendarYears.now}. A época de {seasons.now} está
            em curso; conta o que está previsto.
          </li>
          <li>
            <strong>Os clubes.</strong> Contamos os que começaram a época, mesmo que um tenha
            desistido ou sido excluído depois, como na Eslováquia em {seasons.before} e na Lituânia
            em {calendarYears.now}.
          </li>
          <li>
            <strong>Os três formatos.</strong> A regra é uma só: como se decide o campeão.{' '}
            <em>Duas voltas</em>: todos contra todos, em casa e fora. <em>Três ou quatro voltas</em>
            : o mesmo, mais vezes, sem divisão. <em>Fase final</em>: depois da fase regular, os
            primeiros jogam uma segunda fase e é ela que decide o título, seja qual for o número de
            voltas antes. Por isso a Escócia, com três voltas e uma divisão, está na fase final.
          </li>
          <li>
            <strong>O que não muda o formato.</strong> Os play-offs só para lugares europeus,
            permanência ou descida. É o caso dos Países Baixos e da Grécia em {seasons.before}: o
            campeão já estava decidido. Mudanças dentro do mesmo formato também não contam: a
            Irlanda e o Kosovo passaram de três para quatro voltas, o País de Gales mudou os grupos
            e a Áustria deixou de cortar os pontos a metade.
          </li>
          <li>
            <strong>Desde quando.</strong> Percorremos as {f.seasons} épocas, para apanhar mudanças
            que se anulam. «É assim desde» é a primeira época com o número de clubes e o formato
            atuais, juntos. Nas épocas encurtadas pela pandemia, usamos o formato previsto, quando
            se sabe; na Letónia, na Lituânia e na Estónia, em 2020, o que se jogou.
          </li>
          <li>
            <strong>Os jogos por clube.</strong> São os previstos, sem os play-offs à parte.
          </li>
          <li>
            <strong>O que está por confirmar.</strong> {formatList(withConfidence('baixa'))},{' '}
            {seasons.now}: os {kosovo.now.clubs} clubes vêm de um site de resultados e as quatro
            voltas são as de {previousSeason}.{' '}
            {capitalize(formatList(withConfidence('média').map(inCountry)))}, não encontrámos o
            regulamento desta época: o formato vem da imprensa, de clubes, de sites da especialidade
            ou de épocas anteriores. As outras {firm} ligas têm por trás regulamentos, ligas ou
            federações, calendários ou resultados; em alguns casos, como o de Portugal, o formato
            foi lido na imprensa.
          </li>
          <li>
            <strong>As fontes.</strong> Até {previousSeason}, a RSSSF, um arquivo de estatísticas de
            futebol. Para {seasons.now}, regulamentos, calendários e comunicados e, quando não
            abriram, a imprensa. Conferimos os clubes de {leaguesCheckedInResults} ligas nos
            resultados do football-data.co.uk. O zerozero não nos deixou consultar os dados de forma
            automática e não foi usado.
          </li>
          <li>
            <strong>A população.</strong> Eurostat, 1 de janeiro de {calendarYears.now}, para{' '}
            {eurostat} países. Inglaterra, Escócia, País de Gales e Irlanda do Norte: ONS, meados de
            2025. Turquia: Eurostat, 1 de janeiro de 2025. Kosovo: estimativa do instituto de
            estatística, 31 de dezembro de 2025. Ucrânia: {formatDecimal(ukraine.population / 1e6)}{' '}
            milhões, estimativa do Instituto Ptukha para meados de 2026, só no território controlado
            pelo governo; não há número oficial. O último do Eurostat, de janeiro de 2022, era de{' '}
            {formatDecimal(ukraine2022 / 1e6)} milhões. Moldávia: sem a Transnístria, apesar de um
            clube de lá jogar na liga.
          </li>
          <li>
            <strong>Habitantes por clube.</strong> População mais recente a dividir pelos clubes de{' '}
            {seasons.now}. Não o calculámos para {seasons.before} e não o usamos para explicar o
            formato.
          </li>
          <li>
            <strong>A linha de tendência.</strong> É uma regressão linear do número de clubes sobre
            o logaritmo da população (R² de {formatDecimal(clubsTrend.r2, 2)}). A liga de um país
            com o dobro da população de outro tem, em média, mais{' '}
            {formatDecimal(clubsTrend.perDoubling)} clubes, com um intervalo de confiança de{' '}
            {clubsTrend.confidence}% entre {formatDecimal(clubsTrend.low)} e{' '}
            {formatDecimal(clubsTrend.high)}. Baralhámos os números de clubes{' '}
            {clubsTrend.shuffles / 1000} mil vezes e nunca saiu uma relação tão forte por acaso. O
            resultado mantém-se tirando um país de cada vez, sem as{' '}
            {formatCountWord(clubsTrend.ukLeagues, { feminine: true })} ligas do Reino Unido e com a
            população da Ucrânia de 2022. Mas nem sempre acerta: em {f.trend.missed} dos {f.leagues}{' '}
            países, falha por mais de dois clubes. Acima de{' '}
            {formatDecimal(clubsTrend.populous / 1e6)} milhões de habitantes a relação é bem mais
            fraca. E estes países são os que o editor escolheu, não uma amostra ao acaso.
          </li>
          <li>
            <strong>Os grupos de países.</strong> Usámos um método que junta os pontos mais próximos
            (k-means), com {formatCountWord(groupNames.length)} grupos, sobre a população, em escala
            logarítmica, e o número de clubes de {seasons.now}, com o mesmo peso. Repetimos a conta
            com outras duas escalas, com mais e menos peso para os clubes e com a população da
            Ucrânia de 2022: em cada uma, mudaram de grupo entre{' '}
            {formatCountWord(groupMoves.fewest)} e {formatCountWord(groupMoves.most)} países,{' '}
            {formatCountWord(f.groups.edge)} ao todo. São{' '}
            {formatList(
              leagues
                .filter((league) => league.groupEdge)
                .map((league) => theCountry(league.country)),
            )}
            . O formato não entrou na conta, e o número de clubes, sozinho, diz tanto sobre ele como
            os grupos. O número de grupos e os nomes são escolha nossa.
          </li>
          <li>
            <strong>O mapa.</strong> Fronteiras do Natural Earth (1:50 milhões, domínio público),
            simplificadas, numa projeção que mantém as áreas. A Crimeia aparece na Ucrânia, como a
            reconhecem a ONU e a União Europeia; o Natural Earth desenha-a na Rússia. Os Açores, a
            Madeira e as Canárias estão num quadro à parte, à mesma escala. O extremo leste da
            Turquia fica fora da moldura.
          </li>
          <li>
            <strong>O que não dizemos.</strong> Que um formato é melhor ou mais justo, que o tamanho
            do país explica o formato, nem porque é que cada liga mudou de formato.
          </li>
          <li>
            <strong>Código:</strong> <code>scripts/build-ligas-europeias.py</code> (dados) e{' '}
            <code>scripts/build-ligas-europeias-mapa.py</code> (mapa). Fontes consultadas a{' '}
            {consultedText}.
          </li>
        </ul>
      </section>
    </div>
  )
}

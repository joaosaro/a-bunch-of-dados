import { SourceList } from '@/components/article/SourceList'
import { TabNote } from '@/components/article/TabNote'
import {
  balkansLabelPlaces,
  balkansView,
  europeLabelPlaces,
  europeView,
} from '@/lib/charts/leagues-map'
import { formatCountWord, formatDecimal, formatList } from '@/lib/format'
import { ofCountry, theCountry } from '@/lib/ligas/ligas'
import { articleMetadata } from '@/lib/social/metadata'

import styles from '../../page.module.css'
import {
  calendarYears,
  consultedText,
  countryCards,
  countryGroups,
  figures,
  formats,
  leaguesPost,
  leaguesSources,
  populationItems,
  seasons,
  similarPopulation,
  sizes,
} from './article-data'
import { mapText, populationText, timelineText } from './chart-text'
import { FormatTimeline } from './FormatTimeline'
import { LeaguesMap } from './LeaguesMap'
import { PopulationClubs } from './PopulationClubs'
import { BalkansDrawing, EuropeDrawing, IslandNames, MapDefinitions } from './LeaguesMapDrawing'

export const metadata = articleMetadata(leaguesPost)

const f = figures
const { small, scotland, croatia, switzerland, belgium } = f.examples
const word = (value: number, feminine = false) => formatCountWord(value, { feminine })
const capitalized = (value: number, feminine = false) =>
  formatCountWord(value, { feminine, capitalize: true })
const millions = (value: number) => formatDecimal(value / 1e6).replace(',0', '')

const sections = [
  { id: 'como-se-joga', title: 'Joga-se como cá?' },
  { id: 'dez-anos', title: 'E era assim há dez anos?' },
  { id: 'populacao', title: 'País grande, liga grande?' },
  { id: 'resposta', title: 'Então, somos a exceção?' },
] as const
const heading = (index: number) => {
  const section = sections[index]!
  return (
    <h2 className={styles.sectionHeading} id={section.id}>
      {index + 1}. {section.title}
    </h2>
  )
}

export default function LigasEuropeiasPage() {
  return (
    <>
      <nav aria-label="Índice do artigo" className={styles.tableOfContents}>
        <p className={styles.kicker}>Neste artigo</p>
        <ol>
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>{section.title}</a>
            </li>
          ))}
        </ol>
      </nav>

      <div className={styles.articleBody}>
        {heading(0)}
        <p>
          {capitalized(f.clubs)} clubes, todos contra todos, em casa e fora. Quem soma mais pontos é
          campeão. É assim em Portugal e, com {f.clubs} ou {f.largest} clubes, em Inglaterra,
          Espanha, Itália, Alemanha e França. É fácil pensar que é assim em toda a Europa.
        </p>
        <p>Será? Vê quantos clubes tem a liga principal de cada país e como se decide o campeão.</p>
      </div>
      <LeaguesMap
        balkans={{ view: balkansView, labels: balkansLabelPlaces, drawing: <BalkansDrawing /> }}
        cards={countryCards}
        definitions={<MapDefinitions />}
        europe={{
          view: europeView,
          labels: europeLabelPlaces,
          drawing: <EuropeDrawing />,
          islandNames: <IslandNames />,
        }}
        formats={formats}
        initial="PRT"
        seasons={seasons}
        sizes={sizes}
        text={mapText}
      />
      <TabNote slug={leaguesPost.slug} tab="dados">
        Preferes uma tabela? Estão lá as {f.leagues} ligas, com a fonte de cada uma.
      </TabNote>
      <div className={styles.articleBody}>
        <p>
          Duas voltas não são a regra. Em {seasons.now}, só {f.now['duas-voltas']} das {f.leagues}{' '}
          ligas decidem o campeão assim. Em {f.now['fase-final']} há uma <strong>fase final</strong>
          : depois da fase regular, os primeiros jogam entre si e é aí que se decide o título. Na
          Escócia, por exemplo, os {scotland.clubs} clubes jogam {word(scotland.rounds, true)}{' '}
          voltas e depois dividem-se em {word(scotland.groups.length)} grupos de{' '}
          {word(scotland.groups[0]!.clubs)}.
        </p>
        <p>
          Nas outras {f.now['mais-voltas']}, os clubes encontram-se{' '}
          <strong>três ou quatro vezes</strong>, sem divisão. Na Croácia, são {croatia.clubs} clubes
          e {word(croatia.rounds, true)} voltas.
        </p>
        <p>
          O formato anda a par do tamanho da liga: alterna o mapa entre «Formato» e «N.º de clubes».
          Todas as que têm {f.clubs} ou mais clubes jogam a duas voltas; nenhuma com {f.smallSize}{' '}
          ou menos o faz. A conta ajuda a perceber: com {small.clubs} clubes, duas voltas dão só{' '}
          {small.games} jogos a cada um. Com {f.clubs}, dão {f.games}.
        </p>
        <p>
          Já o tamanho do país não chega para adivinhar o formato. Filtra o mapa entre{' '}
          {millions(similarPopulation.from)} e {millions(similarPopulation.to)} milhões de
          habitantes: ficam {formatList(f.similar.map(theCountry))}. Juntos, usam os três.
        </p>

        {heading(1)}
        <p>
          Volta ao mapa e escolhe {seasons.before}. Se o filtraste, carrega antes em «Mostrar
          todos». Um traço por baixo do número marca as ligas que mudaram de tamanho ou de formato:
          são {f.changed} das {f.leagues}. {capitalized(f.moreClubs, true)} têm hoje mais clubes e{' '}
          {word(f.fewerClubs, true)} têm menos.
        </p>
        <p>
          Há ainda {word(f.returned.length, true)} que parecem não ter mexido, mas mudaram pelo
          meio: {formatList(f.returned)}. A liga turca chegou a ter {f.turkey.most.clubs} clubes em{' '}
          {f.turkey.most.from}, porque a pandemia levou a federação a suspender as descidas na época
          anterior. Entretanto, voltou aos {f.turkey.now}.
        </p>
        <p>E o formato, mudou em que sentido?</p>
      </div>
      <FormatTimeline
        firstYear={calendarYears.before}
        formats={formats}
        lastYear={calendarYears.now}
        moves={f.moves}
        text={timelineText}
      />
      <div className={styles.articleBody}>
        <p>
          Nos dois. {capitalized(f.moves.entered.length, true)} ligas passaram a ter fase final e{' '}
          {word(f.moves.left.length, true)} largaram-na. A Suíça adotou-a em {switzerland.since},
          quando passou de {switzerland.before.clubs} para {switzerland.now.clubs} clubes. A Bélgica
          largou-a esta época e joga agora como nós: {belgium.now.clubs} clubes, duas voltas. Outras{' '}
          {word(f.moves.returned.length, true)} mudaram e voltaram atrás.
        </p>
        <p>
          As outras {f.moves.unchanged.length} mantiveram sempre o mesmo formato, embora{' '}
          {word(f.resized, true)} delas tenham mexido no número de clubes.
        </p>
        <p>
          Feitas as contas, há hoje mais ligas com fase final do que em {seasons.before}:{' '}
          {f.now['fase-final']}, contra {f.before['fase-final']}. Mas já foram {f.mostFinals}.
          Porque é que cada uma mudou, não investigámos.
        </p>

        {heading(2)}
        <p>
          Os países com mais gente têm ligas maiores? E com quem se parece Portugal? Juntámos os{' '}
          {f.leagues} países em {word(countryGroups.length)} grupos, só pela população e pelo número
          de clubes.
        </p>
      </div>
      <PopulationClubs
        groups={countryGroups}
        highlight="PRT"
        items={populationItems}
        named={['PRT', 'BEL', 'NOR', 'WLS', 'HUN', 'MDA', 'TUR', 'ENG']}
        trend={f.trend}
        trendText={populationText.trend}
        text={populationText}
      />
      <TabNote slug={leaguesPost.slug} tab="dados">
        Queres os números de cada país? Estão na tabela «Grupos de países».
      </TabNote>
      <div className={styles.articleBody}>
        <p>
          Em regra, sim: a liga de um país com o dobro da população de outro tem, em média, mais{' '}
          {formatDecimal(f.trend.perDoubling)} clubes.
        </p>
        <p>
          Portugal está bem acima da linha. Com a nossa população, ela daria cerca de{' '}
          {Math.round(f.trend.portugal)} clubes, e temos {f.clubs}. Só o País de Gales se afasta
          mais para cima; {formatList(f.trend.close.map(theCountry))} ficam quase tão acima como
          nós.
        </p>
        <p>
          Nos países de tamanho médio, como o nosso, a população já não chega para adivinhar. A
          Hungria tem {millions(f.groups.hungary.population)} milhões de habitantes e{' '}
          {f.groups.hungary.now.clubs} clubes; Portugal tem {millions(f.groups.portugalPeople)}{' '}
          milhões e {f.clubs}. O nosso grupo é o dos países médios com ligas grandes, com{' '}
          {formatList(f.groups.neighbours.map(theCountry))}.
        </p>
        <p>
          Os grupos são aproximados: {word(f.groups.edge)} países, como o País de Gales e a Irlanda,
          mudavam de grupo com outra forma de fazer a conta. E uma coisa andar a par da outra não
          prova que seja a população a decidir o tamanho da liga.
        </p>

        {heading(3)}
        <p>
          Não somos os únicos, mas também não somos a regra. Portugal não mudou em nenhuma das{' '}
          {f.seasons} épocas e ganhou companhia: as ligas com {f.clubs} clubes e duas voltas eram{' '}
          {word(f.likePortugal.before)} e são {word(f.likePortugal.now)}. Além da nossa, são as{' '}
          {formatList(f.likePortugal.others.map(ofCountry))} e, agora, também as{' '}
          {formatList(f.likePortugal.joined.map(ofCountry))}.
        </p>
        <p>
          Dos {f.large} países com {f.clubs} ou mais clubes, Portugal é o que tem menos habitantes.
          Também não é cá que o campeão joga mais: em {f.longerThanPortugal} das {f.leagues} ligas,
          faz mais do que os {f.games} jogos do português.
        </p>
      </div>

      <section aria-labelledby="summary-title" className={styles.summaryBox}>
        <h2 id="summary-title">Em resumo</h2>
        <ul>
          <li>
            <strong>Duas voltas são a minoria:</strong> {f.now['duas-voltas']} das {f.leagues} ligas
            decidem assim o campeão; {f.now['fase-final']} têm fase final e {f.now['mais-voltas']}{' '}
            jogam três ou quatro voltas.
          </li>
          <li>
            <strong>Mais de metade mudou:</strong> {f.changed} ligas têm hoje outro número de
            clubes, outro formato ou as duas coisas, e não foram todas no mesmo sentido.
          </li>
          <li>
            <strong>Mais gente, ligas maiores, em regra:</strong> Portugal tem mais clubes do que a
            sua população faria esperar.
          </li>
          <li>
            <strong>Portugal ficou igual:</strong> {f.clubs} clubes e duas voltas, como hoje em mais{' '}
            {word(f.likePortugal.now - 1)} ligas.
          </li>
        </ul>
      </section>

      <SourceList byline={leaguesPost.byline} sources={leaguesSources}>
        <p>Consultadas a {consultedText}. A fonte de cada liga está no separador Dados.</p>
      </SourceList>
    </>
  )
}

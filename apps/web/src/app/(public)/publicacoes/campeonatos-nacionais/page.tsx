import { HeroCounter } from '@/components/article/HeroCounter'
import { SourceList } from '@/components/article/SourceList'
import { formatCountWord, formatList, formatRate } from '@/lib/format'
import { articleMetadata } from '@/lib/social/metadata'

import styles from '../../page.module.css'
import {
  championshipsPost,
  championshipsSources,
  consultedText,
  cupClaimUrl,
  exampleAge,
  portugalCup,
  usualWonShare,
  figures,
  gapTicks,
  ofClub,
  robustCore,
  rulerRules,
  snake,
} from './article-data'
import { bigThreeGap, bigThreeGapPeriods } from './championships-data'
import { BigThreeGapChart } from './ChampionsCharts'
import { ChampionsSnakeChart } from './ChampionsSnakeChart'
import { gapText, rulerText, snakeText } from './chart-text'
import { EraRulerChart } from './EraRulerChart'

export const metadata = articleMetadata(championshipsPost)

const f = figures
const { sporting, benfica, porto } = f.eras
const word = (value: number, feminine = false) => formatCountWord(value, { feminine })
const capitalized = (value: number, feminine = false) =>
  formatCountWord(value, { feminine, capitalize: true })
/** «1959/60 a 1976/77». */
const range = ({ from, to }: { from: string; to: string }) => `${from} a ${to}`
const titlesOf = (club: string) => f.open.titles.find((row) => row.club === club)!.titles
const gapYear = (season: string) => Number(season.slice(0, 4))

const chartPeriods = bigThreeGapPeriods.map((period) => ({
  from: gapYear(period.from),
  to: gapYear(period.to),
  share: period.wonShare,
  owner: period.owner,
}))
/** As regras da régua com alguma era, e a primeira sem nenhuma. */
const withEras = rulerRules.filter((rule) => rule.eras.length > 0)
const strictest = withEras.at(-1)!
const tooStrict = rulerRules.find((rule) => rule.eras.length === 0)!

const sections = [
  { id: 'quem-mandou', title: 'Quem mandou, e quando?' },
  { id: 'outra-regra', title: 'E se a regra fosse outra?' },
  { id: 'os-outros', title: 'Sem dono, os outros clubes estão mais perto?' },
  { id: 'resposta', title: 'Então, quem mandou?' },
] as const
const heading = (index: number) => {
  const section = sections[index]!
  return (
    <h2 className={styles.sectionHeading} id={section.id}>
      {index + 1}. {section.title}
    </h2>
  )
}

export default function CampeonatosNacionaisPage() {
  const { first, middle, last, belenenses } = f.gap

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
          É fácil pensar que Benfica, FC Porto e Sporting sempre repartiram os campeonatos entre si.
          A contagem parece dar razão à ideia.
        </p>
      </div>

      <HeroCounter
        fractionDigits={0}
        label={`dos ${f.seasons} campeonatos nacionais foram para um dos três grandes. Os outros dois foram ${formatList(f.clubsWithOne.map((row) => `${ofClub(row.club)} (${row.season})`))}.`}
        value={f.bigThreeTitles}
      />

      <div className={styles.articleBody}>
        <p>
          Mas repartir pode querer dizer duas coisas: alternar todos os anos ou mandar à vez. Nesta
          cobra, cada troço é uma época, com a cor e a letra do campeão, e o corpo engorda quando um
          clube ganha muito à volta dela. Quem mandou, e quando?
        </p>
      </div>
      <ChampionsSnakeChart text={snakeText} {...snake} />
      <div className={styles.articleBody}>
        <p>
          Houve três donos, um de cada vez. O <strong>Sporting</strong> ganhou {sporting.ownTitles}{' '}
          dos {sporting.seasons} campeonatos de {range(sporting)}. O <strong>Benfica</strong> ganhou{' '}
          {benfica.ownTitles} dos {benfica.seasons} de {range(benfica)}, e os outros{' '}
          {word(benfica.others[0]!.titles)} foram todos do Sporting. O <strong>FC Porto</strong>{' '}
          ganhou {porto.ownTitles} dos {porto.seasons} de {range(porto)}. Juntas, as três eras
          ocupam {f.eraSeasons} das {f.seasons} épocas.
        </p>
        <p>
          O que é uma era? Aqui, pelo menos {f.rule.minTitles} títulos em {f.rule.window} épocas
          seguidas. Depois, a era alarga-se a títulos vizinhos do mesmo clube, se a percentagem de
          campeonatos ganhos, arredondada, não baixar. Este segundo passo nasceu do caso do FC Porto
          e só muda essa era: sem ele, começaria em {porto.core!.from}, com {porto.core!.titles} em{' '}
          {porto.core!.seasons}. A regra é escolha nossa, e as fronteiras das eras dependem dela.
        </p>
        <p>
          Os troços ligados, com «tri», «tetra» ou «penta», são títulos seguidos do mesmo clube: por{' '}
          {f.streaks.count} vezes, um clube ganhou três ou mais.{' '}
          {capitalized(f.streaks.longest.titles)} seguidos, só o {f.streaks.longest.club}, de{' '}
          {range(f.streaks.longest)}.
        </p>
        <p>
          A grossura da cobra é outra conta, e pode enganar: a era do Sporting começa fina, com{' '}
          {f.thickness.eraStart.titles} títulos nas {f.arrivalSpan} épocas à volta, e em{' '}
          {f.thickness.before.season}, ainda sem dono, o {f.thickness.before.club} tinha{' '}
          {f.thickness.before.titles}.
        </p>
        <p>
          As setas marcam a chegada de presidentes e treinadores, quase todos ligados a uma mudança
          no clube: um estádio, um centro de estágio, uma equipa técnica diferente. Só marcámos
          chegadas depois das quais o clube ganhou mais vezes: mostram a ordem das coisas, não a
          causa.
        </p>
        <p>
          Fora das eras, não há dono. Entre a era do Sporting e a do Benfica, de {range(f.tight)},
          quase tudo se decidiu no limite: em {word(f.tight.level, true)} das{' '}
          {word(f.tight.seasons, true)} épocas, o campeão acabou com os mesmos pontos do segundo; na
          outra, teve mais um.
        </p>
        <p>
          E agora? Pela mesma regra, ninguém manda desde {f.open.from}: o Benfica ganhou{' '}
          {titlesOf('Benfica')} campeonatos, o FC Porto {titlesOf('FC Porto')} e o Sporting{' '}
          {titlesOf('Sporting')}. São {f.open.seasons} épocas, o período sem dono mais longo dos{' '}
          {f.seasons} campeonatos, e continua em aberto. De {range(f.unrepeated)}, o campeão mudou{' '}
          {word(f.unrepeated.seasons, true)} épocas seguidas, a série mais longa de sempre. Acabou
          em {f.unrepeated.next.season}, quando o {f.unrepeated.last}, campeão em {f.unrepeated.to},
          voltou a ganhar.
        </p>

        {heading(1)}
        <p>
          {capitalized(f.rule.minTitles)} em {word(f.rule.window)} é uma linha que nós traçámos. Se
          a mudares, as eras continuam lá?
        </p>
      </div>
      <EraRulerChart
        firstYear={gapYear(f.first)}
        ours={f.rule.minTitles}
        rules={rulerRules}
        seasons={f.seasons}
        text={rulerText}
        window={f.rule.window}
      />
      <div className={styles.articleBody}>
        <p>
          O miolo de duas eras resiste. Com {withEras[0]!.minTitles} a {strictest.minTitles}{' '}
          títulos, o Benfica manda sempre de {range(robustCore.benfica)}, e o FC Porto de{' '}
          {robustCore.porto.map(range).join(' e de ')}.
        </p>
        <p>
          O resto depende da regra. Com {strictest.minTitles}, o Sporting fica sem era; com{' '}
          {tooStrict.minTitles}, ficam todos sem era, porque nunca um clube ganhou tanto em{' '}
          {f.rule.window} épocas. E «ninguém manda desde {f.open.from}» deixa de ser verdade com uma
          regra mais larga: com {f.looser.minTitles}, o Benfica teria uma era de{' '}
          {range(f.looser.era)}, que começa ainda dentro da do FC Porto. Já somar o Campeonato de
          Portugal, a prova a eliminar de {portugalCup.from} a {portugalCup.to}, como o{' '}
          <a href={cupClaimUrl} rel="noreferrer" target="_blank">
            Sporting reclama
          </a>
          , não mudaria nenhuma das nossas três eras.
        </p>

        {heading(2)}
        <p>
          Se nenhum dos três grandes manda, talvez os outros clubes se tenham aproximado. Que parte
          dos jogos contra eles ganham os três grandes?
        </p>
      </div>
      <BigThreeGapChart
        periods={chartPeriods}
        rows={bigThreeGap}
        text={gapText}
        tickYears={gapTicks}
      />
      <div className={styles.articleBody}>
        <p>
          Não: a distância aumentou. De {range(middle)}, com ou sem dono, andou sempre à volta dos{' '}
          {formatRate(usualWonShare, 0)}: entre {formatRate(middle.lowest.wonShare)} e{' '}
          {formatRate(middle.highest.wonShare)}, conforme o período. Desde {last.from}, os três
          grandes ganham {formatRate(last.wonShare)} desses jogos, e as derrotas (
          {formatRate(f.gap.lastLostShare)}) também são as mais baixas de todos os períodos. Uma
          época solta pode enganar: já em {middle.bestSeason.season} tinham ganho{' '}
          {formatRate(middle.bestSeason.wonShare)}. Num período inteiro, só os primeiros campeonatos
          ficam perto, com {formatRate(first.wonShare)}.
        </p>
        <p>
          Mas esses tinham só {first.fewestClubs} a {first.mostClubs} clubes, e os três ainda não
          estavam tão à parte: o Belenenses, que aqui conta como um dos outros, acabou nos três
          primeiros em {belenenses.topThree} das {belenenses.seasons} épocas. Hoje, o título troca
          de mãos, mas só entre os mesmos três. Porque é que a distância aumentou, não investigámos.
        </p>

        {heading(3)}
        <p>
          A resposta que te vem à cabeça pode depender da idade. Quem fez {exampleAge} anos em{' '}
          {gapYear(benfica.from) + 1} viu o Benfica ganhar {benfica.ownTitles} campeonatos em{' '}
          {benfica.seasons}. Quem os fez em {gapYear(porto.from) + 1} viu o FC Porto ganhar{' '}
          {porto.ownTitles} em {porto.seasons}. Os dois têm razão, cada um no seu tempo.
        </p>
      </div>

      <section aria-labelledby="summary-title" className={styles.summaryBox}>
        <h2 id="summary-title">Em resumo</h2>
        <ul>
          <li>
            <strong>Três eras, uma de cada vez:</strong> Sporting ({range(sporting)}), Benfica (
            {range(benfica)}) e FC Porto ({range(porto)}).
          </li>
          <li>
            <strong>Agora, ninguém:</strong> desde {f.open.from}, nenhum clube ganhou{' '}
            {f.rule.minTitles} campeonatos em {f.rule.window} épocas seguidas. Com uma regra mais
            larga, a resposta seria outra.
          </li>
          <li>
            <strong>Os outros não se aproximaram:</strong> desde {last.from}, os três grandes
            ganharam {formatRate(last.wonShare)} dos jogos contra os outros clubes. De{' '}
            {range(middle)}, tinham ganho {formatRate(middle.wonShare)}.
          </li>
        </ul>
      </section>

      <SourceList byline={championshipsPost.byline} sources={championshipsSources}>
        <p>Consultadas a {consultedText}.</p>
      </SourceList>
    </>
  )
}

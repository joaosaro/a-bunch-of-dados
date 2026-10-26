import Link from 'next/link'
import Image from 'next/image'

import { ReadingProgress } from '@/components/article/ReadingProgress'
import { ReadingTime } from '@/components/article/ReadingTime'
import { articleMetadata } from '@/lib/social/metadata'

import { ChartMode, WorldCupGoalsChart } from './WorldCupGoalsChart'
import { featuredPost, worldCupGoals } from './article-data'
import { topScorersPost } from '../../content'
import styles from '../../page.module.css'

const totals = worldCupGoals.reduce(
  (accumulator, edition) => ({
    matches: accumulator.matches + edition.matches,
    goals: accumulator.goals + edition.goals
  }),
  { matches: 0, goals: 0 }
)

const average = totals.goals / totals.matches
const maxGoalsEdition = worldCupGoals.reduce((max, edition) => (edition.goals > max.goals ? edition : max), worldCupGoals[0])
const maxAverageEdition = worldCupGoals.reduce(
  (max, edition) => (edition.goalsPerMatch > max.goalsPerMatch ? edition : max),
  worldCupGoals[0]
)

function getChartMode(mode?: string): ChartMode {
  if (mode === 'total') {
    return 'total'
  }

  if (mode === 'por-jogo') {
    return 'perMatch'
  }

  return 'compare'
}

export const metadata = articleMetadata(featuredPost)

export default async function PublicacaoPage({
  searchParams
}: {
  searchParams: Promise<{ modo?: string }>
}) {
  const chartMode = getChartMode((await searchParams).modo)

  return (
    <main className={styles.page}>
      <article className={styles.simplePage}>
        <ReadingProgress />
        <Link href="/">Voltar ao início</Link>
        <p className={styles.meta}>
          <span>{featuredPost.category}</span>
          <span>{featuredPost.date}</span>
          <ReadingTime />
        </p>
        <h1>{featuredPost.title}</h1>
        <p>{featuredPost.summary}</p>
        <dl className={styles.facts}>
          <div>
            <dt>Período</dt>
            <dd>{featuredPost.dataPeriod}</dd>
          </div>
        </dl>

        <figure className={styles.articlePhoto}>
          <Image
            alt="Bancadas cheias e relvado iluminado durante a final do Mundial 2022"
            height={1365}
            priority
            src={featuredPost.image.src}
            width={2048}
          />
          <figcaption>
            Foto:{' '}
            <a href="https://unsplash.com/@igorvw" rel="noreferrer" target="_blank">
              Igor Batista
            </a>{' '}
            / Unsplash
          </figcaption>
        </figure>

        <WorldCupGoalsChart initialMode={chartMode} />

        <div className={styles.articleBody}>
          <p>
            O total de golos por edição cresce sobretudo quando o Mundial passa a ter mais jogos.
            O salto de 2026 é o exemplo mais claro: com 104 partidas, a edição chega aos 308 golos.
          </p>
          <p>
            A linha dos golos por jogo mostra uma leitura diferente. O pico continua a estar em
            1954, com 5,38 golos por partida. Desde 1990, a média estabiliza num intervalo mais
            baixo, entre 2,21 e 2,96 golos por jogo.
          </p>
        </div>

        <aside className={styles.relatedBox}>
          <p className={styles.kicker}>Ler também</p>
          <h2>{topScorersPost.title}</h2>
          <p>{topScorersPost.summary}</p>
          <Link href={topScorersPost.slug}>Abrir artigo sobre melhores marcadores</Link>
        </aside>

        <div className={styles.tableWrap}>
          <table className={styles.dataTable}>
            <caption>Golos em cada edição do Mundial</caption>
            <thead>
              <tr>
                <th>Edição</th>
                <th>Jogos</th>
                <th>Golos</th>
                <th>Golos / jogo</th>
              </tr>
            </thead>
            <tbody>
              {worldCupGoals.map((edition) => {
                const hasMostGoals = edition.edition === maxGoalsEdition.edition
                const hasBestAverage = edition.edition === maxAverageEdition.edition

                return (
                  <tr key={edition.edition}>
                    <td className={hasMostGoals || hasBestAverage ? styles.highlightYearCell : undefined}>
                      {edition.edition}
                    </td>
                    <td>{edition.matches}</td>
                    <td className={hasMostGoals ? styles.highlightMetricCell : undefined}>
                      <span className={styles.tableMetricValue}>
                        {edition.goals}
                        {hasMostGoals && <span className={styles.tableBadge}>Máx. golos</span>}
                      </span>
                    </td>
                    <td className={hasBestAverage ? styles.highlightMetricCell : undefined}>
                      <span className={styles.tableMetricValue}>
                        {edition.goalsPerMatch.toFixed(2).replace('.', ',')}
                        {hasBestAverage && <span className={styles.tableBadge}>Máx. média</span>}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot>
              <tr>
                <th>Total</th>
                <th>{totals.matches.toLocaleString('pt-PT')}</th>
                <th>{totals.goals.toLocaleString('pt-PT')}</th>
                <th>{average.toFixed(2).replace('.', ',')}</th>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className={styles.articleBody}>
          <h2>Como contámos</h2>
          <p>
            Contam os golos marcados no tempo regulamentar e no prolongamento, incluindo
            autogolos. Os desempates por grandes penalidades não contam. Os golos por jogo
            são o total de golos a dividir pelo número de jogos de cada edição.
          </p>
        </div>

        <p className={styles.sourceNote}>
          Fonte:{' '}
          <a href={featuredPost.sourceUrl} rel="noreferrer" target="_blank">
            {featuredPost.source}
          </a>
        </p>
      </article>
    </main>
  )
}

import Image from "next/image";
import Link from "next/link";

import { articleMetadata } from "@/lib/social/metadata";

import { TopScorersChart, TopScorersMode } from "./TopScorersChart";
import { featuredPost } from "../../content";
import { topScorersPost, worldCupTopScorers } from "./article-data";
import styles from "../../page.module.css";

const editions = [...new Set(worldCupTopScorers.map((item) => item.edition))];
const topScorersByEdition = editions.map((edition) => {
  const scorer = worldCupTopScorers.find((item) => item.edition === edition);

  if (!scorer) {
    throw new Error(`Missing top scorer for ${edition}`);
  }

  return scorer;
});
const maxGoals = Math.max(...topScorersByEdition.map((item) => item.goals));
const maxRate = Math.max(
  ...topScorersByEdition.map((item) => item.goalsPerMatch),
);

const drawnFlagClassByNation: Record<string, string> = {
  Jugoslávia: styles.yugoslaviaFlag,
  Rússia: styles.russiaFlag,
};

function getChartMode(mode?: string): TopScorersMode {
  if (mode === "jogos") {
    return "matches";
  }

  if (mode === "por-jogo") {
    return "perMatch";
  }

  return "goals";
}

function ScorerName({
  scorer,
}: {
  scorer: (typeof worldCupTopScorers)[number];
}) {
  const drawnFlagClass = drawnFlagClassByNation[scorer.nation];

  return (
    <span className={styles.scorerName}>
      {scorer.player}
      <span
        aria-label={scorer.nation}
        className={`${styles.flagBadge}${drawnFlagClass ? ` ${drawnFlagClass}` : ""}`}
        role="img"
        title={scorer.nation}
      >
        {drawnFlagClass ? <span aria-hidden="true" /> : scorer.flag}
      </span>
    </span>
  );
}

export const metadata = articleMetadata(topScorersPost);

export default async function MelhoresMarcadoresPage({
  searchParams,
}: {
  searchParams: Promise<{ modo?: string }>;
}) {
  const chartMode = getChartMode((await searchParams).modo);

  return (
    <main className={styles.page}>
      <article className={styles.simplePage}>
        <Link href="/">Voltar ao início</Link>
        <p className={styles.meta}>
          <span>{topScorersPost.category}</span>
          <span>{topScorersPost.date}</span>
        </p>
        <h1>{topScorersPost.title}</h1>
        <p>{topScorersPost.summary}</p>
        <dl className={styles.facts}>
          <div>
            <dt>Período</dt>
            <dd>{topScorersPost.dataPeriod}</dd>
          </div>
        </dl>

        <figure className={styles.articlePhoto}>
          <Image
            alt="Mural com Pelé de costas a abraçar a Mona Lisa"
            height={1365}
            priority
            src={topScorersPost.image.src}
            width={2048}
          />
          <figcaption>
            Foto:{" "}
            <a href="https://unsplash.com/@jontyson" rel="noreferrer" target="_blank">
              Jon Tyson
            </a>{" "}
            / Unsplash
          </figcaption>
        </figure>

        <TopScorersChart initialMode={chartMode} />

        <div className={styles.articleBody}>
          <p>
            Just Fontaine continua isolado: 13 golos em 1958, o maior total
            individual numa edição. Sándor Kocsis fica logo atrás em volume, mas
            lidera na cadência entre estes melhores marcadores, com 2,20 golos
            por jogo em 1954.
          </p>
          <p>
            O cruzamento com o artigo sobre golos por edição ajuda a separar
            duas leituras: há Mundiais muito goleadores por terem mais jogos,
            mas o topo individual depende de campanhas curtas, picos de forma e
            empates entre vários jogadores.
          </p>
        </div>

        <aside className={styles.relatedBox}>
          <p className={styles.kicker}>Ler também</p>
          <h2>{featuredPost.title}</h2>
          <p>{featuredPost.summary}</p>
          <Link href={featuredPost.slug}>
            Abrir artigo sobre golos por edição
          </Link>
        </aside>

        <div className={styles.tableWrap}>
          <table className={styles.dataTable}>
            <caption>Melhores marcadores por edição do Mundial</caption>
            <thead>
              <tr>
                <th>Edição</th>
                <th>Melhor marcador</th>
                <th>Jogos</th>
                <th>Golos</th>
                <th>Golos / jogo</th>
              </tr>
            </thead>
            <tbody>
              {topScorersByEdition.map((scorer) => {
                const hasBestSingleEditionScorer = scorer.goals === maxGoals;

                return (
                  <tr
                    className={
                      hasBestSingleEditionScorer
                        ? styles.bestScorerRow
                        : undefined
                    }
                    key={scorer.edition}
                  >
                    <td>{scorer.edition}</td>
                    <td>
                      <ScorerName scorer={scorer} />
                    </td>
                    <td>
                      {scorer.matches}
                    </td>
                    <td>
                      {scorer.goals === maxGoals ? (
                        <strong>{scorer.goals}</strong>
                      ) : (
                        scorer.goals
                      )}
                    </td>
                    <td>
                      {scorer.goalsPerMatch === maxRate ? (
                        <strong>
                          {scorer.goalsPerMatch.toFixed(2).replace(".", ",")}
                        </strong>
                      ) : (
                        scorer.goalsPerMatch.toFixed(2).replace(".", ",")
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className={styles.sourceNote}>
          Fonte:{" "}
          <a href={topScorersPost.sourceUrl} rel="noreferrer" target="_blank">
            {topScorersPost.source}
          </a>
        </p>
      </article>
    </main>
  );
}

import Link from 'next/link'
import Image from 'next/image'

import { ReadingProgress } from '@/components/article/ReadingProgress'
import { ReadingTime } from '@/components/article/ReadingTime'
import { articleMetadata } from '@/lib/social/metadata'

import { wageDownloads, wagesPost, wageSources } from './article-data'
import { WageTrendsChart } from './WageTrendsChart'
import { WageRatiosChart } from './WageRatiosChart'
import { WageTablesTabs } from './WageTablesTabs'
import styles from '../../page.module.css'

export const metadata = articleMetadata(wagesPost)

export default function SalarioMinimoMedianaMediaPage() {
  return (
    <main className={styles.page}>
      <article className={`${styles.simplePage} ${styles.wageArticle}`}>
        <ReadingProgress />
        <Link href="/">Voltar ao início</Link>
        <p className={styles.meta}>
          <span>{wagesPost.category}</span>
          <span>{wagesPost.date}</span>
          <ReadingTime />
        </p>
        <h1>{wagesPost.title}</h1>
        <p>{wagesPost.summary}</p>
        <dl className={styles.facts}>
          <div>
            <dt>Período</dt>
            <dd>{wagesPost.dataPeriod}</dd>
          </div>
        </dl>

        <nav className={styles.tableOfContents} aria-label="Índice do artigo">
          <p className={styles.kicker}>Neste artigo</p>
          <ol>
            <li><a href="#global-nominal">Visão global nominal</a></li>
            <li><a href="#median">A mediana e o poder de compra</a></li>
            <li><a href="#relative">Relações relativas</a></li>
          </ol>
        </nav>

        <figure className={styles.articlePhoto}>
          <Image
            alt={wagesPost.image.alt}
            height={981}
            priority
            src={wagesPost.image.src}
            width={1470}
          />
          <figcaption>
            Foto:{' '}
            <a href={wagesPost.image.creditUrl} rel="noreferrer" target="_blank">
              {wagesPost.image.credit}
            </a>{' '}
            / Unsplash
          </figcaption>
        </figure>

        <h2 className={styles.sectionHeading} id="global-nominal">1. Visão global nominal</h2>
        <WageTrendsChart basis="nominal" />

        <div className={styles.articleBody}>
          <p>
            Em 2024, o ganho médio mensal era de 1 582,70 euros. Mas metade dos
            trabalhadores recebia menos de 1 191 euros, o ganho mediano. A diferença
            entre os dois valores era de 391,70 euros: a média estava 32,9% acima da
            mediana.
          </p>
          <p>
            A diferença não é uma contradição. Média e mediana resumem a mesma
            distribuição de formas diferentes. Para perceber quanto ganha um
            trabalhador no centro da distribuição, a mediana é normalmente mais
            informativa. Para medir o volume global dos ganhos, a média continua a ser
            útil.
          </p>

          <h3>Duas medidas, duas perguntas</h3>
          <div className={styles.metricGrid}>
            <section className={styles.metricCard}>
              <p className={styles.metricValue}>1 191 €</p>
              <h3>Ganho mediano</h3>
              <p>
                Se ordenássemos os trabalhadores do que ganha menos para o que ganha
                mais, seria o valor da pessoa a meio da fila. Metade ganha menos e
                metade ganha mais.
              </p>
            </section>
            <section className={styles.metricCard}>
              <p className={styles.metricValue}>1 582,70 €</p>
              <h3>Ganho médio</h3>
              <p>
                Soma o ganho de todos os trabalhadores e divide-o pelo número de
                pessoas. Utiliza toda a distribuição, mas é sensível aos valores muito
                altos.
              </p>
            </section>
          </div>

          <div className={styles.exampleBox}>
            <p className={styles.kicker}>Um exemplo simples</p>
            <p>
              Num grupo com ganhos de 800, 900, 1 000, 1 100 e 6 200 euros, a mediana
              seria 1 000 euros, enquanto a média seria 2 000 euros. Nenhuma está
              errada: respondem a perguntas diferentes.
            </p>
          </div>

          <aside className={styles.scopeAside} aria-labelledby="scope-title">
            <h2 id="scope-title">Quem entra nestes valores?</h2>
            <p>
              Estes números não representam toda a população portuguesa, nem sequer
              todas as pessoas que trabalham. A média e a mediana referem-se apenas a
              <strong> trabalhadores por conta de outrem, a tempo completo, que receberam
              uma remuneração completa em outubro</strong>.
            </p>
            <p>Ficam excluídos:</p>
            <ul>
              <li>desempregados e pessoas inativas;</li>
              <li>
                trabalhadores independentes, incluindo quem trabalha exclusivamente a
                recibos verdes ou como freelancer;
              </li>
              <li>trabalhadores por conta de outrem a tempo parcial;</li>
              <li>quem não recebeu a remuneração completa no período de referência;</li>
              <li>
                grande parte dos funcionários públicos com uma relação jurídica de
                nomeação.
              </li>
            </ul>
            <p>
              Se uma pessoa acumular atividade independente com um emprego por conta de
              outrem abrangido pelos <em>Quadros de Pessoal</em>, o ganho desse emprego
              pode entrar na estatística, mas o rendimento obtido como freelancer não
              entra. Estes dados devem ser descritos como <strong>ganhos de trabalhadores
              por conta de outrem</strong>, não como rendimento de todos os residentes ou
              de todos os trabalhadores em Portugal.
            </p>
          </aside>

          <h2 className={styles.sectionHeading} id="median">2. A mediana e o poder de compra</h2>
          <h3>A mediana cresceu mais do que a média</h3>
          <p>
            Entre 2002 e 2024, o ganho mediano passou de 589 para 1 191 euros, uma
            subida nominal de 102,2%. O ganho médio aumentou de 817,40 para 1 582,70
            euros, ou 93,6%. Depois de descontada a inflação, os crescimentos foram de
            33,3% e 27,7%, respetivamente.
          </p>

          <div className={styles.statGrid} aria-label="Crescimento dos ganhos entre 2002 e 2024">
            <div>
              <span>Mediana</span>
              <strong>+102,2%</strong>
              <small>+33,3% descontando a inflação</small>
            </div>
            <div>
              <span>Média</span>
              <strong>+93,6%</strong>
              <small>+27,7% descontando a inflação</small>
            </div>
          </div>

          <p>
            Em termos relativos, a distância também diminuiu. A média estava 38,8%
            acima da mediana em 2002 e 32,9% acima em 2024. Isto não significa que
            cada trabalhador tenha tido aquele aumento: entradas e saídas do mercado
            de trabalho e mudanças na composição do emprego também alteram as duas
            medidas.
          </p>

          <h3>Valores nominais e poder de compra</h3>
          <p>
            Um salário pode ser lido em euros do ano em que foi pago ou em euros com o
            mesmo poder de compra. Os valores publicados são nominais, isto é, mostram
            os euros daquele ano. Para comparar anos diferentes, atualizámos cada
            montante com o Índice de Preços no Consumidor de outubro, no continente, e
            convertêmo-lo em euros de outubro de 2024.
          </p>
          <p>
            A queda dos valores reais em 2022 não significa que os salários nominais
            tenham diminuído. Significa que, nesse ano, os preços cresceram mais
            depressa do que os ganhos.
          </p>
          <WageTrendsChart basis="real" />

          <h3>Qual das duas medidas devemos usar?</h3>
          <p>
            A mediana descreve melhor o centro da distribuição e aproxima-nos da
            experiência de um trabalhador «típico». Não é muito afetada por um pequeno
            grupo de rendimentos extremamente altos.
          </p>
          <p>
            A média responde melhor a perguntas sobre o valor total pago por
            trabalhador e utiliza toda a informação da distribuição. Mas pode subir
            quando os ganhos no topo aumentam, mesmo que a situação da maioria pouco
            mude. Por isso, quando a pergunta é «quanto ganha normalmente um
            trabalhador?», a mediana deve aparecer em primeiro plano; a média ajuda a
            completar a leitura.
          </p>

          <h2 className={styles.sectionHeading} id="relative">3. Relações relativas</h2>
          <h3>O salário mínimo como referência</h3>
          <p>
            O gráfico mantém o salário mínimo nacional para dar escala ao centro da
            distribuição. Entre 2002 e 2024, o SMN passou de 348 para 820 euros e
            aumentou mais depressa do que a média e a mediana. Equivalia a 59,1% da
            mediana em 2002 e a 68,8% em 2024.
          </p>
          <p>
            Ainda assim, não é uma terceira medida equivalente. O SMN é um piso legal
            de remuneração base; a média e a mediana são estatísticas dos ganhos
            efetivamente observados e incluem suplementos regulares e trabalho
            suplementar.
          </p>

          <h3>Três relações para comparar os patamares</h3>
          <p>
            As três relações ajudam a separar níveis diferentes. A primeira pergunta
            quão perto está o piso legal do centro da distribuição. A segunda mostra
            quanto representa o centro face ao conjunto dos ganhos, que inclui os
            valores mais altos e por isso tem uma média maior. A terceira coloca o
            próprio piso legal em relação à média.
          </p>
          <WageRatiosChart />
          <div className={styles.statGrid} aria-label="Relações em 2002 e 2024">
            <div>
              <span>SMN / mediana</span>
              <strong>59,1% → 68,8%</strong>
              <small>O piso legal aproximou-se do centro da distribuição.</small>
            </div>
            <div>
              <span>Mediana / média</span>
              <strong>72,1% → 75,3%</strong>
              <small>O centro representou uma parcela maior da média.</small>
            </div>
            <div>
              <span>SMN / média</span>
              <strong>42,6% → 51,8%</strong>
              <small>O piso legal aproximou-se do ganho médio.</small>
            </div>
          </div>

          <h2>Metodologia</h2>
          <p>
            Os ganhos médio e mediano provêm dos <em>Quadros de Pessoal</em>, produzidos
            pela DGCP/MTSSS. Usam o mesmo universo, o mesmo mês de referência e o mesmo
            conceito de ganho mensal bruto: remuneração base, prestações regulares,
            trabalho suplementar e remuneração por horas não trabalhadas.
          </p>
          <p>
            Excluem subsídios de férias e de Natal, pagamentos retroativos,
            indemnizações por despedimento e outros pagamentos irregulares. A média e
            a mediana diferem apenas na forma como resumem esta mesma distribuição.
          </p>
          <p>
            O IPC de outubro foi escolhido para alinhar o ajustamento à inflação com
            o mês observado. A comparação entre média e mediana começa em 2002 porque
            não há valores da mediana para 2000 e 2001. Para a linha de referência do
            SMN, usámos em 2014 os 505 euros em vigor em outubro.
          </p>
          <p>
            A comparação termina em 2024 porque a média provisória de 2025 publicada
            pelo INE usa registos da Segurança Social e da Caixa Geral de Aposentações,
            com cobertura diferente, e ainda não existe uma mediana de 2025
            metodologicamente comparável.
          </p>
          <p>
            Para uma leitura anual, multiplicámos cada valor mensal por 14. Esta é
            uma anualização aritmética (12 meses mais os subsídios de férias e de
            Natal), não uma série anual observada. Os valores de origem referem-se a
            outubro e excluem esses dois subsídios.
          </p>
        </div>

        <WageTablesTabs />

        <section className={styles.sources} aria-labelledby="sources-title">
          <h2 id="sources-title">Fontes</h2>
          <ul>
            {wageSources.map((source) => (
              <li key={source.url}>
                <a href={source.url} rel="noreferrer" target="_blank">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
          <h3>Descarregar os dados (CSV)</h3>
          <ul>
            {wageDownloads.map((download) => (
              <li key={download.href}>
                <a download href={download.href}>
                  {download.label}
                </a>
              </li>
            ))}
          </ul>
          <p>Dados consultados e cálculos verificados em 21 de setembro de 2026.</p>
        </section>
      </article>
    </main>
  )
}

import Image from 'next/image'
import Link from 'next/link'

import {
  formatInflation,
  groupAdjustedGrowth,
  incomeQuintiles,
  withGroupsAverage,
} from '@/lib/charts/create-group-inflation-chart'

import { ReadingProgress } from '@/components/article/ReadingProgress'
import { ReadingTime } from '@/components/article/ReadingTime'
import { articleMetadata } from '@/lib/social/metadata'

import { percentilesPost, percentileSources } from './article-data'
import { GroupInflationChart } from './GroupInflationChart'
import { groupInflation, spendingShares2015 } from './group-inflation-data'
import { householdPercentiles, wagePercentiles } from './percentile-data'
import { PercentileExplorer } from './PercentileExplorer'
import { PercentileRatioChart } from './PercentileRatioChart'
import styles from '../../page.module.css'

const householdGrowth = groupAdjustedGrowth(
  householdPercentiles,
  withGroupsAverage(groupInflation),
  [
    { percentile: 10, group: 'q1' },
    { percentile: 50, group: 'q3' },
    { percentile: 90, group: 'q5' },
  ],
  2004,
  2025,
)

const householdBreaks = [{ afterYear: 2001, label: 'Quebra de série' }]
const householdAnnotations = [{ year: 2025, label: 'Novo método' }]
// Survey years, as in the "Três fases" list below the chart; narrow charts show its numbers.
const householdPhases = [
  { from: 2004, to: 2010, label: 'A base aproxima-se', shortLabel: '1' },
  { from: 2010, to: 2014, label: 'Crise', shortLabel: '2' },
  { from: 2014, to: 2025, label: 'Nova descida', shortLabel: '3' },
]

export const metadata = articleMetadata(percentilesPost)

export default function PercentisSalariosRendimentoPage() {
  return (
    <main className={styles.page}>
      <article className={`${styles.simplePage} ${styles.wageArticle}`}>
        <ReadingProgress />
        <Link href="/">Voltar ao início</Link>
        <p className={styles.meta}>
          <span>{percentilesPost.category}</span>
          <span>{percentilesPost.date}</span>
          <ReadingTime />
        </p>
        <h1>{percentilesPost.title}</h1>
        <p>{percentilesPost.summary}</p>
        <dl className={styles.facts}>
          <div>
            <dt>Período</dt>
            <dd>{percentilesPost.dataPeriod}</dd>
          </div>
        </dl>

        <nav className={styles.tableOfContents} aria-label="Índice do artigo">
          <p className={styles.kicker}>Neste artigo</p>
          <ol>
            <li><a href="#definicoes">Definições</a></li>
            <li><a href="#salarios">Salários</a></li>
            <li><a href="#familias">Rendimento das famílias</a></li>
            <li><a href="#inflacao-por-grupo">A inflação não é igual para todos</a></li>
            <li><a href="#fonte-estimativa">De onde vem esta estimativa e quais os seus limites</a></li>
            <li><a href="#diferencas">Porque são diferentes</a></li>
          </ol>
        </nav>

        <figure className={styles.articlePhoto}>
          <Image
            alt={percentilesPost.image.alt}
            height={900}
            priority
            src={percentilesPost.image.src}
            width={1600}
          />
          <figcaption>Ilustração: dez pessoas, uma por cada 10% da população, ordenadas do menor para o maior rendimento.</figcaption>
        </figure>

        <div className={styles.articleBody}>
          <p>
            Em 2024, um trabalhador por conta de outrem a tempo completo no percentil 10
            ganhava 911 euros brutos por mês. No percentil 90, ganhava 2 644 euros. O
            rácio entre os dois, P90/P10, era de 2,90. Dez anos antes, em 2014, era de
            3,48.
          </p>
          <p>
            A distribuição dos salários comprimiu-se: a base, puxada pelo salário mínimo,
            subiu mais depressa do que o topo. No rendimento das famílias, depois de impostos e de transferências
            sociais, a tendência é a mesma, mas com mais oscilações. A distância entre a
            base e o topo aumentou na crise de 2011–2014 e diminuiu depois.
          </p>

          <PercentileRatioChart />

          <h2 className={styles.sectionHeading} id="definicoes">1. Definições</h2>

          <h3>O que é um percentil?</h3>
          <p>
            Se ordenássemos todas as pessoas da que tem menos para a que tem mais, o
            <strong> percentil 10 (P10)</strong> seria o valor abaixo do qual fica 10% da
            fila. O <strong>P50</strong> é a mediana: metade fica abaixo e metade acima. O
            <strong> P90</strong> é o valor a partir do qual começam os 10% com valores
            mais altos.
          </p>

          <div className={styles.exampleBox}>
            <p className={styles.kicker}>Um exemplo simples</p>
            <p>
              Numa fila de 100 trabalhadores ordenados pelo salário, o P10 é o salário do
              10.º, o P50 o do 50.º e o P90 o do 90.º. O que ganham os dez primeiros ou os
              dez últimos não altera o P10 nem o P90, desde que não mudem de lugar na
              fila.
            </p>
          </div>

          <div className={styles.metricGrid}>
            <section className={styles.metricCard}>
              <p className={styles.metricValue}>P10 a P90</p>
              <h3>Nove pontos de corte</h3>
              <p>
                Dividem a fila em dez grupos iguais. Algumas fontes chamam-lhes decis (D1 a
                D9); aqui usamos sempre P10 a P90.
              </p>
            </section>
            <section className={styles.metricCard}>
              <p className={styles.metricValue}>P90/P10</p>
              <h3>Dispersão total</h3>
              <p>
                Quantas vezes o valor do P90 é maior do que o do P10. Mede a distância entre
                a base e o topo, sem os 10% de cada extremo.
              </p>
            </section>
            <section className={styles.metricCard}>
              <p className={styles.metricValue}>P50/P10</p>
              <h3>Metade de baixo</h3>
              <p>A distância entre o meio da distribuição e a base.</p>
            </section>
            <section className={styles.metricCard}>
              <p className={styles.metricValue}>P90/P50</p>
              <h3>Metade de cima</h3>
              <p>A distância entre o topo e o meio da distribuição.</p>
            </section>
          </div>

          <h3>Nominal, real e índice</h3>
          <ul>
            <li>
              <strong>Nominal:</strong> os euros de cada ano, tal como foram publicados.
            </li>
            <li>
              <strong>Real:</strong> os mesmos valores convertidos em euros de 2024, para
              que a subida dos preços não pareça uma subida de rendimento.
            </li>
            <li>
              <strong>Crescimento real (índice):</strong> o valor real de cada percentil
              dividido pelo do primeiro ano comparável e multiplicado por 100. Um índice de
              135 quer dizer que o valor real é 35% maior do que no ano de partida. É a melhor forma de comparar
              percentis com níveis muito diferentes.
            </li>
          </ul>
          <p>
            Os rácios entre percentis não dependem da inflação quando se usa o mesmo índice de
            preços para todos: o ajustamento aplica-se por igual ao numerador e ao
            denominador.
          </p>

          <h2 className={styles.sectionHeading} id="salarios">2. Salários</h2>

          <aside className={styles.scopeAside} aria-labelledby="wage-scope-title">
            <h2 id="wage-scope-title">Quem entra nos salários?</h2>
            <p>
              Os percentis dos <em>Quadros de Pessoal</em> referem-se a
              <strong> trabalhadores por conta de outrem, a tempo completo, que receberam a
              remuneração completa em outubro</strong>, no continente.
            </p>
            <p>Ficam excluídos:</p>
            <ul>
              <li>desempregados e pessoas inativas, incluindo reformados;</li>
              <li>trabalhadores independentes e quem trabalha a recibos verdes;</li>
              <li>trabalho a tempo parcial;</li>
              <li>quem não recebeu a remuneração completa no mês;</li>
              <li>
                trabalhadores da Administração Pública com contrato de trabalho em funções
                públicas ou nomeação;
              </li>
              <li>as regiões autónomas dos Açores e da Madeira.</li>
            </ul>
            <p>
              O <strong>ganho mensal</strong> é bruto, antes de impostos e de contribuições,
              e inclui a remuneração base, os prémios e subsídios regulares e o trabalho
              suplementar. Exclui os subsídios de férias e de Natal.
            </p>
          </aside>

          <PercentileExplorer
            ariaSubject="Ganho mensal dos trabalhadores por conta de outrem, 2014–2024"
            caption="Ganho mensal bruto de outubro, trabalhadores por conta de outrem a tempo completo, continente. Real: preços de outubro de 2024, IPC de outubro (INE). Fonte: Quadros de Pessoal, DGCP/MTSSS."
            data={wagePercentiles}
            descriptions={{
              nominal: 'Euros por mês, tal como publicados.',
              real: 'Euros por mês a preços de outubro de 2024.',
              index: 'Valor real de cada percentil, com 2014 = 100. Escolha os percentis a mostrar.',
            }}
            indexBaseYear={2014}
            tableCaption={{
              nominal: 'Ganho mensal por percentil, euros (nominal)',
              real: 'Ganho mensal por percentil, euros de outubro de 2024',
              index: 'Ganho mensal real por percentil, índice 2014 = 100',
            }}
            titles={{
              nominal: 'Todos os percentis subiram, mas não ao mesmo ritmo',
              real: 'Descontada a inflação, o P90 cresceu menos',
              index: 'Quanto mais abaixo, maior o crescimento real',
            }}
            yLabel={{
              nominal: 'Euros por mês',
              real: 'Euros por mês, a preços de outubro de 2024',
              index: 'Índice, 2014 = 100',
            }}
          />

          <h3>A base subiu mais do que o topo</h3>
          <p>
            Entre 2014 e 2024, o crescimento real foi tanto maior quanto mais baixo o
            percentil: +34,6% no P10, +24,3% na mediana e +12,3% no P90. A preços de
            outubro de 2024, o P10 passou de 677 para 911 euros e o P90 de 2 354 para
            2 644 euros.
          </p>
          <p>
            O P10 de 2024 não é a mesma pessoa que o P10 de 2014. Nesses dez anos, o número
            de trabalhadores abrangidos passou de 1,93 para 2,51 milhões (+30%). Os percentis
            mudam com os aumentos de quem já trabalhava, mas também com quem entra e sai.
          </p>
          <div className={styles.statGrid} aria-label="Rácios dos salários em 2014 e 2024">
            <div>
              <span>P90/P10</span>
              <strong>3,48 → 2,90</strong>
              <small>A distância entre a base e o topo encolheu.</small>
            </div>
            <div>
              <span>P50/P10</span>
              <strong>1,42 → 1,31</strong>
              <small>O meio aproximou-se da base. Estável desde 2022.</small>
            </div>
            <div>
              <span>P90/P50</span>
              <strong>2,46 → 2,22</strong>
              <small>O topo aproximou-se do meio.</small>
            </div>
          </div>

          <h3>Na remuneração base, o P10 e o P20 são o salário mínimo</h3>
          <p>
            Na <strong>remuneração base</strong>, sem prémios nem horas extraordinárias, o
            P10 e o P20 são iguais ao salário mínimo em todos os anos desde 2016. Em 2024,
            ambos eram 820 euros, o valor do SMN. Um em cada cinco
            trabalhadores a tempo completo (20,4%) tinha uma remuneração base igual ao
            mínimo legal. O ganho separa-se um pouco mais porque inclui os suplementos: o P10 do
            ganho, 911 euros, estava 11% acima do SMN.
          </p>
          <p>
            É sobretudo o salário mínimo que comprime a base. Entre outubro de 2014 e outubro
            de 2024, o SMN subiu 62% em termos nominais, de 505 para 820 euros; o P90 do ganho
            subiu 37%. Com microdados da Segurança Social, o Banco de Portugal estima que o
            salário mínimo já valia 91% do salário base mediano em 2025, contra 87% em 2019,
            e alerta para os riscos de uma compressão salarial continuada.
          </p>

          <h3>E antes de 2014?</h3>
          <p>
            As séries anteriores a 2014 não publicam o P10 a P90. Só publicam a mediana e
            o <strong>ganho médio de cada grupo de 10% dos trabalhadores</strong>: a média
            dos 10% que ganham menos, dos 10% seguintes, e assim por diante. Por isso o
            gráfico começa em 2014. A média dos 10% que ganham mais chegou a ser 7,14 vezes
            a dos 10% que ganham menos, em 2005, e desceu para 4,99 vezes em 2024. Entre
            2002 e 2024, a média real dos 10% que ganham menos cresceu 58,1% e a dos 10%
            que ganham mais 15,5%.
          </p>

          <h2 className={styles.sectionHeading} id="familias">3. Rendimento das famílias</h2>

          <aside className={styles.scopeAside} aria-labelledby="household-scope-title">
            <h2 id="household-scope-title">Quem entra no rendimento das famílias?</h2>
            <p>
              <strong>Toda a população residente em alojamentos privados</strong>, de todas
              as idades: trabalhadores por conta de outrem e por conta própria,
              <strong> desempregados</strong>, reformados, estudantes, pessoas que cuidam da
              casa e crianças. Só ficam de fora as pessoas em alojamentos coletivos, como
              lares, prisões ou instituições, e as pessoas sem-abrigo.
            </p>
            <p>
              A fonte é o Inquérito às Condições de Vida e Rendimento (ICOR), a versão
              portuguesa do EU-SILC, realizado pelo INE e publicado pelo Eurostat.
            </p>
          </aside>

          <h3>Rendimento disponível por adulto equivalente</h3>
          <p>
            O inquérito soma <strong>todos os rendimentos do agregado</strong>, depois de
            impostos e de contribuições:
          </p>
          <ul>
            <li>salários e rendimentos de trabalho por conta própria;</li>
            <li>pensões de velhice e de sobrevivência;</li>
            <li>
              subsídio de desemprego, abono de família, rendimento social de inserção e
              outras prestações sociais;
            </li>
            <li>rendas, juros e transferências recebidas de outros agregados.</li>
          </ul>
          <p>
            Esse total é dividido pelo número de <strong>adultos equivalentes</strong>{' '}
            (escala da OCDE modificada): 1 para o primeiro adulto, 0,5 para cada outra
            pessoa com 14 ou mais anos e 0,3 para cada criança. Todas as pessoas do agregado
            recebem o mesmo valor.
          </p>

          <div className={styles.exampleBox}>
            <p className={styles.kicker}>Um exemplo</p>
            <p>
              Um casal com dois filhos pequenos e 30 000 euros de rendimento disponível
              tem 2,1 adultos equivalentes (1 + 0,5 + 0,3 + 0,3). Cada um dos quatro conta
              com 14 286 euros. Uma pessoa desempregada que vive sozinha com 7 000 euros de
              subsídio conta com 7 000 euros. Uma pessoa desempregada que vive com um
              parceiro empregado beneficia de parte do salário do parceiro.
            </p>
          </div>

          <h3>Duas notas de leitura</h3>
          <ul>
            <li>
              <strong>O ano do inquérito não é o ano do rendimento.</strong> O inquérito de
              2025 mede o rendimento de 2024. O gráfico usa o ano do inquérito, como o
              Eurostat.
            </li>
            <li>
              <strong>Os valores são anuais</strong> e já incluem os subsídios de férias e
              de Natal. Para uma comparação mensal grosseira, divida por 12.
            </li>
          </ul>

          <PercentileExplorer
            ariaSubject="Rendimento disponível por adulto equivalente, inquéritos 2000–2025"
            annotations={householdAnnotations}
            breaks={householdBreaks}
            caption="Rendimento monetário disponível por adulto equivalente, euros por ano, ano do inquérito. Até 2001: ECHP; desde 2004: EU-SILC; sem dados para 2002 e 2003. Real: preços de 2024, IHPC médio do ano do rendimento (Eurostat). O inquérito de 2025 passou a usar mais dados administrativos (INE). Fonte: Eurostat, ilc_di01."
            data={householdPercentiles}
            descriptions={{
              nominal: 'Euros por ano, tal como publicados.',
              real: 'Euros por ano a preços de 2024.',
              index: 'Valor real de cada percentil, com o inquérito de 2004 = 100. Escolha os percentis a mostrar.',
            }}
            indexBaseYear={2004}
            phases={householdPhases}
            tableCaption={{
              nominal: 'Rendimento disponível equivalente por percentil, euros por ano (nominal)',
              real: 'Rendimento disponível equivalente por percentil, euros de 2024 por ano',
              index: 'Rendimento disponível equivalente real por percentil, índice 2004 = 100',
            }}
            titles={{
              nominal: 'O rendimento das famílias subiu em todos os percentis',
              real: 'A crise de 2011–2014 apagou uma década de ganhos na base',
              index: 'Desde 2004, a base cresceu muito mais do que o topo',
            }}
            yLabel={{
              nominal: 'Euros por ano',
              real: 'Euros por ano, a preços de 2024',
              index: 'Índice, inquérito de 2004 = 100',
            }}
          />

          <h3>Três fases</h3>
          <ol>
            <li>
              <strong>2004–2010: a base aproxima-se.</strong> O P90/P10 desceu de 5,40 para
              4,54. Em termos reais, o P10 cresceu 20,0% e o P90 0,9%.
            </li>
            <li>
              <strong>2010–2014: a crise.</strong> O P10 caiu 22,9% em termos reais e o P90
              14,0%. O P90/P10 voltou a 5,06. A mediana real de 2014, 10 087 euros, estava
              abaixo da de 2005.
            </li>
            <li>
              <strong>2014–2025: nova descida da desigualdade.</strong> O P90/P10 desceu
              para 4,10 no inquérito de 2019. A pandemia
              (inquérito de 2021) fez cair o P10 real, mas não a mediana nem o P90. A vaga
              de inflação (inquéritos de 2023 e 2024, rendimentos de 2022 e 2023) travou a
              subida real. No
              inquérito de 2025, o P90/P10 caiu para 3,97, o valor mais baixo da série, mas
              esse ano tem uma mudança de método.
            </li>
          </ol>
          <div className={styles.statGrid} aria-label="Crescimento do rendimento das famílias entre 2004 e 2025">
            <div>
              <span>P10</span>
              <strong>+136,8%</strong>
              <small>+58,6% descontando a inflação</small>
            </div>
            <div>
              <span>P50</span>
              <strong>+109,2%</strong>
              <small>+40,1% descontando a inflação</small>
            </div>
            <div>
              <span>P90</span>
              <strong>+74,0%</strong>
              <small>+16,5% descontando a inflação</small>
            </div>
          </div>

          <p>
            Sem o inquérito de 2025, que mudou de método (ver abaixo), o crescimento real foi
            de +35,2% no P10, +25,7% na mediana e +4,2% no P90.
          </p>

          <h3>Cuidado com o inquérito de 2025</h3>
          <p>
            Num só ano, o P10 nominal subiu 20,4%, a mediana 14,4% e o P90 14,8%. No inquérito
            de 2025, o INE passou a integrar, pela primeira vez, dados administrativos sobre
            pensões de sobrevivência, trabalho independente no regime simplificado e algumas
            prestações da Segurança Social: parentalidade, doença e rendimento social de
            inserção. Nem o INE nem o Eurostat assinalam uma quebra de série, mas parte da
            subida desse ano pode resultar da forma de medir e não de mais rendimento.
          </p>
          <p>
            Sem o inquérito de 2025, a conclusão mantém-se, embora com números mais
            pequenos: entre os inquéritos de 2004 e 2024, o P10 real cresceu 35,2%, a mediana
            25,7% e o P90 4,2%.
          </p>

          <h2 className={styles.sectionHeading} id="inflacao-por-grupo">4. A inflação não é igual para todos</h2>
          <p>
            Os valores reais acima usam o mesmo índice de preços para todos os percentis. Mas
            as famílias com menos rendimento gastam uma parte maior do orçamento em
            alimentação, renda da casa e energia doméstica, e uma parte menor em transportes
            e restaurantes. Quando esses bens sobem mais do que a média, a inflação que essas
            famílias sentem é maior.
          </p>

          <div className={styles.tableWrap}>
            <table className={`${styles.dataTable} ${styles.percentileTable}`}>
              <caption>Peso no orçamento de cada grupo de rendimento, inquérito de 2015 (%)</caption>
              <thead>
                <tr>
                  <th scope="col">Grupo</th>
                  <th scope="col">Alimentação</th>
                  <th scope="col">Renda da casa</th>
                  <th scope="col">Energia da casa</th>
                  <th scope="col">Transportes</th>
                  <th scope="col">Restaurantes e alojamento</th>
                </tr>
              </thead>
              <tbody>
                {spendingShares2015.map((row) => (
                  <tr key={row.group}>
                    <th scope="row">{incomeQuintiles.find((quintile) => quintile.group === row.group)?.label}</th>
                    <td>{formatInflation(row.food)}</td>
                    <td>{formatInflation(row.rent)}</td>
                    <td>{formatInflation(row.energy)}</td>
                    <td>{formatInflation(row.transport)}</td>
                    <td>{formatInflation(row.restaurants)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.sourceNote}>
            Fonte: Inquérito às Despesas das Famílias 2015 (INE), publicado pelo Eurostat por quinto de
            rendimento por adulto equivalente (<code>hbs_str_t223</code>). Consulta: 20 de outubro de 2026.
          </p>

          <GroupInflationChart />

          <p>
            Entre 2003 e 2024, com o cabaz de cada grupo, os preços subiram 53,6% para os
            20% com menos rendimento (P0–P20) e 48,3% para os 20% com mais
            rendimento (P80–P100). A média dos cinco grupos, calculada da mesma forma, subiu
            51,1%. A diferença entre os extremos, cerca de 5 p.p. em 21 anos, acumulou-se
            depois de 2011. Até aí, foi até ligeiramente ao contrário. O
            IHPC oficial subiu 49,3%, mas não é diretamente comparável (ver secção 5).
          </p>

          <h3>A compressão mantém-se, um pouco menor</h3>
          <p>
            Se cada percentil do rendimento das famílias for ajustado com a inflação do seu
            próprio grupo, a base continua a crescer muito mais do que o topo:
          </p>
          <div className={styles.tableWrap}>
            <table className={`${styles.dataTable} ${styles.percentileTable}`}>
              <caption>Crescimento entre os inquéritos de 2004 e 2025 (rendimentos de 2003 e 2024)</caption>
              <thead>
                <tr>
                  <th scope="col">Percentil</th>
                  <th scope="col">Inflação usada</th>
                  <th scope="col">Nominal</th>
                  <th scope="col">Real, IHPC</th>
                  <th scope="col">Real, média dos grupos</th>
                  <th scope="col">Real, inflação do grupo</th>
                </tr>
              </thead>
              <tbody>
                {householdGrowth.map((row) => (
                  <tr key={row.percentile}>
                    <th scope="row">P{row.percentile}</th>
                    <td>{incomeQuintiles.find((quintile) => quintile.group === row.group)?.label}</td>
                    <td>+{formatInflation(row.nominal)}</td>
                    <td>+{formatInflation(row.realAverage)}</td>
                    <td>{row.realGroupsAverage === undefined ? '—' : `+${formatInflation(row.realGroupsAverage)}`}</td>
                    <td>+{formatInflation(row.realGroup)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.sourceNote}>
            Cálculos próprios a partir do EU-SILC (Eurostat, <code>ilc_di01</code>), do IHPC (Eurostat,{' '}
            <code>prc_hicp_aind</code>) e dos pesos do Inquérito às Despesas das Famílias (Eurostat,{' '}
            <code>hbs_str_t223</code>). Inflação por grupo: estimativa, não é estatística oficial. Consulta: 20 de
            outubro de 2026.
          </p>
          <p>
            Com a mesma inflação para todos, seja o IHPC ou a média dos grupos, o P10 cresceu
            cerca de 42 p.p. mais do que o P90. Com a inflação de cada grupo, a distância
            desce para cerca de 37 p.p. A conclusão não muda: a base aproximou-se do topo,
            mas um pouco menos do que um índice único sugere.
          </p>

          <h3>E os salários?</h3>
          <p>
            Não aplicámos este ajustamento aos salários. Os grupos de inflação são grupos de
            rendimento das famílias, e um trabalhador no P10 dos salários não vive
            necessariamente numa família do P0–P20: pode ser o segundo salário de um casal,
            ou um jovem que vive com os pais. A direção do efeito é provavelmente a mesma,
            mas não há dados para medir a sua dimensão.
          </p>

          <h2 className={styles.sectionHeading} id="fonte-estimativa">5. De onde vem esta estimativa e quais os seus limites</h2>

          <h3>O problema</h3>
          <p>
            O IPC do INE e o IHPC do Eurostat medem a variação do preço de um cabaz médio,
            ponderado pela despesa: uma família que gasta o dobro conta o dobro. Não é um
            erro: o índice foi desenhado para medir a inflação da economia, não a de cada
            família.
          </p>
          <p>
            O IHPC também difere da nossa estimativa noutros pontos. Os pesos vêm sobretudo
            das contas nacionais e são atualizados todos os anos, e o índice inclui a despesa
            dos turistas em Portugal, que pesa muito em restaurantes e alojamento. Por isso,
            entre 2003 e 2010 o IHPC subiu mais do que a inflação estimada para todos os
            grupos, e entre 2020 e 2024 subiu menos do que a de todos. Para comparar grupos,
            usamos como referência a média dos cinco grupos, calculada com o mesmo método.
          </p>
          <p>
            O INE não publica a inflação por grupo de rendimento. Os números desta secção
            são uma <strong>estimativa nossa</strong>, feita com dados oficiais.
          </p>

          <h3>As fontes</h3>
          <ul>
            <li>
              <strong>O que cada grupo compra:</strong> o Inquérito às Despesas das Famílias
              do INE, publicado pelo Eurostat por quinto de rendimento por adulto
              equivalente (<code>hbs_str_t223</code>). Usámos as cinco edições disponíveis,
              com anos de referência de 1999 a 2020.
            </li>
            <li>
              <strong>Quanto subiu cada preço:</strong> o IHPC de Portugal por categoria de
              despesa, média anual (Eurostat, <code>prc_hicp_aind</code>).
            </li>
          </ul>

          <h3>Como calculámos</h3>
          <ol>
            <li>
              Para cada grupo, calculámos o peso de 15 categorias de despesa no seu
              orçamento, sem a renda imputada a quem vive em casa própria, que o IHPC também
              exclui.
            </li>
            <li>
              Em cada ano, a inflação do grupo é a média da subida de preço de cada
              categoria, ponderada pelo peso que essa categoria tem no seu cabaz. Usámos o
              inquérito mais recente anterior a esse ano.
            </li>
            <li>
              Encadeámos os anos para obter um índice de preços por grupo e usámo-lo, em vez
              do IHPC médio, para converter o rendimento em euros de 2024.
            </li>
            <li>
              Como referência, calculámos a média dos cinco grupos: em cada ano, a média
              simples da subida de preços dos cinco cabazes.
            </li>
          </ol>

          <h3>Limites</h3>
          <ul>
            <li>
              <strong>O cabaz fica fixo entre inquéritos</strong>, cerca de cinco anos. Se as
              famílias trocam um produto que encareceu por outro mais barato, a estimativa
              não o capta.
            </li>
            <li>
              <strong>Só há 15 categorias.</strong> Dentro de cada uma, assumimos que todos os
              grupos pagam a mesma subida de preço. Não captamos, por exemplo, a escolha de
              marcas mais baratas. Este efeito pode ir num sentido ou no outro.
            </li>
            <li>
              <strong>O inquérito de 2020 decorreu durante a pandemia</strong>, com
              restaurantes e viagens fora do normal, e é usado para 2021–2024. Esse inquérito
              também não separa a renda da energia dentro da habitação: usámos a divisão de
              2015 de cada grupo.
            </li>
            <li>
              <strong>Os juros do crédito à habitação não entram</strong>, nem no IHPC nem
              aqui. Em 2023, quando subiram muito, pesaram em quem tinha crédito à habitação,
              mais frequente nos grupos do meio e de cima. Incluí-los aumentaria a inflação
              desses grupos: este limite joga a favor da conclusão desta secção.
            </li>
            <li>
              <strong>Grupos de 20%, não percentis.</strong> O P10 usa a inflação do P0–P20,
              o P50 a do P40–P60 e o P90 a do P80–P100.
            </li>
            <li>
              <strong>As diferenças de um só ano são pequenas</strong>: entre os dois grupos
              extremos, nunca passam de 0,8 p.p., num sentido ou no outro, e são demasiado
              pequenas para tirar conclusões ano a ano. Só o efeito acumulado, de cerca de 5
              p.p., é informativo.
            </li>
          </ul>

          <h3>Como se compara com outros estudos</h3>
          <p>
            O método é semelhante ao do Bruegel, na sua base de dados sobre desigualdade na
            inflação, e ao do CaixaBank Research, que o aplicou a Portugal com o IPC do INE e
            o cabaz de 2015. Para 2020, o CaixaBank estimou uma inflação
            de 0,3% para as famílias com menos rendimento e de −0,1% para as com mais; a
            nossa estimativa dá 0,2% e −0,5%. A direção e a ordem de grandeza coincidem.
            A comparação limita-se a um ano, mas é consistente: estes números servem para a
            direção e a dimensão aproximada do efeito, não para as décimas.
          </p>

          <h2 className={styles.sectionHeading} id="diferencas">6. Porque são diferentes</h2>
          <p>
            As duas distribuições respondem a perguntas diferentes e não podem ser
            comparadas em nível. A dos salários pergunta quanto ganha um trabalhador a
            tempo completo; a das famílias, de quanto vive cada pessoa, tendo em conta o
            agregado. Por isso o P90/P10 das famílias (3,97 em 2025) é maior do que o dos
            salários (2,90 em 2024): chega à base onde não há salário, como agregados de
            desempregados ou com pensões baixas.
          </p>
          <p>
            Outras fontes confirmam a direção. No Inquérito à Estrutura dos Ganhos do
            Eurostat, com coberturas não totalmente iguais entre edições, o P90/P10 dos salários desceu de 4,98 em 2006 para 3,21 em 2022. Com
            microdados da Segurança Social, o Banco de Portugal estima que o P90/P10 do
            salário base desceu de 3,4 em 2010 para 2,4 em 2025.
          </p>

          <h2>Metodologia</h2>
          <p>
            <strong>Salários.</strong> P10 a P90 do ganho mensal, quadro 33 da série
            retrospetiva 2014–2024 dos <em>Quadros de Pessoal</em> (DGCP/MTSSS). Os valores
            reais usam o IPC total de outubro, no continente (INE), o mês de referência dos
            ganhos: valor nominal × IPC de outubro de 2024 / IPC de outubro do ano. O número de
            trabalhadores abrangidos vem do mesmo quadro 33. A percentagem com remuneração base igual
            ao salário mínimo (20,4% em 2024) vem do quadro 21, que também indica o SMN em vigor em
            outubro. A média do ganho por decil antes de 2014 vem da série retrospetiva 2002–2014.
          </p>
          <p>
            <strong>Famílias.</strong> P10 a P90 do rendimento monetário
            disponível equivalente (Eurostat, <code>ilc_di01</code>). Os valores reais usam
            a média anual do Índice Harmonizado de Preços no Consumidor de Portugal
            (Eurostat, <code>prc_hicp_aind</code>), o índice que o Eurostat usa para estes
            rendimentos, aplicado ao ano do rendimento: valor nominal × IHPC de 2024 / IHPC
            do ano anterior ao inquérito. Os preços subiram 49,3% entre 2003 e 2024. Os
            valores de 2000 e 2001 vêm do Painel Europeu de Agregados Domésticos Privados
            (ECHP) e não são diretamente comparáveis com o EU-SILC; o índice começa em 2004.
            No inquérito de 2025, o INE passou a integrar mais dados administrativos (IRS e
            Segurança Social); o Eurostat não assinala quebra de série, mas tratamos esse ano
            com cautela.
          </p>
          <p>
            <strong>Limitações.</strong> Mudanças na composição do emprego e da população
            também movem os percentis: o P10 de um ano não é a mesma pessoa que o P10 do
            ano seguinte. Os <em>Quadros de Pessoal</em> de 2025 ainda não foram publicados.
          </p>
        </div>

        <section className={styles.sources} aria-labelledby="sources-title">
          <h2 id="sources-title">Fontes</h2>
          <ul>
            {percentileSources.map((source) => (
              <li key={source.url}>
                <a href={source.url} rel="noreferrer" target="_blank">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
          <h3>Descarregar os dados (CSV)</h3>
          <ul>
            <li>
              <a download href="/data/percentis-salarios-rendimento/portugal-percentis.csv">
                Percentis, rácios e inflação por grupo, 2000–2025
              </a>
            </li>
          </ul>
          <p>
            Uma linha por valor, em termos nominais, com a coluna <code>real_2024</code> quando se aplica. A coluna{' '}
            <code>source</code> indica a origem: <code>qp</code>, Quadros de Pessoal; <code>silc</code>, EU-SILC;{' '}
            <code>ses</code>, Inquérito à Estrutura dos Ganhos; <code>oecd</code>, OCDE (só comparação, não usada no texto); <code>bdp</code>, Banco de
            Portugal; <code>hbs_hicp</code>, inflação por grupo estimada por nós.
          </p>
          <p>Dados consultados e cálculos verificados em 20 de outubro de 2026.</p>
        </section>
      </article>
    </main>
  )
}

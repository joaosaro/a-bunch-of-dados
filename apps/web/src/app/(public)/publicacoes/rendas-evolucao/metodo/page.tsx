import Link from 'next/link'

import { formatDecimal, formatInteger, formatPct } from '@/lib/format'
import { signedPct, wholeShare } from '@/lib/rents/rents'
import { articleTabMetadata } from '@/lib/social/metadata'

import styles from '../../../page.module.css'
import {
  census,
  consultedText,
  currentMethod,
  figures,
  flow,
  method,
  methodChangedIn,
  methodChangeUrl,
  oldMethod,
  realYear,
  rentsPost,
  weight,
} from '../article-data'
import { affordabilityPost } from '../../casa-em-anos-de-salario/article-data'
import { flowLinkYear } from '../rents-wages-data'

export const metadata = articleTabMetadata(rentsPost, 'metodo')

const f = figures
const { tests } = f.inferred
const medianTests = f.median.tests
const euros = (value: number) => `${formatInteger(value)} euros`

export default function RendasEvolucaoMetodoPage() {
  return (
    <div className={styles.articleBody}>
      <section aria-labelledby="method-title" className={styles.methodBox} id="metodo">
        <h2 id="method-title">Como fizemos isto</h2>
        <ul>
          <li>
            <strong>Todos os contratos.</strong> Usámos a renda média mensal dos Censos de{' '}
            {census.first}, {census.middle} e {census.last}. Os Censos perguntam o escalão da renda,
            e o INE dá a cada escalão um valor fixo para calcular a média. O escalão mais alto
            mudou: em {census.middle} era «650 € ou mais», em {census.last} «1000 € ou mais». Com o
            mesmo valor para as rendas de 650 € ou mais nos dois Censos, a subida de {census.middle}{' '}
            a {census.last}, sem descontar a inflação, seria de{' '}
            {wholeShare(f.topBracket.portugal.sameTopBracket)} no país (em vez de{' '}
            {wholeShare(f.topBracket.portugal.published)}) e de{' '}
            {wholeShare(f.topBracket.lisbon.sameTopBracket)} em Lisboa (em vez de{' '}
            {wholeShare(f.topBracket.lisbon.published)}). A conclusão não muda.
          </li>
          <li>
            <strong>A renda mediana de todos os contratos (primeiro gráfico).</strong> O INE publica
            a média, mas não encontrámos a mediana. Calculámo-la com o número de casas em cada
            escalão de renda, como se as rendas estivessem espalhadas por igual dentro do escalão.
            Em {census.last}, a do país cai no topo do escalão de{' '}
            {formatInteger(f.median.bracket.low)} a {formatInteger(f.median.bracket.high)} euros da
            época ({formatInteger(f.median.bracket.realLow)} a{' '}
            {formatInteger(f.median.bracket.realHigh)} em euros de {realYear}). Como é uma
            aproximação, arredondámos às dezenas. Entre Censos, a linha só liga os pontos.
          </li>
          <li>
            <strong>A renda mediana em {flow.last} (inferência nossa).</strong> Usa as mesmas peças
            da renda média, explicada mais abaixo, mas junta as casas por escalão de renda em vez
            das médias.
          </li>
          <li>
            <strong>Como testámos a mediana.</strong> Fizemos a mesma conta de um Censo para o
            seguinte, de duas maneiras. A primeira usava a parte de contratos novos da década
            anterior, como se não soubéssemos quantos havia. O erro foi de{' '}
            {signedPct(medianTests.blindFirst.low)} a {signedPct(medianTests.blindFirst.high)} em{' '}
            {census.middle} (falhou sobretudo em Lisboa e no Porto) e de{' '}
            {signedPct(medianTests.blindLast.low)} a {signedPct(medianTests.blindLast.high)} em{' '}
            {census.last}. A segunda usa a parte medida em cada Censo: de{' '}
            {signedPct(medianTests.firstDecade.low)} a {signedPct(medianTests.firstDecade.high)} em{' '}
            {census.middle} e de {signedPct(medianTests.lastDecade.low)} a{' '}
            {signedPct(medianTests.lastDecade.high)} em {census.last}, pior do que a primeira nesse
            ano. Depois de vermos os resultados, escolhemos a segunda, porque para {flow.last} temos
            o número de contratos novos do INE.
          </li>
          <li>
            <strong>O desvio da mediana.</strong> É o maior erro de cada local na segunda maneira,
            nunca menos do que o do país ({wholeShare(f.median.portugal.margin)}). O maior é o do
            Porto ({wholeShare(f.median.porto.margin)}), seguido do de Lisboa (
            {wholeShare(f.median.lisbon.margin)}). Em baixo, conta também a hipótese de a renda só
            ter acompanhado o índice. Não é uma margem estatística, e o teste é otimista: usa a
            parte de contratos novos e o ritmo das saídas que os Censos mediram, e em {flow.last} os
            dois são estimados. Em {census.last}, o método ficou acima do Censo nos seis locais, por
            isso os valores de {flow.last} podem estar um pouco altos.
          </li>
          <li>
            <strong>Anos entre Censos (renda média).</strong> São estimativas: ligámos os pontos dos
            Censos com a forma do índice de rendas do INE, que não existe por concelho. A linha
            tracejada de cada cidade não traz, por isso, informação local. A renda média de 2025 é
            outra conta, explicada a seguir.
          </li>
          <li>
            <strong>A renda média em {flow.last} (inferência nossa).</strong> Não encontrámos uma
            renda média em euros depois do Censo de {census.last}. Por isso juntámos duas partes. Os
            contratos assinados desde então levam a renda que os contratos de 2017 a 2021 tinham no
            Censo, com a subida das rendas novas em cada concelho. Os mais antigos levam a renda de{' '}
            {census.last}, com a subida do índice nacional de rendas. O peso de cada parte vem do
            número de contratos novos que o INE publica e do ritmo a que os contratos acabaram entre{' '}
            {census.middle} e {census.last}: os recentes acabam mais depressa. No país, a parte nova
            é de {wholeShare(f.inferred.portugal.newShare)}. O resultado é de meados de {flow.last}{' '}
            e vai arredondado às dezenas; entre {census.last} e {flow.last}, a linha só liga os dois
            pontos.
          </li>
          <li>
            <strong>Como testámos a inferência.</strong> Fizemos a mesma conta de um Censo para o
            seguinte. Para {census.last}, ficou entre {signedPct(tests.lastDecade.low)} e{' '}
            {signedPct(tests.lastDecade.high)} do valor do Censo; só com o índice, ficaria entre{' '}
            {signedPct(tests.lastDecadeIndex.low)} e {signedPct(tests.lastDecadeIndex.high)}. Para{' '}
            {census.middle}, ficou sempre abaixo, entre {signedPct(tests.firstDecade.low)} e{' '}
            {signedPct(tests.firstDecade.high)}, porque nessa década os contratos novos ganharam
            peso e não há uma contagem deles. O teste é mais fácil do que a realidade: usa a renda
            dos contratos recentes no fim de cada década e as saídas de {census.middle} a{' '}
            {census.last}, que na altura não se conheciam. A margem de cada local é o maior erro dos
            dois testes, nunca menos do que o do país ({wholeShare(f.inferred.portugal.margin)}), e
            o limite de baixo conta também a hipótese de a renda média só ter acompanhado o índice.
            Não é uma margem estatística. Confiamos menos em Lisboa (
            {wholeShare(f.inferred.lisbon.margin)}) e no Porto (
            {wholeShare(f.inferred.porto.margin)}). Nenhuma conclusão do artigo depende desta conta.
          </li>
          <li>
            <strong>Antes de {census.first}.</strong> Os Censos de 1991 têm rendas por concelho, mas
            só dos inquilinos que trabalhavam. Faltam os reformados, com rendas mais baixas: em
            1981, contar só quem trabalhava subia a média do país em{' '}
            {wholeShare(method.activeTenantsBias)}. Por isso o ponto de 1991 está na tabela do
            separador Dados, mas não no gráfico. Em 1981, as rendas por concelho não foram
            publicadas.
          </li>
          <li>
            <strong>Contratos recentes.</strong> Estão só no separador Dados. Os Censos de{' '}
            {census.first} só separam os contratos assinados depois de 1990. Para comparar, usámos
            uma janela de cerca de dez anos nos três Censos. São contratos ainda em vigor no dia do
            Censo e incluem habitação social. A mediana é calculada dentro do escalão onde cai; a
            tabela mostra a menor e a maior subida que os escalões permitem. É renda por casa, não
            por m².
          </li>
          <li>
            <strong>Contratos novos.</strong> Desde {flow.first}, o INE calcula a mediana por m² com
            os contratos declarados às Finanças: são rendas contratadas, não anunciadas. Em{' '}
            {methodChangedIn},{' '}
            <a href={methodChangeUrl} rel="noreferrer" target="_blank">
              mudou o método
            </a>{' '}
            e refez os dados desde {flowLinkYear}: entram mais contratos, com ou sem recibo
            eletrónico. Em {flow.lastWage}, a {currentMethod} fica{' '}
            {wholeShare(f.methodGap.portugal)} acima da {oldMethod} no país e{' '}
            {wholeShare(f.methodGap.lisbon)} em Lisboa.
          </li>
          <li>
            <strong>
              A subida de {flow.first} a {flow.last}.
            </strong>{' '}
            Junta os dois métodos: a variação de {flow.first} a {flowLinkYear} na {oldMethod} e a de{' '}
            {flowLinkYear} a {flow.last} na {currentMethod}. Ligar em {flow.lastWage} daria, depois
            de descontada a inflação, {signedPct(f.flow.portugal.realRiseLinked2024)} no país (em
            vez de {signedPct(f.flow.portugal.realRise)}),{' '}
            {signedPct(f.flow.braga.realRiseLinked2024)} em Braga (em vez de{' '}
            {signedPct(f.flow.braga.realRise)}) e {signedPct(f.flow.lisbon.realRiseLinked2024)} em
            Lisboa (em vez de {signedPct(f.flow.lisbon.realRise)}). Qualquer que seja o ano de
            ligação, entre {flowLinkYear} e {flow.lastWage}, a subida baixa no máximo{' '}
            {formatDecimal(f.flow.linkSpread * 100)} pontos, Braga fica à frente e a renda sobe mais
            do que o salário nos seis locais.
          </li>
          <li>
            <strong>Salários.</strong> É o ganho mensal bruto dos Quadros de Pessoal: trabalhadores
            por conta de outrem a tempo completo, em outubro, pelo concelho onde trabalham, não onde
            vivem. Deixa de fora grande parte do Estado. Em {census.first} não houve inquérito:
            recuámos o valor de {census.first + 1} um ano, com a variação do país. Testado entre
            2004 e 2023, este método erra em média {formatDecimal(method.backcastError * 100)}% e no
            máximo {formatDecimal(method.backcastMax * 100)}%.
          </li>
          <li>
            <strong>O salário de {flow.last}.</strong> Os Quadros de Pessoal acabam em{' '}
            {flow.lastWage}. Estimámos {flow.last} com a subida da remuneração bruta total por
            trabalhador no país, medida pelo INE: de {euros(f.wageEstimate.payBefore)} para{' '}
            {euros(f.wageEstimate.payAfter)} por mês, mais {formatPct(f.wageEstimate.growth * 100)}.
            Todos os locais levam a mesma subida. Testámos o método nos anos de{' '}
            {f.wageEstimate.from} a {f.wageEstimate.to}, sempre de um ano para o seguinte: no
            salário médio, erra {formatPct(f.wageEstimate.meanError * 100)} em média e no máximo{' '}
            {formatPct(f.wageEstimate.meanMaxError * 100)}; no mediano (só de 2022 a{' '}
            {f.wageEstimate.to}), {formatPct(f.wageEstimate.medianError * 100)} em média e no máximo{' '}
            {formatPct(f.wageEstimate.medianMaxError * 100)}, quase sempre por defeito. Ou seja, o
            peso da renda em {flow.last} pode estar um pouco exagerado. No artigo{' '}
            <Link href={affordabilityPost.slug}>sobre o preço das casas</Link> usámos mais{' '}
            {formatPct(method.earlierPayGrowth * 100)}, o valor que o INE tinha antes de o rever.
          </li>
          <li>
            <strong>Salário mediano.</strong> Por concelho, só existe desde {weight.first}. As
            comparações mais longas usam o salário médio.
          </li>
          <li>
            <strong>O peso de {formatInteger(f.burden.area)} m².</strong> É a mediana por m² vezes{' '}
            {formatInteger(f.burden.area)}, não a renda mediana das casas desse tamanho: as casas
            pequenas custam mais por m². Como a renda se paga 12 vezes e o salário 14, contámos 14
            salários repartidos por 12 meses. Em salário líquido, o peso seria maior. O peso de{' '}
            {flow.first} foi medido no método antigo do INE. No texto, acertámo-lo pela diferença
            entre os dois métodos em {flowLinkYear}: passa de {wholeShare(f.burden.first.portugal)}{' '}
            para {wholeShare(f.burden.firstAdjusted.portugal)} no país e fica em{' '}
            {wholeShare(f.burden.firstAdjusted.lisbon)} em Lisboa. Com a diferença de{' '}
            {flow.lastWage}, seria {wholeShare(f.burden.firstAdjustedLate.portugal)} no país e{' '}
            {wholeShare(f.burden.firstAdjustedLate.lisbon)} em Lisboa.
          </li>
          <li>
            <strong>Inflação.</strong> Convertemos rendas e salários em euros de {realYear} com o
            Índice de Preços no Consumidor do INE, total, em médias anuais. O botão «Nominais» e as
            tabelas mostram os euros de cada ano. Descontar a inflação encolhe a subida das rendas e
            a dos salários, mas não muda qual sobe mais.
          </li>
          <li>
            <strong>O que os dados não dizem.</strong> Não explicam porque subiram as rendas, nem
            quanto paga cada pessoa do seu salário: comparam as casas de um concelho com os salários
            de quem lá trabalha, que podem não ser as mesmas pessoas.
          </li>
          <li>
            <strong>Dados.</strong> Recolhidos a {consultedText}. As contas estão no repositório, em{' '}
            <code>scripts/build-rendas-evolucao.py</code>.
          </li>
        </ul>
      </section>
    </div>
  )
}

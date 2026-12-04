import Link from 'next/link'

import { formatCountWord, formatDecimal, formatInteger, formatList, formatPct } from '@/lib/format'
import { articleTabMetadata } from '@/lib/social/metadata'

import { figures, oldRentsPost, oldRentsSources } from '../article-data'
import {
  cutoffYear,
  governmentEstimates,
  planappStudy,
  pressClaims,
  proofPeriod,
  rau,
  rules,
} from '../context-data'
import styles from '../../../page.module.css'

export const metadata = articleTabMetadata(oldRentsPost, 'metodo')

const f = figures
const int = formatInteger
const pct = (value: number) => formatPct(value, 1)
/** Épocas do INE entre «», separadas por vírgulas e «e». */
const quoted = (items: readonly string[]) => formatList(items.map((item) => `«${item}»`))
const estimates = governmentEstimates
const [transition5, transition8, transition10] = rules.transition
const thousands = (value: number) => `${int(value / 1000)} mil`

export default function RendasAntigasMetodoPage() {
  return (
    <div className={styles.articleBody}>
      <section aria-labelledby="method-title" className={styles.methodBox} id="metodo">
        <h2 id="method-title">Como fizemos isto</h2>
        <ul>
          <li>
            <strong>Quantos contratos até {cutoffYear}.</strong> Contámos as casas arrendadas de
            residência habitual (alojamentos familiares clássicos) com contrato celebrado até{' '}
            {cutoffYear} nos Censos {f.firstYear} e {f.lastYear} do INE, somando as épocas do
            contrato que acabam em {cutoffYear}: em {f.firstYear}, {quoted(f.periodsUpTo1990.y2011)}
            ; em {f.lastYear}, {formatList(f.periodsUpTo1990.y2021.map((period) => `«${period}»`))}.
            Nenhuma época atravessa {cutoffYear}. O total de {f.lastYear} coincide com o do estudo
            da PlanAPP ({int(f.count2021)}).
          </li>
          <li>
            <strong>Data, não regime.</strong> A pergunta dos Censos {f.lastYear} é «Em que época
            foi celebrado o contrato de arrendamento deste alojamento? Considere o contrato em
            vigor, independentemente das posteriores atualizações do valor da renda». A de{' '}
            {f.firstYear} pedia «a data inicial independentemente das posteriores actualizações do
            valor da renda». Um contrato que passou ao NRAU mantém a data antiga, porque a transição
            «não se traduz num novo contrato» (PlanAPP, p. 23). Por isso os Censos não dizem quantos
            contratos continuam fora do regime novo, e não encontrámos nenhuma contagem oficial. A
            ressalva aparece às vezes na imprensa: em {pressClaims.eco.when}, o{' '}
            <a href={oldRentsSources.eco.url} rel="noreferrer" target="_blank">
              ECO
            </a>{' '}
            pô-la no título, ao falar de um «universo potencial» de {int(pressClaims.eco.thousands)}{' '}
            mil imóveis.
          </li>
          <li>
            <strong>Estimativas do Governo.</strong> Em {estimates.month} de {estimates.year}, o
            Governo deu duas estimativas de quantos contratos anteriores a {cutoffYear} existem
            hoje: cerca de {thousands(estimates.minister.value)} (o ministro das Infraestruturas e
            Habitação, no Parlamento, a {estimates.minister.day} de {estimates.month}, segundo o{' '}
            <a href={oldRentsSources.negocios.url} rel="noreferrer" target="_blank">
              Jornal de Negócios
            </a>
            ) e {int(estimates.lusa.from / 1000)} a {thousands(estimates.lusa.to)} (o Governo, em
            respostas à Lusa, numa{' '}
            <a href={oldRentsSources.lusa2026.url} rel="noreferrer" target="_blank">
              notícia
            </a>{' '}
            de {estimates.lusa.day} de {estimates.month}). Nenhuma diz como foi feita nem de que
            dados parte, e nenhuma está no texto da Proposta de Lei n.º 103/XVII, que lemos.
            Citamo-las como estimativas do Governo, não como contagens. E contam contratos
            anteriores a {cutoffYear}, não contratos fora do regime novo: um contrato que transitou
            mantém a data.
          </li>
          <li>
            <strong>
              {f.firstYear} e {f.lastYear} comparam-se na contagem.
            </strong>{' '}
            Os dois indicadores do INE (0006333 e 0012508) têm o mesmo nome, a mesma unidade, as
            mesmas definições e a mesma pergunta nos questionários, e o universo inclui, nos dois
            anos, o subarrendamento e a renda social ou apoiada. Os escalões e as épocas somam os
            totais do INE nos dois anos. A descida entre os censos mede contratos que deixaram de
            ser declarados, não contratos extintos por uma causa conhecida: o INE não decompõe a
            variação.
          </li>
          <li>
            <strong>…mas não na renda.</strong> As rendas vêm em escalões, em euros de cada ano, e
            os escalões de {f.firstYear} e de {f.lastYear} não são iguais. Em dez anos saíram{' '}
            {pct(f.lostPct)} dos contratos, e não ao acaso, por isso uma mudança na distribuição das
            rendas não diz que as rendas de quem ficou subiram. A grelha de {f.firstYear} tem ainda
            uma anomalia que os metadados não explicam. Mostramos só a renda de {f.lastYear},
            comparando os contratos até {cutoffYear} com os de {f.recentSpan}, que estão na mesma
            grelha e no mesmo ano.
          </li>
          <li>
            <strong>Escalões, não médias.</strong> O INE publica a renda em {f.oldBands.length}{' '}
            escalões, sem médias por época do contrato. Mostramos a percentagem em cada escalão e o
            escalão onde cai a mediana (o contrato do meio). Uma média calculada pelos pontos médios
            dos escalões dependeria de um valor escolhido para o último escalão, que é aberto. A
            renda média de {formatDecimal(f.averageRent, 2)} euros é da PlanAPP e só descreve os{' '}
            {int(f.rabcPrivate)} que pediram o comprovativo.
          </li>
          <li>
            <strong>O estudo da PlanAPP.</strong> Feito em {planappStudy.year} com o INE e a AT, ao
            abrigo do {rules.studyLaw}. Dele tirámos as casas com senhorio público ou sem fins
            lucrativos ({int(f.publicOrNonprofit)}), as que têm senhorio privado (
            {int(f.privateLandlord)}) e as pessoas que lá viviam ({int(f.residents)}), e o perfil de
            quem pediu às Finanças o comprovativo de rendimento anual bruto corrigido (RABC) pelo
            menos uma vez entre {proofPeriod.from} e {proofPeriod.to}. Os {int(f.rabcPrivate)} e os{' '}
            {int(f.rabcTotal)} são pessoas; os {int(f.count2021)} e os {int(f.privateLandlord)} são
            casas. Como cada casa tem pelo menos um inquilino, as casas com pedido são no máximo{' '}
            {int(f.rabcPrivate)}, ou seja, no máximo {pct(f.rabcShareOfPrivate)} das{' '}
            {int(f.privateLandlord)}. Idade, rendimento e renda média só descrevem quem pediu o
            comprovativo, um grupo selecionado: os senhorios iniciaram a transição e os inquilinos
            invocaram baixo rendimento. A PlanAPP não diz a que data se refere a idade. Dos{' '}
            {int(f.rabcIncomeKnown)} agregados com IRS de {proofPeriod.irsYear},{' '}
            {pct(f.rabcIncomeUpTo)} declaravam até {int(f.rabcIncomeLimit)} euros por ano; é o
            rendimento declarado no IRS, não o RABC.
          </li>
          <li>
            <strong>O que os {int(f.rabcPrivate)} não são.</strong> Não são o total de inquilinos
            protegidos. O comprovativo devia ser pedido todos os anos, e a PlanAPP avisa que cumprir
            a condição num ano não garante que se cumpra noutro; o número soma quem o pediu pelo
            menos uma vez em dez anos, não é um retrato de {f.lastYear} nem de hoje. E há outra
            proteção, a do {rules.articles.age} do NRAU, para inquilinos com {rules.protectedAge} ou
            mais anos ou com deficiência (incapacidade de {rules.protectedDisabilityPct}% ou mais),
            que não passa por este comprovativo e que os dados da AT não contam. O limiar do
            comprovativo, {formatCountWord(rules.rmnaMultiple)} vezes o salário mínimo anual (cinco
            RMNA), inclui, segundo a PlanAPP, a larga maioria dos rendimentos dos agregados
            portugueses: «baixo rendimento» é o nome da lei, não um retrato de pobreza, e não ter
            pedido o comprovativo não quer dizer estar acima do limiar (o pedido dependia de o
            senhorio iniciar a transição).
          </li>
          <li>
            <strong>As regras legais.</strong> As proteções (artigos 35.º e 36.º do NRAU) e a
            atualização das rendas pelo coeficiente foram lidas no texto dos artigos e das suas
            versões (NRAU, Código Civil e {rules.noTransitionLaw}, compilação da Procuradoria-Geral
            Distrital de Lisboa usada na <Link href="/publicacoes/lei-das-rendas">parte 1</Link>).
            Até {rules.noTransitionYear}, com o comprovativo de baixo rendimento, o contrato ficava
            num período de transição de {transition5!.years} anos ({transition5!.law}), depois{' '}
            {transition8!.years} ({transition8!.law}) e depois {transition10!.years} (
            {transition10!.law}), em que, depois de uma primeira atualização, a renda ficava nesse
            valor, e no fim do qual o senhorio podia promover a passagem ao NRAU; os inquilinos com{' '}
            {rules.protectedAge} ou mais anos ou com deficiência só passavam por acordo. Desde a{' '}
            {rules.noTransitionLaw}, nos dois casos, o contrato não transita para o NRAU, e a lei
            diz que estas rendas podem ser atualizadas pelo coeficiente anual; a iniciativa é do
            senhorio. O que acontece na passagem ao regime novo (renda proposta pelo senhorio; sem
            acordo, prazo de {formatCountWord(rules.fixedTermYears)} anos ou fim do contrato com
            indemnização) segue a descrição da PlanAPP (p. 7) do regime de {rules.proofFromYear}.
          </li>
          <li>
            <strong>Outros limites.</strong> «Até {cutoffYear}» não é exatamente «antes do RAU»: o
            Regime do Arrendamento Urbano ({rau.decree}) só se aplica aos contratos celebrados
            depois de entrar em vigor, e a compensação aos senhorios fala em contratos anteriores a{' '}
            {rau.compensationCutoff}; a época «{f.periodsUpTo1990.y2021[1]}» inclui os de novembro e
            dezembro de {cutoffYear}, o que sobrestima um pouco. Só contam casas que são residência
            habitual: ficam de fora as outras casas arrendadas e os arrendamentos não habitacionais.
            A época e a renda são respostas dos agregados, sem verificação administrativa. A
            distribuição da renda inclui os contratos com senhorio público ou sem fins lucrativos,
            porque o quadro do INE não separa o senhorio.
          </li>
          <li>
            <strong>O que fica de fora.</strong> Os Censos 2001, que dariam um terceiro ponto à
            série (fica para outra vez, por simplicidade). Estimativas da imprensa sobre quantos
            contratos existem hoje, sem fonte identificada. Os pedidos de compensação dos senhorios
            ao IHRU, que medem senhorios e não contratos. Os cenários de custo da compensação do
            estudo da PlanAPP.
          </li>
          <li>
            <strong>A D. Amélia.</strong> É inventada, como nas partes 1 e 2. Não lhe atribuímos uma
            renda: a média de {formatDecimal(f.averageRent, 2)} euros é do grupo dos{' '}
            {int(f.rabcPrivate)} que pediram o comprovativo.
          </li>
          <li>
            <strong>Código e dados.</strong> O script scripts/build-lei-das-rendas-antigas.py
            descarrega os indicadores do INE, confere as somas (escalões e épocas contra os totais;{' '}
            {int(f.count2021)} contra a PlanAPP; {int(f.count2021)} − {int(f.publicOrNonprofit)} ={' '}
            {int(f.privateLandlord)}) e escreve os CSV do separador Dados, com a fonte em cada
            linha. Os valores da PlanAPP estão transcritos no script, com a página. Este artigo não
            é aconselhamento jurídico.
          </li>
        </ul>
      </section>
    </div>
  )
}

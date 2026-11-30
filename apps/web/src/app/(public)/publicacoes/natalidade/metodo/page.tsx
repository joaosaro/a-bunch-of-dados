import { formatDate, formatDecimal, formatInteger } from '@/lib/format'
import { round } from '@/lib/natalidade/natalidade'
import { articleTabMetadata } from '@/lib/social/metadata'

import { consultedText, dates, figures, natalidadePost, revisionDay } from '../article-data'
import { tfrRevision } from '../natalidade-data'
import styles from '../../../page.module.css'

export const metadata = articleTabMetadata(natalidadePost, 'metodo')

const f = figures
const y = f.years
const int = formatInteger
const dec1 = (value: number) => formatDecimal(round(value, 1))
const dec2 = (value: number) => formatDecimal(value, 2)
const dec3 = (value: number) => formatDecimal(value, 3)
const pct1 = (value: number) => `${dec1(Math.abs(value))}%`
/** Largura, em anos, dos grupos de idade do ajuste à idade (de 15 a 49 anos: sete grupos de cinco). */
const ageGroupWidth = 5
const rev = f.revision
const revisionMonth = formatDate(dates.revision, { month: 'long', year: 'numeric' })
const computed2021 = tfrRevision.find((row) => row.year === y.transition)!.computed!

export default function NatalidadeMetodoPage() {
  return (
    <div className={styles.articleBody}>
      <section aria-labelledby="method-title" className={styles.methodBox} id="metodo">
        <h2 id="method-title">Como fizemos isto</h2>
        <ul>
          <li>
            <strong>Que números usámos.</strong> Os nascimentos, o índice sintético de fecundidade
            (ISF), as idades médias da mãe, os nascimentos por idade e por nacionalidade da mãe e a
            população feminina por idade e nacionalidade publicados pelo Eurostat (que os recebe do
            INE), consultados a {consultedText}, e o ISF publicado pelo INE, transcrito da PORDATA,
            que já inclui a revisão das estimativas de população de {revisionDay}. No texto e nos
            gráficos usamos o ISF do INE; o do Eurostat difere até {dec2(f.eurostatGap)} em alguns
            anos (por exemplo, {dec2(f.tfr.eurostat1960)} contra {dec2(f.tfr.first)} em {y.first}),
            por arredondamentos e pequenas diferenças de método. O portal do INE não respondeu na
            data de consulta; os valores do INE de antes da revisão vêm de cópias arquivadas das
            suas publicações.
          </li>
          <li>
            <strong>O que é o ISF.</strong> Para cada idade dos {f.ages.min} aos {f.ages.max} anos,
            dividem-se os nascimentos de mães dessa idade pelo número de mulheres dessa idade, e
            somam-se as {f.ages.count} taxas. O resultado é o número de filhos que uma mulher teria
            se vivesse toda a vida fértil com as taxas desse ano. Não depende de quantas mulheres há
            nem das suas idades. É um indicador de período, um retrato de um ano, e não o número de
            filhos que uma geração acaba por ter.
          </li>
          <li>
            <strong>A revisão de {revisionDay} e as três bases.</strong> Nesse dia, o INE publicou
            as estimativas de população de {y.last}, feitas a partir de dados administrativos
            cruzados, e reviu {y.transition}–{y.age} com o mesmo método. As estimativas até{' '}
            {y.transition - 1} não foram revistas. Daí três bases: definitiva (até{' '}
            {y.transition - 1}), transição ({y.transition}) e nova (desde {y.base}). Comparamos
            indicadores por mulher ou por habitante só dentro da mesma base; por isso a comparação
            principal é de {y.base} a {y.last}. A população do fim de {rev.before2024.year} subiu{' '}
            {pct1(rev.pop2024Pct)} com a revisão; o ISF desceu: {y.transition} de{' '}
            {dec2(rev.before2021.before!)} para {dec2(rev.before2021.revisedIne)}; {y.base} de{' '}
            {dec2(rev.before2022.before!)} (ou {dec2(rev.before2022.beforeAlt!)}) para{' '}
            {dec2(rev.before2022.revisedIne)}; {rev.before2023.year} de{' '}
            {dec2(rev.before2023.before!)} para {dec2(rev.before2023.revisedIne)};{' '}
            {rev.before2024.year} de {dec2(rev.before2024.before!)} para{' '}
            {dec2(rev.before2024.revisedIne)}. Os nascimentos não foram revistos. O Eurostat mantém{' '}
            {dec2(rev.before2021.eurostat!)} em {y.transition} e marca quebra de série em {y.base}.
            O {dec2(rev.before2021.revisedIne)} do INE para {y.transition} não é reprodutível com os
            dados do Eurostat (o nosso cálculo dá {dec3(computed2021)}), por isso não usamos{' '}
            {y.transition} como base de comparação. O valor de {y.base} antes da revisão não foi
            confirmado numa publicação primária.
          </li>
          <li>
            <strong>De onde vem a variação dos nascimentos.</strong> Escrevemos os nascimentos de
            cada ano como mulheres de {f.ages.min} a {f.ages.max} anos × estrutura etária × taxas de
            fecundidade por idade, e repartimos a variação entre dois anos pelos três fatores, idade
            a idade (método de Das Gupta, simétrico). Contámos os nascimentos de mães com menos de{' '}
            {f.ages.min} anos nos {f.ages.min} e os de mães com {f.ages.max + 1} ou mais nos{' '}
            {f.ages.max}, e repartimos os de idade desconhecida. Antes de {y.nineties} não há
            nascimentos por idade da mãe: reconstruímos os nascimentos como a soma de mulheres ×
            taxas por idade do Eurostat (em {f.rebuilt.year}, {int(f.rebuilt.rebuilt)} contra{' '}
            {int(f.rebuilt.observed)} observados). Os efeitos são uma conta, não causas; com outros
            métodos, a partilha muda umas centenas de nascimentos. O efeito «taxas» inclui o
            adiamento. Nos períodos que atravessam a quebra de série, o efeito «mulheres» inclui
            mudança de método: esses períodos só aparecem na tabela dos Dados.
          </li>
          <li>
            <strong>Mulheres em idade fértil.</strong> Mulheres de {f.ages.min} a {f.ages.max} anos
            a 1 de janeiro (Eurostat, demo_pjan e migr_pop1ctz); nos cálculos por ano, a média de 1
            de janeiro desse ano e do seguinte. Estrangeiras = total menos as de nacionalidade
            portuguesa (inclui apátridas e nacionalidade desconhecida).
          </li>
          <li>
            <strong>{y.last}.</strong> O Eurostat ainda não tem nascimentos por idade nem população
            por idade a 1 de janeiro de {y.last + 1}. Por isso, as contas por idade acabam em{' '}
            {y.age}. Para {y.last} só há os nascimentos, o ISF do INE (sem estado indicado) e as
            mulheres de {f.ages.min} a {f.ages.max} anos a 1 de janeiro de {y.last}.
          </li>
          <li>
            <strong>Nacionalidade e naturalidade.</strong> «Mãe estrangeira» é a nacionalidade da
            mãe ({pct1(f.mothers.last.motherForeignShare)} dos nascimentos em {y.age}); «mãe nascida
            no estrangeiro» é o país de nascimento ({pct1(f.mothers.last.motherBornAbroadShare!)}).
            Muitas mães nascidas no estrangeiro são portuguesas. As naturalizações mudam a contagem
            por nacionalidade de um ano para o outro. Nem o INE nem o Eurostat publicam o ISF por
            nacionalidade ou por naturalidade; este artigo não calcula nem usa um ISF por
            nacionalidade. A vista «Comparação» do último gráfico é outra conta (ver a seguir).
          </li>
          <li>
            <strong>Bebés e mulheres, por nacionalidade (vista «Comparação»).</strong> A relação é a
            parte dos bebés com mãe de nacionalidade estrangeira a dividir pela parte das
            estrangeiras nas mulheres de {f.ages.min} a {f.ages.max} anos (média de 1 de janeiro
            desse ano e do seguinte). Não está ajustada à idade, e as estrangeiras concentram-se nas
            idades em que nascem mais bebés. O ajuste à idade é uma estimativa nossa: comparamos os
            bebés de mães estrangeiras com os que teriam nascido se essas mulheres tivessem as taxas
            de fecundidade das portuguesas, por grupos de {ageGroupWidth} anos de idade
            (padronização indireta; menos de {f.ages.min} anos contam nos {f.ages.min}–
            {f.ages.min + ageGroupWidth - 1} e {f.ages.max + 1} ou mais nos{' '}
            {f.ages.max - ageGroupWidth + 1}–{f.ages.max}), com os dados do Eurostat (demo_faczc e
            migr_pop1ctz). O resultado é sensível às naturalizações (uma mulher naturalizada passa a
            contar como portuguesa) e às estimativas da população estrangeira da série nova. Só se
            compara dentro de cada série; {y.transition} mistura as duas.
          </li>
          <li>
            <strong>Adiamento.</strong> Quando a idade da maternidade sobe, o ISF de cada ano fica
            abaixo da fecundidade final das gerações (o chamado efeito de calendário). Entre{' '}
            {f.postponement.from} e {f.postponement.to}, a idade ao 1.º filho subiu cerca de{' '}
            {dec1(f.postponement.perYear)} anos por ano. Desde {y.stableAge} está estável (
            {dec1(f.firstChildAge.range[0])}–{dec1(f.firstChildAge.range[1])}), por isso este efeito
            não explica a descida recente. Não calculámos um ISF ajustado ao calendário.
          </li>
          <li>
            <strong>O que os dados não permitem dizer.</strong> Porque é que as taxas desceram (nada
            aqui demonstra causas); se o ISF de {y.last} é o início de uma recuperação; quanto da
            diferença entre o ISF de {y.preCovid} e o de {y.last} é real; quantos filhos as gerações
            vão ter no fim da vida; quantos filhos têm, ao certo, as mulheres estrangeiras face às
            portuguesas (não há ISF por nacionalidade); que parte da revisão de {revisionMonth} são
            imigrantes; e se a queda dos nascimentos de mães portuguesas é menos fecundidade, menos
            mulheres portuguesas ou naturalizações.
          </li>
          <li>
            <strong>Código.</strong> O script <code>scripts/build-natalidade.py</code> descarrega os
            dados do Eurostat, faz as contas e escreve os CSV do separador Dados, com a fonte em
            cada linha.
          </li>
        </ul>
      </section>
    </div>
  )
}

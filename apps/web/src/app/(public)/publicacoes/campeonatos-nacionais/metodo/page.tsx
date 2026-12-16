import { formatCountWord, formatList, formatRate } from '@/lib/format'
import { articleTabMetadata } from '@/lib/social/metadata'

import styles from '../../../page.module.css'
import {
  championshipsPost,
  consultedText,
  eraRules,
  figures,
  exceptions,
  extraTests,
  openArrivals,
  rulerRules,
  withChange,
} from '../article-data'

export const metadata = articleTabMetadata(championshipsPost, 'metodo')

const f = figures
const { porto } = f.eras
/** A era do FC Porto só com o primeiro passo da regra. */
const core = porto.core!
/** As regras testadas além da nossa: as da régua do artigo e as que só estão na tabela de Dados. */
const onRuler = rulerRules.filter((rule) => rule.minTitles !== f.rule.minTitles)
const tableOnly = eraRules
  .filter((rule) => rule.window !== f.rule.window)
  .sort((a, b) => a.window - b.window || a.minTitles - b.minTitles)
/** «duas»: as épocas que contam depois de um treinador sair. */
const extra = formatCountWord(f.coachExtra, { feminine: true })
const marked = withChange.length + exceptions.length + openArrivals.length
const { first, middle, window: anyWindow, belenenses, clubs } = f.gap
/** Os valores da grossura nas épocas finas das eras: 4 e 5. */
const thin = [...new Set(f.thickness.thinEra.map((row) => row.titles))].sort((a, b) => a - b)

export default function CampeonatosNacionaisMetodoPage() {
  return (
    <div className={styles.articleBody}>
      <section aria-labelledby="method-title" className={styles.methodBox} id="metodo">
        <h2 id="method-title">Como fizemos isto</h2>
        <ul>
          <li>
            <strong>O que conta.</strong> Os {f.seasons} campeonatos oficialmente reconhecidos, de{' '}
            {f.first} a {f.last}. A lista é da RSSSF e é igual, época a época, à do zerozero e à de
            A Bola; os totais dos três grandes coincidem com os da Liga Portugal. O site da FPF não
            nos deixou confirmar a lista diretamente. As provas de 1934 a 1938 eram experimentais,
            mas a contagem oficial inclui-as. O Campeonato de Portugal (1922–1938), a eliminar, fica
            de fora: em junho de 2022, a Assembleia Geral da FPF não aprovou nenhuma das propostas
            para mudar a contagem.
          </li>
          <li>
            <strong>Uma era.</strong> São dois passos, iguais para todos os clubes. Primeiro,
            procurámos todos os conjuntos de {f.rule.window} épocas seguidas em que um clube ganhou
            pelo menos {f.rule.minTitles} títulos, juntámos os que se tocam e cortámos as pontas no
            primeiro e no último título do clube. Depois, alargámos cada era a títulos vizinhos do
            mesmo clube se a percentagem de títulos, arredondada às unidades, não baixasse, e
            ficámos com a extensão mais comprida. O resto são períodos sem dono.
          </li>
          <li>
            <strong>O segundo passo.</strong> Nasceu do caso do FC Porto, por decisão do editor. Com
            o primeiro, a era ia de {core.from} a {core.to}: {core.titles} títulos em {core.seasons}{' '}
            épocas, {formatRate(core.titles / core.seasons)}. Com o segundo, começa em {porto.from}:{' '}
            {porto.ownTitles} em {porto.seasons}, {formatRate(porto.ownTitles / porto.seasons)}.
            Depende do arredondamento: com uma casa decimal, a percentagem já baixa e a era não se
            alargava. Nas eras do Sporting e do Benfica, qualquer extensão faz baixar a percentagem
            arredondada.
          </li>
          <li>
            <strong>Outras regras.</strong> A nossa é uma escolha; testámos outras{' '}
            {formatCountWord(eraRules.length - 1)}, com os mesmos dois passos. O segundo só volta a
            mudar alguma coisa com 5 em 10, outra vez na era do FC Porto.{' '}
            {formatCountWord(onRuler.length, { feminine: true, capitalize: true })} estão na régua
            do artigo ({formatList(onRuler.map((rule) => String(rule.minTitles)))} títulos em{' '}
            {f.rule.window} épocas); as outras {formatCountWord(tableOnly.length)} (
            {tableOnly.map((rule) => rule.key.replace('-', ' em ')).join(', ')}) estão só na tabela
            «Outras regras» do separador Dados. As pontas da série estão cortadas: antes de{' '}
            {f.first} não há campeonato e o período atual pode ainda vir a fazer parte de uma era.
          </li>
          <li>
            <strong>A grossura da cobra.</strong> Para cada época, contámos os títulos do clube mais
            ganhador em {f.arrivalSpan} épocas: as cinco anteriores, a própria e as quatro
            seguintes. Nas pontas da lista, contam as primeiras ou as últimas {f.arrivalSpan}. O
            valor vai de {f.thickness.lowest} a {f.thickness.highest}. No desenho, cada época leva
            também um pouco das vizinhas, para o corpo não ter degraus: por isso dá uma ideia, não
            um valor exato, que está no separador Dados. Não é a regra das eras: em{' '}
            {formatList(f.thickness.thickOwnerless.map((row) => row.season))}, sem dono, o Benfica
            tinha {f.thickness.before.titles} títulos, mais do que os {thin.join(' ou ')} do clube
            mais ganhador em algumas épocas no início ou no fim das eras do Sporting e do FC Porto.
          </li>
          <li>
            <strong>Tri, tetra e penta.</strong> Três, quatro e cinco títulos seguidos do mesmo
            clube. Na série mais longa de campeões sempre diferentes, contamos só as épocas em que o
            campeão mudou. Quem conta também a primeira, 2016/17, em que o Benfica repetiu, chega a
            oito.
          </li>
          <li>
            <strong>As chegadas.</strong> Entra quem está ligado a uma mudança concreta no clube,
            com fonte, e cujo clube passou a ganhar uma parte maior dos campeonatos do que nas{' '}
            {f.arrivalSpan} épocas antes. Há uma exceção, por decisão do editor: Jorge Jesus, no
            Benfica, para quem não encontrámos uma mudança concreta documentada. Escolher só quem
            subiu faz parte da regra: por isso a tabela «Chegadas» do separador Dados tem também
            outros treinadores, para comparar. As setas da cobra apontam para a data da chegada, que
            pode ser a meio da época anterior à primeira contada; quando só sabemos o ano, apontam
            para o início da primeira época contada.
          </li>
          <li>
            <strong>Que épocas contam.</strong> A primeira é a do primeiro campeonato que começou já
            com a pessoa no cargo. Para um presidente, conta o mandato todo, incluindo a época da
            saída. Para um treinador, conta a passagem, incluindo a época da saída, e mais {extra}{' '}
            épocas. Um regresso que comece nessas {extra} épocas, ou logo a seguir, junta-se à mesma
            passagem: é o caso de Pedroto, que voltou em 1982. Contam todos os campeonatos do clube,
            com qualquer treinador. Como as contas têm durações diferentes, comparámos partes, e não
            totais.
          </li>
          <li>
            <strong>As {extra} épocas a mais.</strong> São escolha nossa, para incluir o que um
            treinador deixa: os {formatCountWord(f.arrivals.jesus.wonWith![1]!.seasons.length)}{' '}
            campeonatos do Benfica logo a seguir à saída de Jesus são o exemplo. Refizemos a conta
            com 0, 1 e 3. Nenhuma das {formatCountWord(marked)} contas muda de sentido. Mudam{' '}
            {formatCountWord(extraTests.sensitive.length)} das comparações: sem épocas a mais,
            Quique Flores fica em {extraTests.flores.without.titles} em{' '}
            {extraTests.flores.without.seasons}; com três, Stessl deixa de descer e Jesus no
            Sporting passa a subir, cada um com um título de outro treinador.
          </li>
          <li>
            <strong>Quão sólidas são.</strong> As subidas com Bogalho e Vieira de Brito são as mais
            frágeis: um título a menos invertia-as. Com poucas épocas, um só campeonato muda muito a
            percentagem. Para Ribeiro Ferreira, Vieira de Brito, Guttmann e Pedroto, a mudança no
            clube tem menos confirmação independente: às vezes, só um jornal ou o próprio clube. Em
            Varandas, a fonte principal da renovação da Academia é o próprio.
          </li>
          <li>
            <strong>Os três grandes contra os outros.</strong> Todos os jogos de campeonato de
            Benfica, FC Porto e Sporting contra os restantes clubes, sem os jogos entre os três. Um
            empate conta como jogo não ganho. No último período, a subida só começa na segunda
            época: em {f.gap.firstOfLast.season}, a primeira, ainda foram{' '}
            {formatRate(f.gap.firstOfLast.wonShare)}. A percentagem de cada período é o total de
            vitórias a dividir pelo total de jogos. Os resultados vêm das tabelas da RSSSF até
            1993/94 e do football-data.co.uk desde 1994/95. Cada tabela da RSSSF foi conferida com a
            classificação final da época; de 1994/95 a 2004/05, as duas fontes coincidem. Os
            períodos são os da cobra, mas a conclusão não depende deles: em {anyWindow.seasons}{' '}
            épocas seguidas, quaisquer que sejam, de {middle.from} a {middle.to}, os três grandes
            nunca passaram de {formatRate(anyWindow.middle)}; nas últimas {anyWindow.seasons},
            ganharam {formatRate(anyWindow.last)}. Época a época, há exceções: {middle.above.length}{' '}
            das {middle.seasons} desse tempo ficaram acima do período atual (
            {formatList(middle.above)}
            ).
          </li>
          <li>
            <strong>Os primeiros campeonatos.</strong> O campeonato teve entre {clubs.fewest} e{' '}
            {clubs.most} clubes; de {first.from} a {first.to}, só {first.fewestClubs} a{' '}
            {first.mostClubs}, e por isso poucos jogos ({first.games}). Os três grandes são os
            mesmos em todas as épocas, mas nessa altura o Belenenses ficava muitas vezes à frente de
            um deles. Sem contar os jogos contra ele, a parte dos três nesse período sobe para{' '}
            {formatRate(belenenses.wonShare)}.
          </li>
          <li>
            <strong>O que não dizemos.</strong> Que uma pessoa causou uma era, nem porque aumentou a
            distância para os outros clubes.
          </li>
          <li>
            <strong>Código:</strong> <code>scripts/build-campeonatos-nacionais.py</code>. Fontes
            consultadas a {consultedText}.
          </li>
        </ul>
      </section>
    </div>
  )
}

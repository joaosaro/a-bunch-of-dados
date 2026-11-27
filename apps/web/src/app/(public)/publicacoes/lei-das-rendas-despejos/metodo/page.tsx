import { bandLabel, round } from '@/lib/evictions/evictions'
import { formatDecimal, formatInteger, formatList, formatPct } from '@/lib/format'
import { articleTabMetadata } from '@/lib/social/metadata'

import { courtSeriesBreak, evictionsPost, figures, pressClaims } from '../article-data'
import { durationPercentiles, lastFullYear } from '../evictions-data'
import styles from '../../../page.module.css'

export const metadata = articleTabMetadata(evictionsPost, 'metodo')

const f = figures
const y = lastFullYear
const int = formatInteger
const dec = (value: number, digits = 1) => formatDecimal(round(value, digits), digits)
const pct = (value: number) => `${int(round(Math.abs(value), 0))}%`
/** Anos com menos processos do que isto ficam de fora dos escalões (parâmetro do script). */
const minCases = 30

export default function DespejosMetodoPage() {
  const gaps = durationPercentiles
    .filter((row) => row.meanFromBands !== null && row.meanOfficial !== null)
    .map((row) => ({
      species: row.species,
      year: row.year,
      gap: round(row.meanFromBands! - row.meanOfficial!, 1),
    }))
  const common = gaps.filter((row) => row.species === 'acoes_declarativas_comuns')
  const commonLow = common.reduce((best, row) => (row.gap < best.gap ? row : best))
  const commonHigh = common.reduce((best, row) => (row.gap > best.gap ? row : best))
  const medianShift = durationPercentiles.reduce(
    (best, row) =>
      row.p50Max - row.p50Min > best.shift
        ? { shift: round(row.p50Max - row.p50Min, 1), year: row.year }
        : best,
    { shift: 0, year: 0 },
  )
  const widths = [
    ...new Set(f.bandEdgesMonths.map((edge, index) => edge - (f.bandEdgesMonths[index - 1] ?? 0))),
  ]
  const pandemicP90 = f.bna(f.bandYears.pandemic)
  const [coverageMin, coverageMax] = f.bandCoverage
  const dgajYears = f.dgaj.map((row) => row.year)
  const pordataSameYears = dgajYears.map(f.courtAt)

  return (
    <div className={styles.articleBody}>
      <section aria-labelledby="method-title" className={styles.methodBox} id="metodo">
        <h2 id="method-title">Como fizemos isto</h2>
        <ul>
          <li>
            <strong>Quantas ações de despejo há nos tribunais.</strong> Somámos os quatro trimestres
            dos dados abertos da Direção-Geral da Política de Justiça (DGPJ), «Processos cíveis
            findos nos tribunais judiciais de 1.ª instância». Contam como ações de despejo os
            objetos «Despejo habitação», «Despejo comércio», «Despejo profissão liberal», «Despejo
            de prédio rústico» e «Outro ou N.E. – despejo prédio urbano», nas espécies comum e DL
            108/2006. Fica de fora «Outro ou N.E. – contrato de arrendamento». A DGPJ não publica
            células com 1 ou 2 processos (segredo estatístico); por isso, em alguns anos, damos um
            intervalo. Os dados abertos não têm entradas, pendentes nem duração por tipo de ação:
            esses números só existem pelo Ministério da Justiça, na imprensa.
          </li>
          <li>
            <strong>Quebras de série.</strong> Em {courtSeriesBreak}, a DGPJ passou a recolher os
            dados pelo sistema informático dos tribunais (Citius). Antes de 2003 não há divisão por
            motivo; em 2003–2006 aparece uma divisão por habitação e comércio. A comparação entre{' '}
            {courtSeriesBreak - 1} e {y} atravessa a quebra: a ordem de grandeza (cerca de{' '}
            {int(f.courtEndedBeforeBreak)} contra {int(f.courtEnded2025About)}) é robusta, o número
            exato não. A DGAJ excluiu 2014 e 2015 das suas médias pelos problemas do Citius na
            reorganização dos tribunais de 2014; a média de 2014 na série da PORDATA deve ser lida
            com cuidado.
          </li>
          <li>
            <strong>Quanto tempo demora em tribunal.</strong> A DGPJ publica a duração média das
            ações de despejo (via PORDATA, 1993–{y - 1}; {y} pelo Ministério da Justiça à CNN
            Portugal). Mede da entrada do processo à decisão final na 1.ª instância,
            independentemente de haver recurso, e conta o tempo em tribunais para onde o processo
            foi redistribuído. Não inclui a execução, ou seja, a entrega da casa. O Ministério da
            Justiça deu à CNN Portugal o valor de {y} como «tempo médio entre o início e o termo do
            processo», sem repetir a definição; supomos que é a mesma. Os valores vêm em meses
            inteiros. Um relatório da DGAJ de 2018, com outra extração do Citius e uma lista de
            objetos mais curta (sem comércio nem prédios rústicos), dá médias mais baixas para os
            mesmos anos ({formatList(f.dgaj.map((row) => dec(row.months)))} meses em{' '}
            {formatList(dgajYears.map(String))}, contra {formatList(pordataSameYears.map(String))}{' '}
            na PORDATA). Não sabemos qual das duas está mais perto da realidade; usamos a série
            oficial e longa e mostramos a outra no gráfico. Foi com essa extração que a DGAJ
            comparou o balcão com os tribunais em 2016 e 2017 (
            {formatDecimal(f.dgajCompare[2016].counter)} e{' '}
            {formatDecimal(f.dgajCompare[2017].counter, 2)} meses até ao título, contra{' '}
            {formatDecimal(f.dgajCompare[2016].court, 2)} e{' '}
            {formatDecimal(f.dgajCompare[2017].court, 2)} até à decisão), avisando que não conseguiu
            separar os casos com contestação nem saber quando a casa foi entregue.
          </li>
          <li>
            <strong>O balcão.</strong> Não há dados abertos do Balcão Nacional do Arrendamento (BNA)
            nem do Balcão do Arrendatário e do Senhorio (BAS). Para 2014–2017 usámos o relatório da
            DGAJ de junho de 2018, com dados do IGFEJ que a própria DGAJ diz não estarem
            consolidados. Para 2019–2026 usámos valores do Ministério da Justiça, da DGAJ e do IGFEJ
            publicados pelo Público, pelo Jornal de Negócios, pelo DN e pela CNN Portugal. Faltam{' '}
            {formatList(f.missingRequestYears.map(String))}.
          </li>
          <li>
            <strong>Média e mediana.</strong> Todos os tempos publicados pelas fontes oficiais que
            encontrámos são médias. A mediana é o valor que deixa metade dos processos abaixo e
            metade acima; quando há uma cauda de processos muito longos, a média fica acima da
            mediana. A DGPJ publica escalões de duração por espécie de processo, não por tipo de
            ação. Por isso há escalões para a fase judicial do procedimento especial de despejo e
            para o conjunto das ações declarativas comuns (onde estão as ações de despejo,
            misturadas com todas as outras), mas não para as ações de despejo nem para o balcão.
          </li>
          <li>
            <strong>Como lemos os escalões.</strong> Somámos os quatro trimestres de processos
            findos por escalão (até 3 meses, 3 a 6, 6 a 12, 1 a 2 anos, 2 a 5, 5 a 8, mais de 8). No
            texto e nos gráficos usamos só o que sai diretamente daí: a percentagem de processos em
            cada escalão e o escalão onde cai a mediana. As células não publicadas (1 ou 2
            processos) contam 1,5. Deixámos de fora os anos com menos de {minCases} processos.
          </li>
          <li>
            <strong>Os percentis aproximados (só na tabela).</strong> Supondo que, dentro de cada
            escalão, os processos se espalham por igual (interpolação linear), lemos o ponto onde a
            contagem acumulada chega a 10%, 25%, 50%, 75% e 90%. Se um percentil cai no último
            escalão, fica em branco. Com 1 ou com 2 nas células não publicadas, a mediana muda no
            máximo {formatDecimal(medianShift.shift)} meses ({medianShift.year}) e quase sempre
            nada. Os escalões têm {formatList(widths.map(String))} meses de largura, por isso estes
            valores são aproximados: um percentil 90 de «{formatDecimal(pandemicP90.p90 ?? 0)}{' '}
            meses» quer dizer só «{bandLabel(pandemicP90.p90Band)}».
          </li>
          <li>
            <strong>A conferência contra a média oficial.</strong> Com o mesmo pressuposto,
            calculámos a média pelos pontos médios dos escalões e comparámo-la com a média oficial
            da DGPJ. A nossa fica entre {formatDecimal(f.methodGap.bna_acao[0])} e{' '}
            {formatDecimal(f.methodGap.bna_acao[1])} meses acima na fase judicial do BNA (2014–{y}),{' '}
            {formatDecimal(f.methodGap.bas_acao[0])} e{' '}
            {formatDecimal(f.methodGap.bas_autorizacao[0])} acima no BAS ({y}) e, nas ações comuns,
            entre {formatDecimal(Math.abs(commonLow.gap))} meses abaixo ({commonLow.year}) e{' '}
            {formatDecimal(commonHigh.gap)} acima ({commonHigh.year}); os desvios negativos vêm
            provavelmente do último escalão, aberto (contámos {f.bandEdgesMonths.at(-1)} meses), e
            em {commonLow.year} também pode pesar a cobertura baixa dos escalões nas ações comuns. A
            média é sensível sobretudo à cauda; para a mediana, o teste que conta é o das categorias
            com quase tudo em «até 3 meses»: nas autorizações de entrada do BAS em {y} (
            {pct(f.basAuthorization.shareUpTo3Months)} em 3 meses ou menos), a média oficial é de{' '}
            {formatDecimal(f.basAuthorization.meanOfficial ?? 0)} meses e a nossa mediana dá{' '}
            {formatDecimal(f.basAuthorization.p50 ?? 0)}; na fase judicial do BAS,{' '}
            {formatDecimal(f.basAction.p50 ?? 0)} contra{' '}
            {formatDecimal(f.basAction.meanOfficial ?? 0)}. Dentro desse escalão, os processos
            concentram-se no início, e as nossas medianas estão provavelmente acima das reais.
          </li>
          <li>
            <strong>Quantos processos têm escalão.</strong> Os escalões contam menos processos do
            que os findos do movimento processual: entre {pct(coverageMin)} (2014) e{' '}
            {pct(coverageMax)} na fase judicial do BNA. A diferença dispara no 3.º trimestre de
            2014, o da reorganização dos tribunais. A DGPJ não explica a diferença; a hipótese mais
            provável é que o movimento conte como findos os processos que passam de um tribunal para
            outro. As percentagens valem para os processos com escalão.
          </li>
          <li>
            <strong>Processos findos, não entrados.</strong> Todas as durações (médias e escalões)
            são de processos que acabaram em cada ano. Num ano com poucas entradas ou com entregas
            suspensas, como 2020 e 2021, os que acabam são sobretudo os mais antigos. Em {y}, a
            categoria antiga (BNA) só tem processos residuais, porque os novos passaram para o BAS;
            e o BAS só tem volume desde {y}, por isso os seus processos mais longos ainda não
            tiveram tempo de acabar.
          </li>
          <li>
            <strong>Fase judicial ≠ despejo completo.</strong> Os escalões da fase judicial contam
            da entrada em tribunal até ao fim, só para os processos de ação especial que o balcão
            manda a um juiz (oposições e incidentes): em 2014–2017, {pct(f.oppositionRange[0])} a{' '}
            {pct(f.oppositionRange[1])} dos pedidos tiveram oposição e, com os incidentes, entraram
            em tribunal processos de ação especial em número igual a {pct(f.courtActionRange[0])} a{' '}
            {pct(f.courtActionRange[1])} dos pedidos; em {y}, {pct(f.courtAction2025Share)} dos
            pedidos do ano, mas não são a mesma coorte. Fora destes processos, o BNA tinha outros em
            tribunal, como autorizações de entrada na casa e diferimentos (
            {pct(f.otherProceduresRange[0])} a {pct(f.otherProceduresRange[1])} dos pedidos em
            2014–2017; com a ação especial, {pct(f.allCourtEntriesRange[0])} a{' '}
            {pct(f.allCourtEntriesRange[1])}), que não entram nestes escalões. Com o BAS, todos os
            casos sem oposição vão a um juiz, que decide a entrada na casa; no BNA, isso só
            acontecia se o inquilino não saísse de livre vontade. Não incluem o tempo no balcão
            antes nem a entrega da casa depois.
          </li>
          <li>
            <strong>Escala.</strong> Dividimos os pedidos, as desocupações e as ações de despejo de
            habitação findas em {y} pelos {int(f.rented)} alojamentos de residência habitual
            arrendados ou subarrendados dos Censos 2021 (INE). O denominador é de 2021 e conta
            casas, não contratos; os pedidos no balcão incluem arrendamentos não habitacionais
            (cerca de um quarto em 2014–2017, entre {formatPct(f.nonHousingShare[0])} e{' '}
            {formatPct(f.nonHousingShare[1])}). Uma fonte secundária dá{' '}
            {formatDecimal(f.atContracts / 1_000_000)} milhões de contratos registados nas Finanças;
            não o usámos.
          </li>
          <li>
            <strong>O que não se pode dizer.</strong> Quanto tempo demora, de facto, até à entrega
            da casa: a média em tribunal acaba na sentença, a do BNA em 2014–2017 acaba no título, e
            só os {f.counterDays} dias do IGFEJ incluem a desocupação, misturada com outros finais.
            Quantos despejos se concretizam: o balcão nem sempre recebe a comunicação da entrega.
            Que as leis ou a pandemia causaram as subidas e descidas: coincidem no tempo com a
            reorganização dos tribunais de 2014, com as leis de 2017 e 2019 e com a pandemia, mas os
            dados não isolam nenhum efeito. O arrendamento informal, que as associações de
            inquilinos dizem ficar de fora.
          </li>
          <li>
            <strong>Fontes que não batem certo.</strong> 2019: {int(f.requests(2019))} ou{' '}
            {int(f.requestsAlt(2019))} pedidos no balcão e {int(f.titles(2019))} ou{' '}
            {int(f.titlesAlt(2019))} títulos. 2023: a fonte fala em mais {pressClaims.dnRisePct}% de
            pedidos face a 2022, mas os {int(f.requests(2022))} de 2022 dão mais{' '}
            {formatDecimal(f.requests2023vs2022)}% (as extrações não são a mesma). {y}:{' '}
            {int(f.requests(y))} pedidos (DN) ou {int(f.requestsAlt(y))} (Público, via idealista), e{' '}
            {int(f.vacated(y))} desocupações (DN) ou {int(f.titlesAlt(y))} títulos (idealista).
            Recusados: a DGAJ chama-lhes «recusados definitivamente» no quadro e «primeira e segunda
            recusa» no texto, e não diz se um pedido corrigido e reapresentado conta duas vezes nos
            entrados. Motivos de 2023: categoria mais larga, não comparável. Usamos o DN, que tem a
            série 2024–{y} completa. Ações findas em tribunal em {y}: {int(f.courtEndedMj)} segundo
            o Ministério da Justiça, {int(f.courtEnded2025[0])} a {int(f.courtEnded2025[1])} nos
            dados abertos ({formatDecimal(f.courtEndedMjGap)}% de diferença, sem explicação
            publicada). O «{pressClaims.dnThousandsPerYear} mil despejos por ano» do DN soma
            «comunicações» e «termos» de desocupação desde 2013: não são despejos concretizados e
            não o usamos. Os {f.counterDays} dias do IGFEJ e os {f.counterDaysExpresso} dias que o
            Expresso noticiou (citado pela ComparaJá) são provavelmente o mesmo levantamento.
          </li>
          <li>
            <strong>Código e dados.</strong> O script scripts/build-lei-das-rendas-despejos.py, no
            repositório do site, descarrega os dados abertos, faz todas as contas e escreve os CSV
            do separador Dados, com a fonte em cada linha. Os desvios da conferência e os valores
            que o texto cita são verificados por testes automáticos contra esses CSV. Este artigo
            não é aconselhamento jurídico.
          </li>
        </ul>
      </section>
    </div>
  )
}

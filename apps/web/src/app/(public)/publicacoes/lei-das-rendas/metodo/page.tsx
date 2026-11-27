import { isEvictionProcedure } from '@/lib/rentlaw/rentlaw'
import { formatNumber, formatCountWord, formatInteger } from '@/lib/format'
import { articleTabMetadata } from '@/lib/social/metadata'

import {
  churn,
  lei79,
  mechanismStatus,
  proposalStatus,
  rentFigures,
  rentLawPost,
  sensitivity,
  survival,
} from '../article-data'
import {
  cristasArticles,
  cristasMethod,
  mechanisms,
  realRentBase,
  realRentFrom,
} from '../rent-law-data'
import styles from '../../../page.module.css'

const rules = (value = 0) => formatCountWord(value, { feminine: true })
const percent = (value: number, digits = 0) =>
  `${formatNumber(value * 100, { minimumFractionDigits: digits, maximumFractionDigits: digits })}%`

export const metadata = articleTabMetadata(rentLawPost, 'metodo')

export default function LeiDasRendasMetodoPage() {
  const withoutPgdl = cristasArticles.filter((row) => !row.pgdlHas2012)
  const withPgdl = cristasArticles.length - withoutPgdl.length
  const withoutPgdlEviction = withoutPgdl.filter(isEvictionProcedure).length
  const { officialVsPgdl, similar, muchChangedBelow, changedBelow } = cristasMethod
  const changersOf79 = survival.firstChangers.find((row) => row.diploma === lei79)?.count ?? 0
  const flat = rentFigures.flatRun

  return (
    <div className={styles.articleBody}>
      <section aria-labelledby="method-title" className={styles.methodBox} id="metodo">
        <h2 id="method-title">Como fizemos isto</h2>
        <ul>
          <li>
            <strong>Todas as versões de cada artigo.</strong> A Procuradoria-Geral Distrital de
            Lisboa (PGDL) publica o texto consolidado de cada lei e, para cada artigo, a lista dos
            diplomas que o alteraram e o texto de cada versão anterior. Descarregámos assim os
            artigos 1022.º a 1120.º do Código Civil (locação e arrendamento urbano), as 11 versões
            do Regime do Arrendamento Urbano de 1990 (RAU), o Novo Regime do Arrendamento Urbano
            (NRAU, Lei n.º 6/2006), a Lei n.º 56/2023 (Mais Habitação) e o regime das obras em
            prédios arrendados (Decreto-Lei n.º 157/2006). Ao todo,{' '}
            {formatInteger(cristasMethod.articlesDownloaded)} artigos e todas as suas versões. O
            script está no repositório do site (scripts/fetch-legislacao-arrendamento.py) e o texto
            completo em data/lei-das-rendas/artigos.json.
          </li>
          <li>
            <strong>Não é o Diário da República.</strong> O site do Diário da República só mostra os
            textos com JavaScript, o que impede uma descarga automática do texto consolidado. Para a
            Lei n.º 31/2012 fomos ao PDF oficial e verificámos que a PGDL não guarda a versão de
            2012 de {formatInteger(withoutPgdl.length)} dos artigos que ela escreveu,{' '}
            {formatInteger(withoutPgdlEviction)} deles do procedimento de despejo, e lhe atribui um
            artigo que ela não alterou (o art. 21.º do NRAU). Para os outros diplomas, usamos a PGDL
            tal como está; conferimos as normas centrais do artigo com o texto da Proposta de Lei
            n.º 103/XVII publicado pela Assembleia da República e com as normas citadas pelo
            Tribunal Constitucional no Acórdão n.º 499/2026.
          </li>
          <li>
            <strong>O que sobrou da Lei Cristas.</strong> A Lei n.º 31/2012 lista nos seus artigos
            2.º, 4.º e 5.º os artigos do Código Civil e do NRAU que alterou ou acrescentou (
            {formatInteger(survival.total)}) e republica em anexo os dois textos na redação de 2012.
            Extraímos o PDF do Diário da República coluna a coluna (scripts/pdf-columns.swift) e
            comparámos o texto de 2012 de cada artigo com o que está em vigor hoje, palavra a
            palavra, sem pontuação nem hifenização, com o algoritmo de semelhança de sequências da
            biblioteca padrão do Python (difflib). «Igual ou quase»: {percent(similar)} ou mais em
            comum. «Alterado»: {percent(muchChangedBelow)} a {percent(similar)}. «Muito alterado»:
            menos de {percent(muchChangedBelow)}. Nos {formatInteger(withPgdl)} artigos em que a
            PGDL guarda a versão de 2012, comparamos esse texto com as versões seguintes e qualquer
            diferença conta como alteração; o PDF e a PGDL coincidem nesses artigos entre{' '}
            {percent(officialVsPgdl.min, 1)} e 100% (mediana de {percent(officialVsPgdl.median)}),
            diferenças que atribuímos à composição do texto e à retificação de outubro de 2012
            (Declaração de Retificação n.º 59-A/2012). Nos outros{' '}
            {formatInteger(withoutPgdl.length)}, só temos o PDF, e por isso uma versão posterior só
            conta como alteração se ficar abaixo de {percent(changedBelow)} de semelhança. Com esse
            limiar de {percent(changedBelow)} para todos os artigos, os{' '}
            {formatInteger(sensitivity.same)} de {formatInteger(survival.total)} iguais ou quase não
            mudam. Mudam duas coisas: {formatInteger(survival.changed - sensitivity.changed)}{' '}
            artigos deixam de contar como alterados (de {formatInteger(survival.changed)} para{' '}
            {formatInteger(sensitivity.changed)}) e muda a lei a que atribuímos a primeira
            alteração, porque a Lei n.º 79/2014 passa de {formatInteger(changersOf79)} para{' '}
            {formatInteger(sensitivity.lei79)} artigos e as leis de 2017 a 2023 passam de{' '}
            {formatInteger(survival.changed - changersOf79)} para{' '}
            {formatInteger(sensitivity.recent)}. A medida é mecânica e tem um limite que convém
            repetir: trocar «dois» por «três» meses quase não muda o texto e muda muito a regra. Por
            isso o artigo não se fica por aqui.
          </li>
          <li>
            <strong>Regra a regra.</strong> Escolhemos {formatInteger(mechanisms.length)} regras da
            Lei Cristas que decidem quanto tempo dura um contrato, como acaba, quando há despejo, o
            que acontece às rendas antigas e a quem passa a casa quando o inquilino morre. A escolha
            é nossa: a tabela completa, com o artigo de cada regra e o texto antes e depois, está no
            separador «Dados» e no CSV. Classificámos cada regra como «ficou como em 2012» (
            {formatInteger(mechanismStatus['em vigor'])}), «caiu» (
            {formatInteger(mechanismStatus.revertido)}) ou «caiu em parte» (
            {formatInteger(mechanismStatus['revertido em parte'])}). «Caiu em parte» quer dizer que
            a regra de hoje fica entre a de 2006 e a de 2012, ou que só mudou um dos seus elementos.
            Para a proposta do Governo, usámos o texto da autorização legislativa e o anteprojeto de
            decreto-lei que a acompanha, entregues no Parlamento a 12 de agosto de 2026. O texto
            final pode ser diferente. No gráfico, cada regra ocupa uma de quatro posições: nada, uma
            parte, tudo ou mais do que a mudança de 2012. Com a proposta,{' '}
            {rules(proposalStatus['repõe 2012'])} voltariam a 2012,{' '}
            {rules(proposalStatus['repõe em parte'])} ficariam entre a regra de hoje e a de 2012,{' '}
            {rules(proposalStatus['vai além'])} iriam além de 2012 e{' '}
            {rules(proposalStatus['não mexe'])} ficariam como estão.
          </li>
          <li>
            <strong>Quantas vezes mudou a lei.</strong> Contámos as versões de artigos escritas por
            cada diploma no Código Civil, no RAU e no NRAU desde {churn.from}: textos novos,
            reescritos e revogados, incluindo retificações. O Código Civil de 1966 é o ponto de
            partida e não conta. Antes de {churn.from}, as grandes leis das rendas (1974, 1985) eram
            diplomas avulsos que não estão nestes três textos, por isso não as comparamos com as
            outras. A revogação do RAU inteiro em 2006 conta como uma versão por artigo. Para a Lei
            n.º 31/2012, corrigimos as falhas da PGDL com o texto oficial: as versões que a PGDL
            atribui à Lei n.º 79/2014 mas que são iguais ao texto de 2012 contam para a Lei Cristas.
          </li>
          <li>
            <strong>Renda real.</strong> Dividimos o índice de preços das «rendas efetivamente pagas
            pela habitação» pelo índice de preços no consumidor total, os dois do INE em base 2025
            (indicador 0014641), e pusemos {realRentBase} = 100. O índice das rendas acompanha o
            preço das casas já arrendadas, com contratos antigos e novos; não é a renda de quem
            procura casa. O INE encadeia várias bases (1948, 1976, 1983, 1991, 1997, 2002, 2008,
            2012 e 2025). Antes de {realRentFrom}, a base é a de 1948, e o ficheiro do INE não
            documenta a sua cobertura. Por isso a série começa em {realRentFrom}. De {flat.from} a{' '}
            {flat.to}, o índice das rendas sobe exatamente{' '}
            {formatNumber(flat.rate, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}% por
            ano, o que sugere valores estimados pelo INE.
          </li>
          <li>
            <strong>O prazo da D. Amélia.</strong> A D. Amélia é inventada. Supusemos que respondeu
            à carta da senhoria em março de 2013 e que invocou rendimentos do agregado abaixo de
            cinco retribuições mínimas anuais, com menos de 65 anos (NRAU, art. 35.º). Os prazos
            seguem as versões do art. 35.º das Leis n.º 31/2012 (5 anos), 43/2017 (8 anos) e 2/2020
            (10 anos). A suspensão de 2022 (Lei n.º 12/2022, art. 228.º) aplicava-se «no ano de 2022
            ou, se posterior, após publicação» de um relatório, por isso não a convertemos numa
            data. Na barra de tempo, contamos os meses inteiros entre o mês escolhido e o do fim do
            prazo; durante a suspensão de 2022 e depois de 2023 não há contagem. Para quem respondeu
            noutra data, as datas mudam, mas a sequência de leis é a mesma.
          </li>
          <li>
            <strong>Antes de 1990.</strong> Para 1910–1985 usámos fontes académicas e institucionais
            que citam os artigos: o manual de Francisco Pereira Coelho, o artigo de Carlos Nunes
            Silva na Análise Social e um relatório do Provedor de Justiça. Não lemos esses diplomas
            no Diário da República.
          </li>
          <li>
            <strong>O que fica para as próximas partes.</strong> A duração dos despejos nos
            tribunais e no balcão, e o mapa da jurisprudência (parte 2); quantos contratos
            anteriores a 1990 existem e quanto pagam (parte 3). Este artigo não é aconselhamento
            jurídico: as regras de transição entre leis e a aplicação a contratos em curso têm
            muitas exceções.
          </li>
        </ul>
      </section>
    </div>
  )
}

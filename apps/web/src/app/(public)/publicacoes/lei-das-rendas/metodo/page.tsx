import { formatNumber } from '@/lib/charts/format'
import { articleTabMetadata } from '@/lib/social/metadata'

import { churn, mechanismStatus, rentLawPost, survival } from '../article-data'
import { continentFrom, mechanisms } from '../rent-law-data'
import styles from '../../../page.module.css'

const integer = (value: number) => formatNumber(value, { maximumFractionDigits: 0 })

export const metadata = articleTabMetadata(rentLawPost, 'metodo')

export default function LeiDasRendasMetodoPage() {
  return (
    <div className={styles.articleBody}>
      <section aria-labelledby="method-title" className={styles.methodBox} id="metodo">
        <h2 id="method-title">Como fizemos isto</h2>
        <ul>
          <li>
            <strong>Todas as versões de cada artigo.</strong> A Procuradoria-Geral Distrital de Lisboa publica o texto
            consolidado de cada lei e, para cada artigo, a lista dos diplomas que o alteraram e o texto de cada versão
            anterior. Descarregámos assim os artigos 1022.º a 1120.º do Código Civil (locação e arrendamento urbano), as 11
            versões do Regime do Arrendamento Urbano de 1990 (RAU), o Novo Regime do Arrendamento Urbano (NRAU, Lei n.º
            6/2006), a Lei n.º 56/2023 (Mais Habitação) e o regime das obras em prédios arrendados (Decreto-Lei n.º 157/2006).
            Ao todo, 437 artigos e todas as suas versões. O script está no repositório do site
            (scripts/fetch-legislacao-arrendamento.py) e o texto completo em data/lei-das-rendas/artigos.json.
          </li>
          <li>
            <strong>Não é o Diário da República.</strong> O site do Diário da República só mostra os textos com JavaScript, o
            que impede uma descarga automática do texto consolidado. Para a Lei n.º 31/2012 fomos ao PDF oficial e verificámos
            que o PGDL não guarda a versão de 2012 de 21 dos artigos que ela escreveu (quase todos do procedimento de despejo) e
            lhe atribui um artigo que ela não alterou (o art. 21.º do NRAU). Para os outros diplomas, usamos o PGDL tal como
            está; conferimos as normas centrais do artigo com o texto da Proposta de Lei n.º 103/XVII publicado pela Assembleia
            da República e com as normas transcritas pelo Tribunal Constitucional no Acórdão n.º 499/2026.
          </li>
          <li>
            <strong>O que sobrou da Lei Cristas.</strong> A Lei n.º 31/2012 lista nos seus artigos 2.º, 4.º e 5.º os artigos do
            Código Civil e do NRAU que alterou ou acrescentou ({integer(survival.total)}) e republica em anexo os dois textos na
            redação de 2012. Extraímos o PDF do Diário da República coluna a coluna (scripts/pdf-columns.swift) e comparámos o
            texto de 2012 de cada artigo com o que está em vigor hoje, palavra a palavra, sem pontuação nem hifenização, com o
            algoritmo de semelhança de sequências da biblioteca padrão do Python (difflib). «Igual ou quase»: 90% ou mais em
            comum. «Alterado»: 50% a 90%. «Muito alterado»: menos de 50%. Nos 43 artigos em que o PGDL guarda a versão de
            2012, comparamos esse texto com as versões seguintes e qualquer diferença conta como alteração; o PDF e o PGDL
            coincidem nesses artigos entre 94% e 100% (mediana de 100%), por diferenças de composição e pela retificação de
            outubro de 2012 (Declaração n.º 59-A/2012). Nos outros 21, só temos o PDF, e por isso uma versão posterior só conta
            como alteração se ficar abaixo de 97% de semelhança. A medida é mecânica e
            tem um limite que convém repetir: trocar «dois» por «três» meses quase não muda o texto e muda muito a regra. Por
            isso o artigo não se fica por aqui.
          </li>
          <li>
            <strong>Regra a regra.</strong> Escolhemos {integer(mechanisms.length)} regras da Lei Cristas que decidem quanto
            tempo dura um contrato, como acaba, quando há despejo, o que acontece às rendas antigas e a quem passa a casa
            quando o inquilino morre. A escolha é nossa: a tabela completa, com o artigo de cada regra e o texto antes e depois,
            está no separador «Dados» e no CSV. Classificámos cada regra como «ficou como em 2012» (
            {integer(mechanismStatus['em vigor'])}), «caiu» ({integer(mechanismStatus.revertido)}) ou «caiu em parte» (
            {integer(mechanismStatus['revertido em parte'])}), quando a regra de hoje fica entre a de 2006 e a de 2012 ou só
            mudou um dos seus elementos. Para a proposta do Governo, usámos o texto da autorização legislativa e o anteprojeto de
            decreto-lei que a acompanha, entregues no Parlamento a 12 de agosto de 2026. O texto final pode ser diferente.
          </li>
          <li>
            <strong>Quantas vezes mudou a lei.</strong> Contámos as versões de artigos escritas por cada diploma no Código Civil,
            no RAU e no NRAU desde {churn.from}: textos novos, reescritos e revogados, incluindo retificações. O Código Civil de
            1966 é o ponto de partida e não conta. Antes de {churn.from}, as grandes leis das rendas (1974, 1985) eram diplomas
            avulsos que não estão nestes três textos, por isso não as comparamos com as outras. A revogação do RAU inteiro em
            2006 conta como uma versão por artigo. Para a Lei n.º 31/2012, corrigimos as falhas do PGDL com o texto oficial: as
            versões que o PGDL atribui à Lei n.º 79/2014 mas que são iguais ao texto de 2012 contam para a Lei Cristas.
          </li>
          <li>
            <strong>Renda real.</strong> Dividimos o índice de preços das «rendas efetivamente pagas pela habitação» pelo índice
            de preços no consumidor total, os dois do INE em base 2025 (indicador 0014641), e pusemos 2025 = 100. O índice das
            rendas acompanha o preço das casas já arrendadas, com contratos antigos e novos; não é a renda de quem procura casa.
            O INE liga várias bases (1948, 1976, 1983, 1991, 1997, 2002, 2008, 2012 e 2025). Antes de {continentFrom}, a base é
            outra e mais restrita: o Banco de Portugal situa em 1976 o primeiro índice representativo do continente. Por isso
            tratamos os anos anteriores como tendência e calculamos as quedas a partir de {continentFrom}. De 1978 a 1983, o
            índice das rendas sobe exatamente 6,7% por ano, o que sugere valores estimados pelo INE.
          </li>
          <li>
            <strong>O prazo da D. Amélia.</strong> A D. Amélia é inventada. Supusemos que respondeu à carta da senhoria em março
            de 2013 e que invocou rendimentos abaixo de cinco retribuições mínimas anuais, com menos de 65 anos (NRAU, art.
            35.º). Os prazos seguem as versões do art. 35.º das Leis n.º 31/2012 (5 anos), 43/2017 (8 anos) e 2/2020 (10 anos).
            A suspensão de 2022 (Lei n.º 12/2022, art. 228.º) dependia da publicação de um relatório, por isso não a
            convertemos numa data. Para quem invocou outra data, os prazos mudam na mesma proporção.
          </li>
          <li>
            <strong>Antes de 1990.</strong> Para 1910–1985 usámos fontes académicas e institucionais que citam os artigos: o
            manual de Francisco Pereira Coelho, o artigo de Carlos Nunes Silva na Análise Social e um relatório do Provedor de
            Justiça. Não lemos esses diplomas no Diário da República.
          </li>
          <li>
            <strong>O que fica para as próximas partes.</strong> A duração dos despejos nos tribunais e no balcão, e o mapa da
            jurisprudência (parte 2); quantos contratos anteriores a 1990 existem e quanto pagam (parte 3). Este artigo não é
            aconselhamento jurídico: as regras de transição entre leis e a aplicação a contratos em curso têm muitas exceções.
          </li>
        </ul>
      </section>
    </div>
  )
}

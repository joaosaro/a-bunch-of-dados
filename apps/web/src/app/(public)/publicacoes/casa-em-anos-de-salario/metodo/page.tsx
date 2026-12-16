import Link from 'next/link'

import { formatNumber, formatDecimal, formatRate } from '@/lib/format'
import { articleTabMetadata } from '@/lib/social/metadata'

import {
  affordabilityPost,
  anchorYear,
  deedEstimate,
  effortAt,
  effortConfidencialAt,
  effortDeedsAt,
  firstIneYear,
  keyFigures,
  lastFullYear,
  oecdPriceToIncome,
  rentArea,
} from '../article-data'
import styles from '../../../page.module.css'
import { rentsPost } from '../../rendas-evolucao/article-data'

const index2015 = (year: number) =>
  formatNumber((effortAt(year).yearsOfMeanWage / effortAt(2015).yearsOfMeanWage) * 100, {
    maximumFractionDigits: 0,
  })

export const metadata = articleTabMetadata(affordabilityPost, 'metodo')

export default function CasaEmAnosDeSalarioMetodoPage() {
  const { loan, estimate, peak } = keyFigures

  return (
    <div className={styles.articleBody}>
      <section className={styles.methodBox} id="metodo" aria-labelledby="method-title">
        <h2 id="method-title">Como fizemos isto</h2>
        <ul>
          <li>
            <strong>A mesma casa em todos os anos.</strong> Partimos do valor médio das casas
            vendidas em {anchorYear} (
            {formatNumber(effortAt(anchorYear).price, { maximumFractionDigits: 0 })} euros, INE) e
            levámo-lo a cada ano com a média anual do índice de preços da habitação do BIS para
            Portugal, que desde 2008 é o índice do INE. Um índice compara casas semelhantes, por
            isso o resultado não muda quando se passam a vender casas maiores, mais novas ou noutras
            zonas. Não usámos o valor médio das vendas de cada ano por essa razão: entre 2015 e{' '}
            {anchorYear}
            subiu 79%, enquanto o índice subiu 124%.
          </li>
          <li>
            <strong>Antes de {firstIneYear}: preços anunciados.</strong> De 1988 a 2007, o índice do
            BIS é o da Confidencial Imobiliário, que nesses anos se baseava sobretudo em preços
            anunciados; desde {firstIneYear}, é o do INE, com escrituras (o próprio ano de{' '}
            {firstIneYear} foi reconstruído pelo BIS a partir de dados do Eurostat e das avaliações
            bancárias). Como as duas séries se ligam num ponto, a diferença de nível entre preço
            anunciado e preço de escritura não conta; o que conta é se subiram ao mesmo ritmo.
          </li>
          <li>
            <strong>Estimativa de preços de escritura.</strong> Usámos o valor médio dos prédios
            transacionados em propriedade horizontal (DGPJ, via INE, indicador 0001077), de 2000 a
            2014. Em {`${deedEstimate.calibration[0]}–${deedEstimate.calibration[1]}`}, comparámo-lo
            com o índice do INE: o valor médio sobe cerca de {formatRate(keyFigures.deedDrift)} por
            ano a mais, por mudar o tipo de casas vendidas. Descontada essa deriva, as escrituras
            subiram {formatRate(keyFigures.deedBridge.deeds, 0)} entre {deedEstimate.bridge[0]} e{' '}
            {firstIneYear}, contra{' '}
            {`${keyFigures.deedBridge.listed < 0 ? '−' : '+'}${formatRate(Math.abs(keyFigures.deedBridge.listed), 0)}`}{' '}
            na série do BIS (anúncios até 2007, {firstIneYear} reconstruído). A linha estimada segue
            essas escrituras de {deedEstimate.bridge[0]} a {firstIneYear} e, para trás, o ritmo dos
            anúncios; antes de {deedEstimate.bridge[0]} fica {formatRate(keyFigures.deedGap, 0)}{' '}
            abaixo. Não usámos as escrituras anteriores a 2004: saltam 13% em 2003 e 17% em 2004, o
            que é consistente com o fim da sisa (substituída pelo IMT em 2004), quando era habitual
            declarar menos do que o preço pago. Limites: a deriva foi medida em anos de crise; a
            propriedade horizontal inclui frações que não são habitação; são só quatro anos de
            ligação. Com a estimativa, {peak.year} passa de {formatDecimal(peak.yearsOfMeanWage)}{' '}
            para {formatDecimal(effortDeedsAt(peak.year).yearsOfMeanWage)} anos de salário, e a
            prestação de 1996 de {formatRate(effortAt(1996).paymentShareOfMean ?? 0, 0)} para{' '}
            {formatRate(effortDeedsAt(1996).paymentShareOfMean ?? 0, 0)} do salário.
          </li>
          <li>
            <strong>Verificação com a Confidencial depois de 2008.</strong> O BCE publica a série da
            Confidencial Imobiliário até 2025; desde 2007, mede preços de venda numa amostra de
            mediadoras. Entre {firstIneYear} e 2025 esteve até{' '}
            {formatRate(-keyFigures.divergence.low, 0)} abaixo e até{' '}
            {formatRate(keyFigures.divergence.high, 0)} acima do índice do INE. Se a usássemos
            sozinha de 1988 a 2025, {peak.year} daria{' '}
            {formatDecimal(effortConfidencialAt(peak.year).yearsOfMeanWage)} anos, perto da
            estimativa de escrituras, por um caminho independente.
          </li>
          <li>
            <strong>Comparação com a OCDE.</strong> O rácio preço/rendimento da OCDE usa o
            rendimento disponível por pessoa e começa em 1995 (2015 = 100). A nossa medida, com a
            série do BIS, anda perto dele: dá {index2015(1995)} em 1995 e {index2015(lastFullYear)}{' '}
            em {lastFullYear}; a da OCDE, 142 e 147. O valor citado na abertura é o do{' '}
            {oecdPriceToIncome.period} ({oecdPriceToIncome.value}), o último publicado. A OCDE revê
            a série: o 3.º trimestre de 2024, noticiado em fevereiro de 2025 com 157,7, vale agora
            148,3.
          </li>
          <li>
            <strong>Salários.</strong> Ganho mensal bruto de outubro dos trabalhadores por conta de
            outrem a tempo completo, dos Quadros de Pessoal, no continente: de 1991 a 1999 a série
            do GEP/MTSSS publicada no DataLABOR, desde 2000 a da DGCP, usada no nosso artigo sobre a
            média e a mediana dos salários. Para 1988 e 1989, só encontrámos os valores da PORDATA
            (quadro 890), que nos anos comuns ficam 0,1% a 0,3% abaixo. Os Quadros de Pessoal não
            cobrem a função pública. Não houve recolha em 1990 nem em 2001: interpolámos com a média
            geométrica dos anos vizinhos. A PORDATA assinala quebras de série em 2010 e 2014. Nesta
            série, o ganho mediano só está disponível desde 2002.
          </li>
          <li>
            <strong>Estimativa de {estimate.year}.</strong> Os Quadros de Pessoal de {estimate.year}{' '}
            ainda não saíram. Aumentámos o salário médio de {lastFullYear} em 5,6%, a subida da
            remuneração bruta total mensal média que o INE mediu em {estimate.year}, com dados da
            Segurança Social e da Caixa Geral de Aposentações (inclui a função pública). Por ser
            outra fonte, aparece sempre como estimativa, com ponto vazio nos gráficos.
          </li>
          <li>
            <strong>Anos de salário.</strong> Preço da mesma casa a dividir pelo salário anual, com
            14 pagamentos. O ganho dos Quadros de Pessoal já inclui prémios regulares e horas
            extraordinárias, mas não os subsídios de férias e de Natal, por isso o ×14 é uma
            aproximação. Preço e salário estão nos euros de cada ano: como é um rácio, a inflação
            não conta.
          </li>
          <li>
            <strong>Juros.</strong> Taxa média anual dos novos empréstimos à habitação a
            particulares em Portugal (média simples dos meses). De 1996 a 1999, série nacional
            antiga do BCE (Retail Interest Rates, empréstimos a mais de cinco anos para compra de
            habitação); desde 2000, estatísticas harmonizadas (MIR). Em 2000, primeiro ano da série
            nova, esta dá em média mais 0,48 pontos percentuais do que a antiga. Antes de 1996 não
            encontrámos uma série pública: o Banco de Portugal só tem taxas de novas operações por
            prazo desde o fim de 1997 e, para os anos anteriores, os limites legais. A primeira
            observação é de dezembro de 1995, por isso a prestação só é calculada desde 1996.
          </li>
          <li>
            <strong>Prestação.</strong> Prestação constante de um empréstimo de{' '}
            {formatNumber(loan.loanToValue * 100, { maximumFractionDigits: 0 })}% do preço a{' '}
            {loan.years} anos, à taxa média do ano, como se a taxa ficasse fixa. Os{' '}
            {formatNumber(loan.loanToValue * 100, { maximumFractionDigits: 0 })}% são o limite
            recomendado pelo Banco de Portugal desde 2018 para habitação própria e permanente;
            aplicámo-lo a todos os anos para comparar sempre a mesma coisa. Desde o fim de 2024, com
            a garantia do Estado, quem tem até 35 anos pode financiar até 100%. Nos anos 90, os
            prazos eram mais curtos, o que tornaria a prestação ainda mais pesada. Dividimos pelo
            salário bruto mensal com os subsídios repartidos (×14 ÷ 12). Não é a «taxa de esforço»
            dos bancos, que usa o rendimento líquido e todos os créditos da família.
          </li>
          <li>
            <strong>Crédito bonificado.</strong> A taxa usada é a que os bancos cobravam. O regime
            de crédito bonificado à habitação permitia a muitos jovens e famílias de rendimentos
            mais baixos pagar menos: o Estado suportava parte dos juros. Para esses compradores, a
            prestação dos anos 90 era mais leve do que a calculada aqui. O regime fechou a novos
            contratos em 2002.
          </li>
          <li>
            <strong>Rendas dos contratos novos.</strong> Renda mediana por m² dos contratos de
            arrendamento declarados nos últimos 12 meses (INE, Metodologia 2026), do 1.º trimestre
            de 2020 ao 2.º trimestre de 2026, tirada dos quadros do destaque de 29 de setembro de
            2026. Nessa divulgação, o INE reviu a série desde 2020. Há uma série mais antiga, desde
            2017, com outra metodologia e outros limites de valor dos contratos; não a juntámos para
            não misturar critérios. Para passar a euros por mês, multiplicámos por {rentArea} m², o
            meio do escalão mais comum (60 a 79 m²) das casas arrendadas nos Censos 2021.
          </li>
          <li>
            <strong>Rendas de todos os contratos.</strong> Renda média mensal das casas arrendadas
            nos Censos de 2001, 2011 e 2021. Inclui contratos com décadas, rendas antigas, habitação
            social e arrendamentos informais, por isso fica abaixo do mercado. O salário de 2001 é
            interpolado.
          </li>
          <li>
            <strong>Arrendar ou comprar.</strong> Para Portugal e para os concelhos de Lisboa, Porto
            e Coimbra, em {lastFullYear}: renda mediana por m² dos contratos novos contra o preço
            mediano por m² das casas vendidas, ambos nos 12 meses até dezembro, para {rentArea} m².
            O salário é o mediano nacional, para todos os locais. O INE também publica o salário
            mediano por concelho, mas só de 2021 a 2024: a comparação por concelho está no artigo{' '}
            <Link href={rentsPost.slug}>sobre as rendas e os salários</Link>. A entrada são os{' '}
            {formatNumber((1 - loan.loanToValue) * 100, { maximumFractionDigits: 0 })}% do preço que
            o banco não empresta, sem impostos nem custos.
          </li>
          <li>
            <strong>Calculadora.</strong> Renda e preço medianos por m² mais recentes (rendas: 12
            meses até ao 2.º trimestre de 2026; vendas: 12 meses até ao 1.º trimestre de 2026) e a
            última taxa mensal dos novos créditos à habitação (agosto de 2026).
          </li>
          <li>
            <strong>Limites.</strong> Nenhuma série tem ajustamento sazonal. Os anos de salário em{' '}
            {estimate.year} ({formatDecimal(estimate.yearsOfMeanWage)}) dependem de uma estimativa
            do salário. Antes de {firstIneYear}, cada valor tem duas versões (preços anunciados e
            estimativa de escrituras), e a verdade pode estar fora da faixa. As personagens do
            artigo são fictícias: os números delas são os da média de cada ano. Dados consultados a
            9 de novembro de 2026.
          </li>
        </ul>
      </section>
    </div>
  )
}

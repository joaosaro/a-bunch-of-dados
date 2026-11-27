import { articleTabMetadata } from '@/lib/social/metadata'

import { housingPost } from '../article-data'
import styles from '../../../page.module.css'

export const metadata = articleTabMetadata(housingPost, 'metodo')

export default function PrecoDasCasasMetodoPage() {
  return (
    <div className={styles.articleBody}>
      <section className={styles.methodBox} id="metodo" aria-labelledby="method-title">
        <h2 id="method-title">Como fizemos isto</h2>
        <ul>
          <li>
            <strong>Série longa (1988–2026).</strong> Índice de preços residenciais selecionado pelo
            BIS para Portugal (2010 = 100). De 1988 a 2007 usa preços pedidos (Confidencial
            Imobiliário); desde 2008, preços de transação do INE. Confirmámos que, de 2009 a 2025, a
            série coincide com o Índice de Preços da Habitação do INE.
          </li>
          <li>
            <strong>Inflação.</strong> Deflacionámos com o Índice de Preços no Consumidor (IPC) do
            INE, base 2025, total nacional. Médias trimestrais para o índice longo (o resultado
            coincide com a série real publicada pelo BIS), meses para a avaliação bancária (euros de
            agosto de 2026) e médias de 12 meses para o preço mediano de venda, que também é
            calculado sobre 12 meses.
          </li>
          <li>
            <strong>Avaliação bancária.</strong> Valor mediano por m² de apartamentos e moradias
            avaliados no crédito à habitação. Só cobre compras com crédito e reflete a opinião do
            perito, não o preço pago.
          </li>
          <li>
            <strong>Preço de venda.</strong> Valor mediano das escrituras por m² nos 12 meses até ao
            fim de cada trimestre. Juntámos a Metodologia 2018 (usada até ao 3.º trimestre de 2019)
            e a Metodologia 2022 (desde o 4.º trimestre de 2019). Nos trimestres em que as duas
            séries existem, diferem no máximo 2,1% (Coimbra, 3.º trimestre de 2020).
          </li>
          <li>
            <strong>Rácio preço/salário.</strong> Média anual da avaliação bancária × 100 m², a
            dividir pelo ganho mediano mensal × 14 (Quadros de Pessoal, continente). Usámos o mesmo
            ganho mediano para todos os locais, porque não há série municipal comparável. O ganho
            dos Quadros de Pessoal já inclui prémios regulares e horas extra, por isso o ×14 é uma
            aproximação. Termina em 2024.
          </li>
          <li>
            <strong>Calculadora.</strong> Preço mediano de venda do 1.º trimestre de 2026 × área.
            Não é uma avaliação: dentro de um concelho os preços variam muito.
          </li>
          <li>
            <strong>Limites.</strong> Nenhuma série tem ajustamento sazonal. O INE revê os últimos
            trimestres e o 1.º trimestre de 2026 ainda é recente. Os dados foram consultados a 20 de
            outubro de 2026.
          </li>
        </ul>
      </section>
    </div>
  )
}

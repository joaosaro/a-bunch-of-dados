import { formatNumber, formatDecimal } from '@/lib/format'
import { articleTabMetadata } from '@/lib/social/metadata'

import { basketPost, keyFigures } from '../article-data'
import styles from '../../../page.module.css'

const pct = (value: number) =>
  `${formatNumber(value * 100, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`

export const metadata = articleTabMetadata(basketPost, 'metodo')

export default function CabazInflacaoMetodoPage() {
  return (
    <div className={styles.articleBody}>
      <section className={styles.methodBox} id="metodo" aria-labelledby="method-title">
        <h2 id="method-title">Como fizemos isto</h2>
        <ul>
          <li>
            <strong>Pesos de 2002 a 2025 (COICOP de 1999, 12 classes).</strong> O INE já não tem
            estes pesos na base de dados. Transcrevemo-los dos destaques mensais do IPC, que trazem
            o quadro da estrutura de ponderação, e do documento metodológico de 2008 para 2002. Os
            pesos de 2002 estão a preços médios de 2002, como no quadro 8 do documento metodológico.
            Cada ano tem a fonte indicada no CSV. Onde dois documentos davam o mesmo ano,
            confirmámos que coincidiam. Em 2002, o próprio INE publica 69,6 ou 69,7 para o vestuário
            e 80,5 ou 80,6 para a casa, consoante o quadro; usámos o mais preciso (69,65 e 80,55).
          </li>
          <li>
            <strong>Buracos.</strong> Não encontrámos pesos publicados para 2003–2007, 2010 e 2011:
            os destaques desses anos não têm o quadro ou já não estão disponíveis. Também não usámos
            os pesos do IHPC para tapar esses buracos, porque o IHPC inclui a despesa de não
            residentes.
          </li>
          <li>
            <strong>Pesos de 2015 a 2026 (ECOICOP 2).</strong> Indicador 0014675 do INE, até à
            subclasse (5 dígitos). De 2015 a 2025 são os pesos antigos reclassificados pelo INE na
            nova nomenclatura, por isso algumas classes não coincidem com a série anterior. O
            gráfico de subgrupos usa só esta série.
          </li>
          <li>
            <strong>Calculadora.</strong> Variação de preços de cada classe a partir dos índices
            anuais do IPC, base 2025 (indicador 0014641), aplicada a um cabaz fixo. Com o cabaz
            médio de 2025 dá {formatDecimal(keyFigures.averageBasketLastYear * 100, 2)}% em 2025 (o
            INE mede {formatDecimal(keyFigures.officialLastYear * 100, 2)}%) e{' '}
            {pct(keyFigures.averageBasketSinceFifteen)} de 2015 a 2025 (o INE mede{' '}
            {pct(keyFigures.officialSinceFifteen)}). A diferença de 2015 a 2025 vem de o INE mudar
            os pesos todos os anos e valorizá-los a preços de dezembro do ano anterior.
          </li>
          <li>
            <strong>«O que ficou mais caro».</strong> Índices anuais (médias do ano) do IPC, base
            2025, por subclasse (indicador 0014641). A variação entre dois anos é o índice do ano
            final a dividir pelo do ano inicial, menos 1. Medem o preço médio de uma categoria
            inteira, a qualidade constante (por exemplo, todo o peixe fresco e congelado), e não o
            preço de uma marca numa loja. Os nomes do gráfico são simplificações; o nome oficial de
            cada categoria está na dica e na tabela. As séries anteriores a 2026 foram reconstruídas
            pelo INE na nova classificação.
          </li>
          <li>
            <strong>Limites.</strong> Os pesos refletem a despesa monetária das famílias residentes:
            não incluem, por exemplo, a renda imputada a quem vive em casa própria. Antes de 2002
            não encontrámos pesos por classe do IPC. Os dados foram consultados entre 21 e 23 de
            outubro de 2026.
          </li>
        </ul>
      </section>
    </div>
  )
}

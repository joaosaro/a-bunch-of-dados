import { articleTabMetadata } from '@/lib/social/metadata'

import { wagesPost } from '../article-data'
import styles from '../../../page.module.css'

export const metadata = articleTabMetadata(wagesPost, 'metodo')

export default function SalarioMinimoMedianaMediaMetodoPage() {
  return (
    <div className={styles.articleBody}>
      <h2 id="metodologia">Metodologia</h2>
      <p>
        Os ganhos médio e mediano provêm dos <em>Quadros de Pessoal</em>, produzidos
        pela DGCP/MTSSS. Usam o mesmo universo, o mesmo mês de referência e o mesmo
        conceito de ganho mensal bruto: remuneração base, prestações regulares,
        trabalho suplementar e remuneração por horas não trabalhadas.
      </p>
      <p>
        Excluem subsídios de férias e de Natal, pagamentos retroativos,
        indemnizações por despedimento e outros pagamentos irregulares. A média e
        a mediana diferem apenas na forma como resumem esta mesma distribuição.
      </p>
      <p>
        O IPC de outubro foi escolhido para alinhar o ajustamento à inflação com
        o mês observado. A comparação entre média e mediana começa em 2002 porque
        não há valores da mediana para 2000 e 2001. Para a linha de referência do
        SMN, usámos em 2014 os 505 euros em vigor em outubro.
      </p>
      <p>
        A comparação termina em 2024 porque a média provisória de 2025 publicada
        pelo INE usa registos da Segurança Social e da Caixa Geral de Aposentações,
        com cobertura diferente, e ainda não existe uma mediana de 2025
        metodologicamente comparável.
      </p>
      <p>
        Para uma leitura anual, multiplicámos cada valor mensal por 14. Esta é
        uma anualização aritmética (12 meses mais os subsídios de férias e de
        Natal), não uma série anual observada. Os valores de origem referem-se a
        outubro e excluem esses dois subsídios.
      </p>
    </div>
  )
}

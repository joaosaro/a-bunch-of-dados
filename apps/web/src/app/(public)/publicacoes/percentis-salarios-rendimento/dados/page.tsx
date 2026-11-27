import { DownloadList } from '@/components/article/DownloadList'
import { articleTabMetadata } from '@/lib/social/metadata'

import { percentilesPost } from '../article-data'

const downloads = [
  {
    label: 'Percentis, rácios e inflação por grupo, 2000–2025 (CSV)',
    href: '/data/percentis-salarios-rendimento/portugal-percentis.csv',
  },
]

export const metadata = articleTabMetadata(percentilesPost, 'dados')

export default function PercentisSalariosRendimentoDadosPage() {
  return (
    <DownloadList downloads={downloads}>
      <p>
        Uma linha por valor, em termos nominais, com a coluna <code>real_2024</code> quando se
        aplica. A coluna <code>source</code> indica a origem: <code>qp</code>, Quadros de Pessoal;{' '}
        <code>silc</code>, EU-SILC; <code>ses</code>, Inquérito à Estrutura dos Ganhos;{' '}
        <code>oecd</code>, OCDE (só comparação, não usada no texto); <code>bdp</code>, Banco de
        Portugal; <code>hbs_hicp</code>, inflação por grupo estimada por nós.
      </p>
      <p>Dados consultados e cálculos verificados em 20 de outubro de 2026.</p>
    </DownloadList>
  )
}

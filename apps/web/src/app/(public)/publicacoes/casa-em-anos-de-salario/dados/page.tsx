import { DownloadList } from '@/components/article/DownloadList'
import { articleTabMetadata } from '@/lib/social/metadata'

import { AffordabilityTablesTabs } from '../AffordabilityTablesTabs'
import { affordabilityDownloads, affordabilityPost } from '../article-data'

export const metadata = articleTabMetadata(affordabilityPost, 'dados')

export default function CasaEmAnosDeSalarioDadosPage() {
  return (
    <>
      <AffordabilityTablesTabs />
      <DownloadList downloads={affordabilityDownloads}>
        <p>
          Cada linha dos CSV tem a fonte indicada. Dados consultados e cálculos verificados em 27 de
          outubro de 2026.
        </p>
      </DownloadList>
    </>
  )
}

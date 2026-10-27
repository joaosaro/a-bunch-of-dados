import { DownloadList } from '@/components/article/DownloadList'
import { articleTabMetadata } from '@/lib/social/metadata'

import { wageDownloads, wagesPost } from '../article-data'
import { WageTablesTabs } from '../WageTablesTabs'

export const metadata = articleTabMetadata(wagesPost, 'dados')

export default function SalarioMinimoMedianaMediaDadosPage() {
  return (
    <>
      <WageTablesTabs />
      <DownloadList downloads={wageDownloads}>
        <p>Dados consultados e cálculos verificados em 21 de setembro de 2026.</p>
      </DownloadList>
    </>
  )
}

import { DownloadList } from '@/components/article/DownloadList'
import { articleTabMetadata } from '@/lib/social/metadata'

import { housingDownloads, housingPost } from '../article-data'
import { HousingTablesTabs } from '../HousingTablesTabs'

export const metadata = articleTabMetadata(housingPost, 'dados')

export default function PrecoDasCasasDadosPage() {
  return (
    <>
      <HousingTablesTabs />
      <DownloadList downloads={housingDownloads}>
        <p>Dados consultados e cálculos verificados em 20 de outubro de 2026.</p>
      </DownloadList>
    </>
  )
}

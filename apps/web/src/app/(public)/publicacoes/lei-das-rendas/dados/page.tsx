import { DownloadList } from '@/components/article/DownloadList'
import { articleTabMetadata } from '@/lib/social/metadata'

import { rentLawDownloads, rentLawPost } from '../article-data'
import { RentLawTablesTabs } from '../RentLawTablesTabs'

export const metadata = articleTabMetadata(rentLawPost, 'dados')

export default function LeiDasRendasDadosPage() {
  return (
    <>
      <RentLawTablesTabs />
      <DownloadList downloads={rentLawDownloads}>
        <p>
          Cada linha dos CSV tem a fonte indicada. O texto de todas as versões de todos os artigos está no repositório do site,
          em data/lei-das-rendas/artigos.json. Leis, dados e cálculos consultados e verificados em 14 de novembro de 2026.
        </p>
      </DownloadList>
    </>
  )
}

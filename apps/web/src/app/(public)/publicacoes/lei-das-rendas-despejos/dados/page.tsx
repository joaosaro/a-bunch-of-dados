import { DownloadList } from '@/components/article/DownloadList'
import { articleTabMetadata } from '@/lib/social/metadata'

import { evictionsDownloads, evictionsPost } from '../article-data'
import { EvictionsTablesTabs } from '../EvictionsTablesTabs'

export const metadata = articleTabMetadata(evictionsPost, 'dados')

export default function DespejosDadosPage() {
  return (
    <>
      <EvictionsTablesTabs />
      <DownloadList downloads={evictionsDownloads}>
        <p>
          Cada linha dos CSV tem a fonte indicada. Os números do balcão de 2019 em diante vêm da
          imprensa e são provisórios. O script que descarrega os dados abertos e faz todas as contas
          está no repositório do site, em scripts/build-lei-das-rendas-despejos.py. Dados
          consultados a 23 de novembro de 2026.
        </p>
      </DownloadList>
    </>
  )
}

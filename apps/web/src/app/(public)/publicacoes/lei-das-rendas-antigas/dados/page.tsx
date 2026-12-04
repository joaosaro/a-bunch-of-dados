import { DownloadList } from '@/components/article/DownloadList'
import { articleTabMetadata } from '@/lib/social/metadata'

import { consultedText, oldRentsDownloads, oldRentsPost } from '../article-data'
import { OldRentsTablesTabs } from '../OldRentsTablesTabs'

export const metadata = articleTabMetadata(oldRentsPost, 'dados')

export default function RendasAntigasDadosPage() {
  return (
    <>
      <OldRentsTablesTabs />
      <DownloadList downloads={oldRentsDownloads}>
        <p>
          Cada linha dos CSV tem a fonte indicada. As rendas de 2011 e de 2021 não se comparam:
          escalões diferentes, em euros de anos diferentes. Ver o Método. O script que descarrega os
          indicadores do INE e faz as contas está no repositório do site, em
          scripts/build-lei-das-rendas-antigas.py. Dados consultados a {consultedText}.
        </p>
      </DownloadList>
    </>
  )
}

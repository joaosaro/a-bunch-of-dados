import { DownloadList } from '@/components/article/DownloadList'
import { articleTabMetadata } from '@/lib/social/metadata'

import { consultedText, natalidadeDownloads, natalidadePost, figures } from '../article-data'
import { NatalidadeTablesTabs } from '../NatalidadeTablesTabs'

export const metadata = articleTabMetadata(natalidadePost, 'dados')

export default function NatalidadeDadosPage() {
  return (
    <>
      <NatalidadeTablesTabs />
      <DownloadList downloads={natalidadeDownloads}>
        <p>
          Cada linha dos CSV tem a fonte indicada. Os valores de {figures.years.transition} em
          diante dependem das novas estimativas de população do INE. O script que descarrega os
          dados do Eurostat e faz todas as contas está no repositório do site, em
          scripts/build-natalidade.py. Dados consultados a {consultedText}.
        </p>
      </DownloadList>
    </>
  )
}

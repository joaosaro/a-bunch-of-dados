import { DownloadList } from '@/components/article/DownloadList'
import { articleTabMetadata } from '@/lib/social/metadata'

import { basketDownloads, basketPost } from '../article-data'
import { BasketTablesTabs } from '../BasketTablesTabs'

export const metadata = articleTabMetadata(basketPost, 'dados')

export default function CabazInflacaoDadosPage() {
  return (
    <>
      <BasketTablesTabs />
      <DownloadList downloads={basketDownloads}>
        <p>
          Cada ano tem a fonte indicada no CSV. Dados consultados entre 21 e 23 de outubro de 2026.
        </p>
      </DownloadList>
    </>
  )
}

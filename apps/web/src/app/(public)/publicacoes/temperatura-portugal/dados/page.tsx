import { DownloadList } from '@/components/article/DownloadList'
import { articleTabMetadata } from '@/lib/social/metadata'

import styles from '../../../page.module.css'
import { figures, temperaturaDownloads, temperaturaPost } from '../article-data'
import { TemperaturaTablesTabs } from '../TemperaturaTablesTabs'

export const metadata = articleTabMetadata(temperaturaPost, 'dados')

export default function TemperaturaDadosPage() {
  return (
    <>
      <div className={styles.articleBody}>
        <p>
          Os números do artigo, mês a mês. Valores em °C. Desde {figures.series.bulletinsStartText},
          provisórios.
        </p>
      </div>
      <TemperaturaTablesTabs />
      <DownloadList downloads={temperaturaDownloads} />
    </>
  )
}

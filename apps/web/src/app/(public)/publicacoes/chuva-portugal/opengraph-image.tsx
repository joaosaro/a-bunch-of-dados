import {
  renderPostShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from '@/components/social/share-image'
import { shareColors } from '@/components/social/ShareCard'
import { mm, monthShort, periodText } from '@/lib/chuva/chuva'
import type { ShareChartSpec } from '@/lib/social/share-chart'

import { chuvaPost, figures } from './article-data'
import { mainlandCalendar } from './chuva-portugal-data'

// O ano normal, mês a mês, não a série desde 2000: a imagem de partilha não pode responder ao palpite do artigo.
const chart: ShareChartSpec = {
  kind: 'lines',
  caption: `Um ano normal no continente (${periodText(figures.normal.from, figures.normal.to)}): chuva por mês`,
  formatValue: (value) => mm(value),
  formatTick: (month) => monthShort(month),
  series: [
    {
      label: 'Normal',
      color: shareColors.brand,
      values: mainlandCalendar.map((row) => ({ x: row.month, y: row.normal })),
    },
  ],
}

export const alt = shareImageAlt(chuvaPost, chart)
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderPostShareImage(chuvaPost, chart)
}

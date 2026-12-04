import {
  renderPostShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from '@/components/social/share-image'
import { shareColors } from '@/components/social/ShareCard'
import { formatDecimal } from '@/lib/format'
import type { ShareChartSpec } from '@/lib/social/share-chart'
import { monthName } from '@/lib/temperatura/temperatura'

import { figures, temperaturaPost } from './article-data'
import { normal1991to2020 } from './temperatura-portugal-data'

// O ano normal, não a subida: a imagem de partilha não pode responder à pergunta do artigo.
const chart: ShareChartSpec = {
  kind: 'lines',
  caption: `Um ano normal no continente (${figures.cycle.years.text}), mês a mês`,
  formatValue: (value) => `${formatDecimal(value)} °C`,
  formatTick: (month) => monthName(month).slice(0, 3),
  series: [
    {
      label: 'Máximas',
      color: shareColors.outlierStrong,
      values: normal1991to2020.map((row) => ({ x: row.month, y: row.tmax })),
    },
    {
      label: 'Mínimas',
      color: shareColors.brand,
      values: normal1991to2020.map((row) => ({ x: row.month, y: row.tmin })),
    },
  ],
}

export const alt = shareImageAlt(temperaturaPost, chart)
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderPostShareImage(temperaturaPost, chart)
}

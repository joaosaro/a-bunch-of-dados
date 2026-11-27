import {
  renderPostShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from '@/components/social/share-image'
import { shareColors } from '@/components/social/ShareCard'
import { formatCurrency } from '@/lib/format'
import type { ShareChartSpec } from '@/lib/social/share-chart'

import { wageData, wagesPost } from './article-data'

const chart: ShareChartSpec = {
  kind: 'lines',
  caption: 'Euros por mês · preços de out. 2024',
  formatValue: (value) => formatCurrency(value),
  series: [
    {
      label: 'Média',
      color: shareColors.secondary,
      values: wageData.map((d) => ({ x: d.year, y: d.meanReal })),
    },
    {
      label: 'Mediana',
      color: shareColors.brand,
      values: wageData.map((d) => ({ x: d.year, y: d.medianReal })),
    },
    {
      label: 'Mínimo',
      color: shareColors.outlierStrong,
      values: wageData.map((d) => ({ x: d.year, y: d.minimumReal })),
    },
  ],
}

export const alt = shareImageAlt(wagesPost, chart)
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderPostShareImage(wagesPost, chart)
}

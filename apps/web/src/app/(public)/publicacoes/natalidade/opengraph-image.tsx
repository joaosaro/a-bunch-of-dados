import {
  renderPostShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from '@/components/social/share-image'
import { shareColors } from '@/components/social/ShareCard'
import { formatDecimal } from '@/lib/format'
import type { ShareChartSpec } from '@/lib/social/share-chart'

import { figures, natalidadePost } from './article-data'
import { annualSeries } from './natalidade-data'

const chart: ShareChartSpec = {
  kind: 'lines',
  caption: `Filhos por mulher (índice sintético de fecundidade, INE), ${figures.years.first}–${figures.years.last}`,
  formatValue: (value) => formatDecimal(value, 2),
  series: [
    {
      label: 'Filhos por mulher',
      color: shareColors.brand,
      values: annualSeries.map((row) => ({ x: row.year, y: row.tfrIne })),
    },
  ],
}

export const alt = shareImageAlt(natalidadePost, chart)
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderPostShareImage(natalidadePost, chart)
}

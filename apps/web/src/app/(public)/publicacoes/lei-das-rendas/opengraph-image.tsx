import {
  renderPostShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from '@/components/social/share-image'
import { shareColors } from '@/components/social/ShareCard'
import { formatNumber } from '@/lib/format'
import type { ShareChartSpec } from '@/lib/social/share-chart'

import { rentLawPost } from './article-data'
import { realRent, realRentBase } from './rent-law-data'

const chart: ShareChartSpec = {
  kind: 'lines',
  caption: `Renda real das casas arrendadas (${realRentBase} = 100), ${realRent[0]!.year}–${realRent.at(-1)!.year}`,
  formatValue: (value) => formatNumber(value, { maximumFractionDigits: 0 }),
  series: [
    {
      label: 'Renda real',
      color: shareColors.brand,
      values: realRent.map((row) => ({ x: row.year, y: row.realRent })),
    },
  ],
}

export const alt = shareImageAlt(rentLawPost, chart)
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderPostShareImage(rentLawPost, chart)
}

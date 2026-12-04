import {
  renderPostShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from '@/components/social/share-image'
import { shareColors } from '@/components/social/ShareCard'
import { formatNumber } from '@/lib/format'
import type { ShareChartSpec } from '@/lib/social/share-chart'

import { figures, oldRentsPost } from './article-data'
import { cutoffYear } from './context-data'

const chart: ShareChartSpec = {
  kind: 'bars',
  caption: `Peso dos contratos até ${cutoffYear} nas casas arrendadas, em %, Censos ${figures.firstYear} e ${figures.lastYear}`,
  color: shareColors.brand,
  highlightColor: shareColors.outlier,
  formatValue: (value) => `${formatNumber(value, { maximumFractionDigits: 1 })}%`,
  values: [
    { x: figures.firstYear, y: figures.share2011 },
    { x: figures.lastYear, y: figures.share2021 },
  ],
}

export const alt = shareImageAlt(oldRentsPost, chart)
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderPostShareImage(oldRentsPost, chart)
}

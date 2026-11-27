import {
  renderPostShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from '@/components/social/share-image'
import { shareColors } from '@/components/social/ShareCard'
import { formatNumber } from '@/lib/format'
import type { ShareChartSpec } from '@/lib/social/share-chart'

import { featuredPost, worldCupGoals } from './article-data'

const chart: ShareChartSpec = {
  kind: 'bars',
  caption: 'Golos por jogo em cada Mundial',
  color: shareColors.brand,
  highlightColor: shareColors.outlier,
  formatValue: (value) => formatNumber(value, { maximumFractionDigits: 2 }),
  values: worldCupGoals.map((d) => ({ x: d.edition, y: d.goalsPerMatch })),
}

export const alt = shareImageAlt(featuredPost, chart)
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderPostShareImage(featuredPost, chart)
}

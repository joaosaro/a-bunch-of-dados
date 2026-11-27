import {
  renderPostShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from '@/components/social/share-image'
import { shareColors } from '@/components/social/ShareCard'
import { formatNumber } from '@/lib/format'
import type { ShareChartSpec } from '@/lib/social/share-chart'

import { evictionsPost } from './article-data'
import { courtEvictionDuration } from './evictions-data'

const chart: ShareChartSpec = {
  kind: 'lines',
  caption: `Duração média das ações de despejo em tribunal, em meses, ${courtEvictionDuration[0]!.year}–${courtEvictionDuration.at(-1)!.year}`,
  formatValue: (value) => formatNumber(value, { maximumFractionDigits: 0 }),
  series: [
    {
      label: 'Meses',
      color: shareColors.brand,
      values: courtEvictionDuration.map((row) => ({ x: row.year, y: row.months })),
    },
  ],
}

export const alt = shareImageAlt(evictionsPost, chart)
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderPostShareImage(evictionsPost, chart)
}

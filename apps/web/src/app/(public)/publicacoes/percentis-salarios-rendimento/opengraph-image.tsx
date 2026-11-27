import {
  renderPostShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from '@/components/social/share-image'
import { shareColors } from '@/components/social/ShareCard'
import { formatCurrency } from '@/lib/format'
import type { ShareChartSpec } from '@/lib/social/share-chart'

import { percentilesPost } from './article-data'
import { wagePercentiles } from './percentile-data'

const percentileSeries = (percentile: number) =>
  wagePercentiles.filter((d) => d.percentile === percentile).map((d) => ({ x: d.year, y: d.real }))

const chart: ShareChartSpec = {
  kind: 'lines',
  caption: 'Ganho mensal · preços de out. 2024',
  formatValue: (value) => formatCurrency(value),
  series: [
    { label: 'P90', color: shareColors.secondary, values: percentileSeries(90) },
    { label: 'P50', color: shareColors.brand, values: percentileSeries(50) },
    { label: 'P10', color: shareColors.outlierStrong, values: percentileSeries(10) },
  ],
}

export const alt = shareImageAlt(percentilesPost, chart)
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderPostShareImage(percentilesPost, chart)
}

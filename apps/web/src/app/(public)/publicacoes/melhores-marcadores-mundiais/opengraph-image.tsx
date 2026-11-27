import { rollup } from 'd3'

import {
  renderPostShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from '@/components/social/share-image'
import { shareColors } from '@/components/social/ShareCard'
import type { ShareChartSpec } from '@/lib/social/share-chart'

import { topScorersPost, worldCupTopScorers } from './article-data'

// Shared top scorers (e.g. six players in 1962) collapse to one bar per edition.
const goalsByEdition = rollup(
  worldCupTopScorers,
  (scorers) => Math.max(...scorers.map((d) => d.goals)),
  (d) => d.edition,
)

const chart: ShareChartSpec = {
  kind: 'bars',
  caption: 'Golos do melhor marcador por Mundial',
  color: shareColors.brand,
  highlightColor: shareColors.outlier,
  formatValue: (value) => `${value} golos`,
  values: Array.from(goalsByEdition, ([x, y]) => ({ x, y })),
}

export const alt = shareImageAlt(topScorersPost, chart)
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderPostShareImage(topScorersPost, chart)
}

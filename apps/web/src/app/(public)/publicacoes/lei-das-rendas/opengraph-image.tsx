import { renderPostShareImage, shareImageAlt, shareImageContentType, shareImageSize } from '@/components/social/share-image'
import { shareColors } from '@/components/social/ShareCard'
import { formatNumber } from '@/lib/charts/format'
import type { ShareChartSpec } from '@/lib/social/share-chart'

import { rentLawPost } from './article-data'
import { comparableFrom, realRent, realRentBase } from './rent-law-data'

// Só desde 1976, o primeiro ano da base atual: o cartão não tem como marcar a base anterior.
const shown = realRent.filter((row) => row.year >= comparableFrom)

const chart: ShareChartSpec = {
  kind: 'lines',
  caption: `Renda real das casas arrendadas (${realRentBase} = 100), ${comparableFrom}–${shown.at(-1)!.year}`,
  formatValue: (value) => formatNumber(value, { maximumFractionDigits: 0 }),
  series: [{ label: 'Renda real', color: shareColors.teal, values: shown.map((row) => ({ x: row.year, y: row.realRent })) }],
}

export const alt = shareImageAlt(rentLawPost, chart)
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderPostShareImage(rentLawPost, chart)
}

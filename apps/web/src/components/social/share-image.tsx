import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { ImageResponse } from 'next/og'

import type { CategoryName } from '@/lib/catalog/categories'
import { layoutShareChart, type ShareChartSpec } from '@/lib/social/share-chart'

import { ShareCard, shareCardSize, shareChartSize, shareLabelWidth } from './ShareCard'

export const shareImageSize = shareCardSize
export const shareImageContentType = 'image/png'

type SharePost = {
  category: CategoryName
  title: string
  summary: string
  date: string
  dataPeriod: string
  source?: string
}

const font = (file: string) => readFile(join(process.cwd(), 'assets/fonts', file))
const fonts = Promise.all([
  font('InterTight-SemiBold.ttf'),
  font('Inter-Regular.ttf'),
  font('Inter-Bold.ttf'),
]).then(([display, regular, bold]) => [
  { name: 'Inter Tight', data: display, weight: 600 as const, style: 'normal' as const },
  { name: 'Inter', data: regular, weight: 400 as const, style: 'normal' as const },
  { name: 'Inter', data: bold, weight: 700 as const, style: 'normal' as const },
])

async function render(card: Parameters<typeof ShareCard>[0]) {
  return new ImageResponse(<ShareCard {...card} />, { ...shareCardSize, fonts: await fonts })
}

export function shareImageAlt(post: Pick<SharePost, 'title'>, chart?: ShareChartSpec) {
  return chart ? `${post.title} — ${chart.caption}` : post.title
}

export function renderPostShareImage(post: SharePost, chart: ShareChartSpec) {
  return render({
    title: post.title,
    summary: post.summary,
    category: post.category,
    meta: [
      post.date,
      `Dados ${post.dataPeriod}`,
      ...(post.source ? [`Fonte: ${post.source}`] : []),
    ],
    chart: {
      caption: chart.caption,
      layout: layoutShareChart(chart, shareChartSize, chart.kind === 'lines' ? shareLabelWidth : 0),
    },
  })
}

export function renderSiteShareImage({ title, summary }: { title: string; summary: string }) {
  return render({ title, summary, meta: ['Histórias visuais com dados', 'Em português'] })
}

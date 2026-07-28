export const socialPresets = {
  instagramPortrait: { width: 1080, height: 1350 },
  instagramCarousel: { width: 1080, height: 1350 },
  xLandscape: { width: 1600, height: 900 },
  openGraph: { width: 1200, height: 630 }
} as const

export type SocialPresetKey = keyof typeof socialPresets

export type SocialExportManifest = {
  contentHash: string
  preset: SocialPresetKey
  rendererKey: string
  rendererVersion: number
  datasetChecksum: string
  state: Record<string, string | number | boolean>
  generatedAt: string
}

import {
  renderSiteShareImage,
  shareImageContentType,
  shareImageSize,
} from '@/components/social/share-image'
import { siteDescription, siteName } from '@/lib/social/metadata'

export const alt = siteName
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderSiteShareImage({ title: siteName, summary: siteDescription })
}

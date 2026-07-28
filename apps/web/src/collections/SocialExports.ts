import type { CollectionConfig } from 'payload'

export const SocialExports: CollectionConfig = {
  slug: 'social_exports',
  admin: {
    useAsTitle: 'contentHash'
  },
  upload: {
    mimeTypes: ['image/png', 'image/svg+xml']
  },
  fields: [
    {
      name: 'post',
      type: 'relationship',
      relationTo: 'posts',
      required: true
    },
    {
      name: 'preset',
      type: 'select',
      required: true,
      options: ['instagramPortrait', 'instagramCarousel', 'xLandscape', 'openGraph']
    },
    {
      name: 'contentHash',
      type: 'text',
      required: true,
      unique: true
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'queued',
      options: ['queued', 'processing', 'ready', 'failed', 'stale']
    },
    {
      name: 'manifest',
      type: 'json',
      required: true
    },
    {
      name: 'lastError',
      type: 'textarea'
    }
  ]
}

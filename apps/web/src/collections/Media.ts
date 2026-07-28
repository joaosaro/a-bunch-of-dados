import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    useAsTitle: 'alt'
  },
  upload: {
    mimeTypes: ['image/avif', 'image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true
    },
    {
      name: 'credit',
      type: 'text'
    },
    {
      name: 'contentHash',
      type: 'text',
      unique: true
    }
  ]
}

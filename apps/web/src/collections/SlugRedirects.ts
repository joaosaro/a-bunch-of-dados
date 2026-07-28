import type { CollectionConfig } from 'payload'

export const SlugRedirects: CollectionConfig = {
  slug: 'slug_redirects',
  admin: {
    useAsTitle: 'from'
  },
  fields: [
    {
      name: 'from',
      type: 'text',
      required: true,
      unique: true
    },
    {
      name: 'to',
      type: 'text',
      required: true
    },
    {
      name: 'resourceType',
      type: 'select',
      required: true,
      options: ['post', 'category', 'tag', 'collection']
    }
  ]
}

import type { CollectionConfig } from 'payload'

export const Sources: CollectionConfig = {
  slug: 'sources',
  admin: {
    useAsTitle: 'title'
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true
    },
    {
      name: 'publisher',
      type: 'text'
    },
    {
      name: 'url',
      type: 'text',
      required: true
    },
    {
      name: 'accessedAt',
      type: 'date',
      required: true
    },
    {
      name: 'license',
      type: 'text'
    },
    {
      name: 'notes',
      type: 'textarea'
    }
  ]
}

import type { CollectionConfig } from 'payload'

export const Datasets: CollectionConfig = {
  slug: 'datasets',
  admin: {
    useAsTitle: 'title'
  },
  upload: {
    mimeTypes: ['text/csv', 'application/json', 'application/octet-stream']
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true
    },
    {
      name: 'version',
      type: 'number',
      required: true,
      defaultValue: 1
    },
    {
      name: 'schemaVersion',
      type: 'number',
      required: true,
      defaultValue: 1
    },
    {
      name: 'checksum',
      type: 'text',
      required: true
    },
    {
      name: 'dataPeriod',
      type: 'text',
      required: true
    },
    {
      name: 'sources',
      type: 'relationship',
      relationTo: 'sources',
      hasMany: true,
      required: true
    },
    {
      name: 'manifest',
      type: 'json',
      required: true
    },
    {
      name: 'isPublic',
      type: 'checkbox',
      defaultValue: false
    }
  ]
}

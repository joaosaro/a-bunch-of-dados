import type { CollectionConfig } from 'payload'

export const Visualisations: CollectionConfig = {
  slug: 'visualisations',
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
      name: 'rendererKey',
      type: 'text',
      required: true
    },
    {
      name: 'rendererVersion',
      type: 'number',
      required: true,
      defaultValue: 1
    },
    {
      name: 'kind',
      type: 'select',
      required: true,
      options: ['bar', 'line', 'map', 'diagram', 'table', 'custom']
    },
    {
      name: 'dataset',
      type: 'relationship',
      relationTo: 'datasets',
      required: true
    },
    {
      name: 'definition',
      type: 'json',
      required: true
    },
    {
      name: 'accessibilitySummary',
      type: 'textarea',
      required: true
    },
    {
      name: 'tableMode',
      type: 'select',
      required: true,
      defaultValue: 'full',
      options: ['full', 'current-state', 'not-applicable']
    },
    {
      name: 'sources',
      type: 'relationship',
      relationTo: 'sources',
      hasMany: true,
      required: true
    }
  ]
}

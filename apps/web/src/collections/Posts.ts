import { assertPublishable } from '@a-bunch-of-data/content-contracts'
import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt']
  },
  versions: {
    drafts: {
      autosave: true,
      schedulePublish: true
    }
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data?._status === 'published') {
          assertPublishable({
            title: data.title,
            summary: data.summary,
            conclusion: data.conclusion,
            dataPeriod: data.dataPeriod,
            primaryCategory: data.primaryCategory,
            primaryVisualisation: data.primaryVisualisation,
            sources: data.sources
          })
        }

        return data
      }
    ]
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true
    },
    {
      name: 'summary',
      type: 'textarea'
    },
    {
      name: 'conclusion',
      type: 'textarea'
    },
    {
      name: 'dataPeriod',
      type: 'text'
    },
    {
      name: 'primaryCategory',
      type: 'relationship',
      relationTo: 'categories'
    },
    {
      name: 'tags',
      type: 'relationship',
      relationTo: 'tags',
      hasMany: true
    },
    {
      name: 'sources',
      type: 'relationship',
      relationTo: 'sources',
      hasMany: true
    },
    {
      name: 'primaryVisualisation',
      type: 'relationship',
      relationTo: 'visualisations'
    },
    {
      name: 'blocks',
      type: 'blocks',
      blocks: [
        {
          slug: 'heading',
          fields: [
            {
              name: 'text',
              type: 'text',
              required: true
            }
          ]
        },
        {
          slug: 'text',
          fields: [
            {
              name: 'body',
              type: 'richText',
              required: true
            }
          ]
        },
        {
          slug: 'callout',
          fields: [
            {
              name: 'body',
              type: 'textarea',
              required: true
            }
          ]
        },
        {
          slug: 'image',
          fields: [
            {
              name: 'media',
              type: 'upload',
              relationTo: 'media',
              required: true
            }
          ]
        },
        {
          slug: 'table',
          fields: [
            {
              name: 'caption',
              type: 'text'
            },
            {
              name: 'data',
              type: 'json',
              required: true
            }
          ]
        },
        {
          slug: 'visualisation',
          fields: [
            {
              name: 'visualisation',
              type: 'relationship',
              relationTo: 'visualisations',
              required: true
            }
          ]
        }
      ]
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        {
          name: 'title',
          type: 'text'
        },
        {
          name: 'description',
          type: 'textarea'
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media'
        }
      ]
    },
    {
      name: 'revisionNote',
      type: 'textarea'
    }
  ]
}

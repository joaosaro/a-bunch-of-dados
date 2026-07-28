import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'

import { Categories } from './collections/Categories'
import { Collections } from './collections/Collections'
import { Datasets } from './collections/Datasets'
import { Media } from './collections/Media'
import { Posts } from './collections/Posts'
import { SlugRedirects } from './collections/SlugRedirects'
import { SocialExports } from './collections/SocialExports'
import { Sources } from './collections/Sources'
import { Tags } from './collections/Tags'
import { Users } from './collections/Users'
import { Visualisations } from './collections/Visualisations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname)
    },
    meta: {
      titleSuffix: ' - A Bunch of Data'
    }
  },
  collections: [
    Users,
    Posts,
    Categories,
    Tags,
    Collections,
    Sources,
    Datasets,
    Visualisations,
    Media,
    SocialExports,
    SlugRedirects
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET ?? '',
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI
    }
  }),
  plugins: [
    s3Storage({
      bucket: process.env.S3_BUCKET ?? '',
      collections: {
        datasets: {
          prefix: 'datasets'
        },
        media: {
          prefix: 'media'
        },
        social_exports: {
          prefix: 'social-exports'
        }
      },
      config: {
        endpoint: process.env.S3_ENDPOINT,
        forcePathStyle: true,
        region: process.env.S3_REGION,
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID ?? '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY ?? ''
        }
      }
    })
  ],
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts')
  }
})

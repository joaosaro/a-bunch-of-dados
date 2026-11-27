import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { PostCard } from '@/components/home/Cards'
import { SiteShell } from '@/components/home/SiteChrome'
import { pluralWord } from '@/lib/format'

import { isNewPost, playlists, postsOf, seriesTitleOf, shellData } from '../../content'
import styles from '../../home.module.css'

type Params = { params: Promise<{ slug: string }> }

export const generateStaticParams = () => playlists.map((playlist) => ({ slug: playlist.slug }))

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const playlist = playlists.find((item) => item.slug === slug)
  return { title: playlist?.title ?? 'Coleção' }
}

export default async function ColecaoPage({ params }: Params) {
  const { slug } = await params
  const playlist = playlists.find((item) => item.slug === slug)
  if (!playlist) {
    notFound()
  }
  const posts = postsOf(playlist)
  const isSeries = playlist.kind === 'serie'

  return (
    <SiteShell active="series" {...shellData}>
      <div className={styles.container}>
        <div className={styles.listHead}>
          <Link className={styles.back} href="/colecoes">
            ← Séries e coleções
          </Link>
          <p className={styles.eyebrow}>{isSeries ? 'Série' : 'Coleção'}</p>
          <h1 className={styles.pageTitle}>{playlist.title}</h1>
          <p className={styles.listLead}>
            {playlist.description} {posts.length}{' '}
            {isSeries
              ? pluralWord(posts.length, 'parte', 'partes')
              : pluralWord(posts.length, 'artigo', 'artigos')}
            {isSeries ? ', por ordem de leitura.' : '.'}
          </p>
        </div>
        <ol className={styles.listGrid}>
          {posts.map((post) => (
            <li key={post.slug}>
              <PostCard
                headingLevel={2}
                isNew={isNewPost(post)}
                post={post}
                seriesTitle={seriesTitleOf(post)}
              />
            </li>
          ))}
        </ol>
      </div>
    </SiteShell>
  )
}

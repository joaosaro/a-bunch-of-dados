import type { Metadata } from 'next'

import { PostCard } from '@/components/home/Cards'
import { SiteShell } from '@/components/home/SiteChrome'

import { allPosts, isNewPost, seriesTitleOf, shellData } from '../content'
import styles from '../home.module.css'

export const metadata: Metadata = { title: 'Arquivo' }

export default function RecentesPage() {
  return (
    <SiteShell active="arquivo" {...shellData}>
      <div className={styles.container}>
        <div className={styles.listHead}>
          <p className={styles.eyebrow}>Arquivo</p>
          <h1 className={styles.pageTitle}>Todos os artigos</h1>
          <p className={styles.listLead}>
            Do mais recente para o mais antigo. {allPosts.length} artigos até hoje.
          </p>
        </div>
        <ul className={styles.listGrid}>
          {allPosts.map((post) => (
            <li key={post.slug}>
              <PostCard
                headingLevel={2}
                isNew={isNewPost(post)}
                post={post}
                seriesTitle={seriesTitleOf(post)}
              />
            </li>
          ))}
        </ul>
      </div>
    </SiteShell>
  )
}

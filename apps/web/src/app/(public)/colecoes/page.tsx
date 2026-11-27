import type { Metadata } from 'next'

import { PlaylistCard } from '@/components/home/Cards'
import { SiteShell } from '@/components/home/SiteChrome'

import { playlists, postsOf, shellData } from '../content'
import styles from '../home.module.css'

export const metadata: Metadata = { title: 'Séries e coleções' }

export default function ColecoesPage() {
  return (
    <SiteShell active="series" {...shellData}>
      <div className={styles.container}>
        <div className={styles.listHead}>
          <p className={styles.eyebrow}>Para ler por ordem ou por tema</p>
          <h1 className={styles.pageTitle}>Séries e coleções</h1>
          <p className={styles.listLead}>
            As séries têm partes e lêem-se por ordem. As coleções juntam artigos de um mesmo tema,
            mesmo de categorias diferentes.
          </p>
        </div>
        <ul className={styles.listGrid}>
          {playlists.map((playlist) => (
            <li key={playlist.slug}>
              <PlaylistCard playlist={playlist} posts={postsOf(playlist)} />
            </li>
          ))}
        </ul>
      </div>
    </SiteShell>
  )
}

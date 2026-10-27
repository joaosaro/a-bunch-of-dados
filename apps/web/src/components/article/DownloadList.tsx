import type { ReactNode } from 'react'

import styles from '@/app/(public)/page.module.css'

export function DownloadList({
  downloads,
  children,
}: {
  downloads: ReadonlyArray<{ label: string; href: string }>
  children?: ReactNode
}) {
  return (
    <section className={styles.sources} aria-labelledby="downloads-title">
      <h2 id="downloads-title">Descarregar os dados</h2>
      <ul>
        {downloads.map((download) => (
          <li key={download.href}>
            <a download href={download.href}>
              {download.label}
            </a>
          </li>
        ))}
      </ul>
      {children}
    </section>
  )
}

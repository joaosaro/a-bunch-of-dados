'use client'

import { useEffect, useRef } from 'react'

import {
  NON_SECTION_SELECTOR,
  SECTION_HEADING_SELECTOR,
  sectionId,
  sectionUrl,
} from '@/lib/article/sections'

import styles from './SectionLinks.module.css'

const COPIED_MS = 2_000

// Place inside an <article>; adds a # link to each section heading that jumps there and copies its address.
export function SectionLinks() {
  const statusRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const status = statusRef.current
    const article = status?.closest('article')

    if (!status || !article) {
      return
    }

    const timers = new Set<ReturnType<typeof setTimeout>>()
    const headings = Array.from(
      article.querySelectorAll<HTMLElement>(SECTION_HEADING_SELECTOR),
    ).filter((heading) => !heading.closest(NON_SECTION_SELECTOR))

    const links = headings.map((heading) => {
      const id = sectionId(heading)
      const link = document.createElement('a')
      link.className = styles.link
      link.href = `#${id}`
      link.textContent = '#'
      link.setAttribute('aria-label', 'Copiar ligação para esta secção')

      // The default jump still runs, so the address bar shows the section too.
      link.addEventListener('click', () => {
        navigator.clipboard?.writeText(sectionUrl(window.location.href, id)).then(
          () => {
            link.dataset.copied = ''
            status.textContent = 'Ligação copiada'
            const timer = setTimeout(() => {
              delete link.dataset.copied
              status.textContent = ''
              timers.delete(timer)
            }, COPIED_MS)
            timers.add(timer)
          },
          () => {},
        )
      })

      heading.append(link)
      return link
    })

    return () => {
      timers.forEach(clearTimeout)
      links.forEach((link) => link.remove())
    }
  }, [])

  return <span aria-live="polite" className={styles.status} ref={statusRef} role="status" />
}

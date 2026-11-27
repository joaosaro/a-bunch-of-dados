'use client'

import { useEffect, useRef } from 'react'

import { scrollProgress } from '@/lib/article/reading'

import styles from './ReadingProgress.module.css'

// Place inside an <article>; the bar tracks how far the reader has scrolled through it.
export function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = barRef.current
    const article = bar?.closest('article')

    if (!bar || !article) {
      return
    }

    let frame = 0

    const update = () => {
      const { top, height } = article.getBoundingClientRect()
      bar.style.transform = `scaleX(${scrollProgress(top, height, window.innerHeight)})`
    }

    const scheduleUpdate = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(scheduleUpdate)
    observer.observe(article)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    update()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [])

  return (
    <div className={styles.track} aria-hidden="true">
      <div className={styles.bar} ref={barRef} />
    </div>
  )
}

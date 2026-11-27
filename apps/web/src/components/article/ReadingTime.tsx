'use client'

import { useEffect, useRef, useState } from 'react'

import {
  estimateReadingMinutes,
  formatReadingTime,
  NON_PROSE_SELECTOR,
} from '@/lib/article/reading'

// Place inside an <article>; estimates reading time from the article's rendered prose.
export function ReadingTime() {
  const ref = useRef<HTMLSpanElement>(null)
  const [minutes, setMinutes] = useState<number>()

  useEffect(() => {
    const article = ref.current?.closest('article')

    if (!article) {
      return
    }

    const prose = article.cloneNode(true) as HTMLElement
    prose.querySelectorAll(NON_PROSE_SELECTOR).forEach((element) => element.remove())
    setMinutes(estimateReadingMinutes(prose.textContent ?? ''))
  }, [])

  return <span ref={ref}>{minutes === undefined ? null : formatReadingTime(minutes)}</span>
}

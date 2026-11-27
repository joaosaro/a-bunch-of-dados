'use client'

import { useEffect, useRef, useState } from 'react'

import { formatNumber } from '@/lib/format'

import styles from '@/app/(public)/page.module.css'

type HeroCounterProps = {
  value: number
  prefix?: string
  suffix?: string
  label: string
  source?: string
  /** Casas decimais do número (1 por omissão). */
  fractionDigits?: number
}

const duration = 1400

/** Contador que sobe até ao valor quando entra no ecrã. Sem animação com movimento reduzido. */
export function HeroCounter({
  value,
  prefix = '',
  suffix = '',
  label,
  source,
  fractionDigits = 1,
}: HeroCounterProps) {
  const digits = { minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits }
  const [shown, setShown] = useState(value)
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    let frame = 0
    setShown(1)

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) {
        return
      }
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration)
        const eased = 1 - (1 - progress) ** 3
        setShown(1 + (value - 1) * eased)
        if (progress < 1) {
          frame = requestAnimationFrame(tick)
        }
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(element)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return (
    <div className={styles.heroNumber}>
      <p aria-hidden="true" className={styles.heroNumberValue} ref={ref}>
        {prefix}
        {formatNumber(shown, digits)}
        {suffix}
      </p>
      <p className={styles.heroNumberLabel}>
        <span className={styles.srOnly}>
          {prefix}
          {formatNumber(value, digits)}
          {suffix}:{' '}
        </span>
        {label}
        {source ? <small className={styles.heroNumberSource}>{source}</small> : null}
      </p>
    </div>
  )
}

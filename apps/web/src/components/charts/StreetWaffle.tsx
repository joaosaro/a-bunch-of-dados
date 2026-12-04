'use client'

import { useEffect, useRef } from 'react'

import {
  createRentedStreetWaffle,
  type StreetGroup,
  type StreetLayout,
  type StreetWaffleHandle,
} from '@/lib/charts/create-rented-street-waffle'

import styles from './StreetWaffle.module.css'

type StreetWaffleProps = {
  groups: readonly StreetGroup[]
  total: number
  /** Prefixo das ids dos padrões (únicas na página). */
  idPrefix: string
  /** Nome acessível: o desenho em si é decorativo e a descrição diz o que ele mostra. */
  label: string
  columns?: number
  layout?: StreetLayout
}

/**
 * Uma rua de casas arrendadas (quadrados) sem moldura: monta o desenho no contentor, volta a desenhá-lo quando a largura
 * muda e acende os grupos quando entra no ecrã (sem animação com movimento reduzido). A moldura, o título e a legenda
 * ficam com quem a usa.
 */
export function StreetWaffle({
  groups,
  total,
  idPrefix,
  label,
  columns,
  layout,
}: StreetWaffleProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const litRef = useRef(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) {
      return
    }
    let handle: StreetWaffleHandle | null = null
    let frame = 0
    let lastWidth = 0

    const draw = () => {
      const width = Math.floor(container.getBoundingClientRect().width)
      if (width <= 0 || width === lastWidth) {
        return
      }
      lastWidth = width
      handle?.destroy()
      handle = createRentedStreetWaffle(container, {
        groups,
        total,
        width,
        idPrefix,
        columns,
        layout,
        startHidden: !litRef.current,
      })
    }
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    })
    resize.observe(container)
    draw()

    // Os grupos acendem-se quando a rua entra no ecrã.
    const visible = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return
        }
        visible.disconnect()
        litRef.current = true
        handle?.light()
      },
      { threshold: 0.4 },
    )
    visible.observe(container)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      visible.disconnect()
      handle?.destroy()
    }
  }, [groups, total, idPrefix, columns, layout])

  return <div aria-label={label} className={styles.waffle} ref={containerRef} role="img" />
}

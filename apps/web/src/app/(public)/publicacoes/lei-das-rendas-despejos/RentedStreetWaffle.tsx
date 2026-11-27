'use client'

import { useEffect, useRef } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import {
  createRentedStreetWaffle,
  type StreetGroup,
  type StreetWaffleHandle,
} from '@/lib/charts/create-rented-street-waffle'

import local from './Despejos.module.css'

type RentedStreetWaffleProps = {
  groups: readonly StreetGroup[]
  total: number
  title: string
  description: string
  caption: string
}

/** V5: uma rua com 1000 casas arrendadas e, num canto, quantos pedidos, desocupações e ações há num ano. */
export function RentedStreetWaffle({
  groups,
  total,
  title,
  description,
  caption,
}: RentedStreetWaffleProps) {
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
        idPrefix: 'rua-1000',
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
  }, [groups, total])

  return (
    <ChartContainer caption={caption} description={description} title={title}>
      <div
        aria-label={`${title}. ${description}`}
        className={local.waffle}
        ref={containerRef}
        role="img"
      />
    </ChartContainer>
  )
}

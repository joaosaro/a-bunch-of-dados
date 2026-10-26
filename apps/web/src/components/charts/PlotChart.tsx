'use client'

import { useEffect, useId, useRef } from 'react'

import { createPlotChart } from '@/lib/charts/create-chart'
import type { ResponsivePlotOptions } from '@/lib/charts/types'

import styles from './PlotChart.module.css'

type PlotChartProps = {
  'aria-description'?: string
  'aria-label': string
  className?: string
  compact?: boolean
  minHeight?: number
  options: ResponsivePlotOptions
}

export function PlotChart({
  'aria-description': ariaDescription,
  'aria-label': ariaLabel,
  className,
  compact = false,
  minHeight = 320,
  options,
}: PlotChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const descriptionId = useId()

  useEffect(() => {
    const container = containerRef.current

    if (!container) return

    let frame = 0

    const draw = () => {
      const width = Math.floor(container.getBoundingClientRect().width)

      if (width <= 0) return

      const chart = createPlotChart(options({ width, compact }))
      chart.classList.add(styles.plot)
      chart.setAttribute('role', 'img')
      chart.setAttribute('aria-label', ariaLabel)

      if (ariaDescription) chart.setAttribute('aria-describedby', descriptionId)

      container.replaceChildren(chart)
    }

    const scheduleDraw = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }

    const observer = new ResizeObserver(scheduleDraw)
    observer.observe(container)
    // Desenha já, no mesmo passo em que a limpeza anterior esvaziou o contentor: sem isto, um gráfico que muda
    // a cada movimento (um controlo deslizante) piscava durante um frame.
    draw()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      container.replaceChildren()
    }
  }, [ariaDescription, ariaLabel, compact, descriptionId, options])

  return (
    <div className={className}>
      <div className={styles.root} ref={containerRef} style={{ minHeight }} />
      {ariaDescription ? (
        <p className={styles.srOnly} id={descriptionId}>
          {ariaDescription}
        </p>
      ) : null}
    </div>
  )
}


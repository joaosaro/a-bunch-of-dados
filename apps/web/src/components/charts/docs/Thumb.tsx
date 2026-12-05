// A small SVG drawing for the docs pages. Fill patterns come from lib/charts/patterns.ts, with ids unique to each
// drawing, so a drawing can use hatch and dots exactly as the charts do.
import { useEffect, useId, useRef, type ReactNode } from 'react'

import {
  createPatternDefs,
  patternFill,
  type PatternKind,
  type PatternSpec,
} from '@/lib/charts/patterns'

import styles from './Thumb.module.css'

type ThumbProps = {
  /** What the drawing shows, for screen readers. Leave out when the text next to it already says it. */
  label?: string
  width?: number
  height?: number
  patterns?: ReadonlyArray<{ kind: PatternKind; color: string }>
  /** Draws the content; `fill(i)` is the fill of pattern i. */
  children: (fill: (index: number) => string) => ReactNode
}

export function Thumb({ label, width = 120, height = 72, patterns = [], children }: ThumbProps) {
  const ref = useRef<SVGSVGElement>(null)
  const prefix = `thumb${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const specs: PatternSpec[] = patterns.map((pattern, index) => ({
    id: `${prefix}-${index}`,
    ...pattern,
  }))
  const specsKey = JSON.stringify(specs)

  useEffect(() => {
    const svg = ref.current
    if (!svg || specs.length === 0) {
      return
    }
    const defs = createPatternDefs(svg.ownerDocument, specs)
    svg.prepend(defs)
    return () => defs.remove()
    // specsKey stands for specs, which is rebuilt on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [specsKey])

  return (
    <svg
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={styles.thumb}
      ref={ref}
      role={label ? 'img' : undefined}
      viewBox={`0 0 ${width} ${height}`}
    >
      {children((index) => patternFill(specs[index]?.id ?? ''))}
    </svg>
  )
}

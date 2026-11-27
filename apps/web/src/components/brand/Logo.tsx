import type { ReactNode } from 'react'

import {
  lockup,
  SMALL_SYMBOL_MAX_PX,
  symbolRegular,
  symbolSmall,
  wordmark,
} from '@/lib/brand/logo-geometry'

export type LogoVariant = 'symbol' | 'wordmark' | 'horizontal' | 'stacked'
export type LogoTone = 'color' | 'mono' | 'reversed'

type LogoProps = {
  /** Which member of the family to draw. */
  variant?: LogoVariant
  /** `color` on white/grey, `reversed` on brand blue, `mono` follows `currentColor` (one-colour print, embossing). */
  tone?: LogoTone
  /** Rendered height in pixels. Symbols at 24 px and below switch to the small drawing automatically. */
  height?: number
  /** Accessible name. Ignored when `decorative` is set. */
  title?: string
  /** Hide from assistive technology when the name is already given by nearby text. */
  decorative?: boolean
  className?: string
}

const TONES: Record<LogoTone, { block: string; dot: string; word: string }> = {
  color: {
    block: 'var(--color-text-brand)',
    dot: 'var(--color-outlier-default)',
    word: 'var(--color-text-brand)',
  },
  reversed: {
    block: 'var(--color-neutral-0)',
    dot: 'var(--color-outlier-default)',
    word: 'var(--color-neutral-0)',
  },
  mono: { block: 'currentColor', dot: 'currentColor', word: 'currentColor' },
}

const STACKED_WORDMARK_SCALE = 0.62

/** The A Bunch of Dados logo: a die five whose top-right pip has escaped one step along the diagonal. */
export function Logo({
  variant = 'horizontal',
  tone = 'color',
  height = 32,
  title = 'A Bunch of Dados',
  decorative = false,
  className,
}: LogoProps) {
  const colors = TONES[tone]
  const symbol = variant === 'symbol' && height <= SMALL_SYMBOL_MAX_PX ? symbolSmall : symbolRegular
  const [, top, size] = symbol.viewBox
  const symbolShapes = (
    <>
      <path d={symbol.block} fill={colors.block} fillRule="evenodd" />
      <path d={symbol.dot} fill={colors.dot} />
    </>
  )
  const word = <path d={wordmark.path} fill={colors.word} />

  let viewBox: string
  let content: ReactNode
  switch (variant) {
    case 'symbol': {
      viewBox = symbol.viewBox.join(' ')
      content = symbolShapes
      break
    }
    case 'wordmark': {
      viewBox = `0 ${-wordmark.height} ${wordmark.width} ${wordmark.height * 1.25}`
      content = word
      break
    }
    case 'horizontal': {
      viewBox = `0 ${top} ${lockup.width} ${lockup.height}`
      content = (
        <>
          {symbolShapes}
          <g
            transform={`translate(${size + lockup.gap} ${symbol.blockSize}) scale(${lockup.wordmarkScale})`}
          >
            {word}
          </g>
        </>
      )
      break
    }
    case 'stacked': {
      const wordWidth = wordmark.width * STACKED_WORDMARK_SCALE
      const width = Math.max(wordWidth, size)
      const baseline =
        symbol.blockSize + symbol.step * 1.4 + symbol.blockSize * STACKED_WORDMARK_SCALE
      viewBox = `0 ${top} ${width} ${baseline - top + 2}`
      content = (
        <>
          <g transform={`translate(${(width - size) / 2} 0)`}>{symbolShapes}</g>
          <g
            transform={`translate(${(width - wordWidth) / 2} ${baseline}) scale(${STACKED_WORDMARK_SCALE})`}
          >
            {word}
          </g>
        </>
      )
      break
    }
  }

  const [, , vbWidth, vbHeight] = viewBox.split(' ').map(Number)
  const a11y = decorative ? { 'aria-hidden': true as const } : { role: 'img', 'aria-label': title }
  return (
    <svg
      className={className}
      height={height}
      viewBox={viewBox}
      width={(height * vbWidth) / vbHeight}
      xmlns="http://www.w3.org/2000/svg"
      {...a11y}
    >
      {content}
    </svg>
  )
}

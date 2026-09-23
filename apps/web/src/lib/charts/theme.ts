import type { PlotOptions } from '@observablehq/plot'

export const chartColors = {
  primary: 'var(--chart-primary)',
  comparison: 'var(--chart-comparison)',
  highlight: 'var(--chart-highlight)',
  grid: 'var(--chart-grid)',
  muted: 'var(--chart-muted)',
  text: 'var(--chart-text)',
} as const

export function chartMargins(width: number) {
  const narrow = width < 560

  return {
    marginTop: narrow ? 30 : 36,
    marginRight: narrow ? 52 : 72,
    marginBottom: 48,
    marginLeft: narrow ? 48 : 58,
  }
}

export function withChartTheme(options: PlotOptions): PlotOptions {
  return {
    style: {
      background: 'transparent',
      color: chartColors.text,
      fontFamily: 'inherit',
      fontSize: '12px',
    },
    ...options,
  }
}


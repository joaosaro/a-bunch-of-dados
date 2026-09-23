import type { PlotOptions } from '@observablehq/plot'

export type ChartSize = {
  width: number
  compact: boolean
}

export type ResponsivePlotOptions = (size: ChartSize) => PlotOptions


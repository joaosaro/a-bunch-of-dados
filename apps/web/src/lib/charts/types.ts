import type { PlotOptions } from '@observablehq/plot'

export type ChartSize = {
  width: number
}

export type ResponsivePlotOptions = (size: ChartSize) => PlotOptions


import * as Plot from '@observablehq/plot'
import type { PlotOptions } from '@observablehq/plot'

import { withChartTheme } from './theme'

/** Creates Plot's native SVG/HTML output without depending on React. */
export function createPlotChart(options: PlotOptions): HTMLElement | SVGSVGElement {
  return Plot.plot(withChartTheme(options))
}


// Cor por ano num gradiente contínuo entre âncoras, interpolado em OKLab (para a luminosidade variar de forma
// uniforme e sem passar por cores mais vivas do que as âncoras). Sem DOM nem React.

export type ColorStop = readonly [year: number, hex: string]

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
const fromLinear = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)

function hexToRgb(hex: string) {
  const value = hex.replace('#', '')
  return [0, 2, 4].map((index) => Number.parseInt(value.slice(index, index + 2), 16) / 255) as [
    number,
    number,
    number,
  ]
}

/** OKLab de uma cor em hexadecimal: [L, a, b], com L de 0 (preto) a 1 (branco). */
export function oklab(hex: string): [number, number, number] {
  const [r, g, b] = hexToRgb(hex).map(toLinear) as [number, number, number]
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ]
}

function oklabToHex([L, a, b]: readonly [number, number, number]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
  return `#${rgb
    .map((channel) =>
      Math.round(Math.min(1, Math.max(0, fromLinear(channel))) * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`
}

/** Contraste WCAG 2 entre duas cores (1 a 21). */
export function contrastRatio(foreground: string, background: string) {
  const luminance = (hex: string) => {
    const [r, g, b] = hexToRgb(hex).map(toLinear) as [number, number, number]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const [high, low] = [luminance(foreground), luminance(background)].sort((x, y) => y - x) as [
    number,
    number,
  ]
  return (high + 0.05) / (low + 0.05)
}

/**
 * A cor de um ano: interpolação em OKLab entre as âncoras (por ordem de ano); antes da primeira e depois da última,
 * a cor da ponta.
 */
export function yearColor(stops: readonly ColorStop[], year: number) {
  const first = stops[0]
  const last = stops.at(-1)
  if (!first || !last) {
    throw new Error('A escala de cor precisa de pelo menos uma âncora.')
  }
  if (year <= first[0]) {
    return first[1]
  }
  for (let index = 0; index + 1 < stops.length; index += 1) {
    const [fromYear, fromHex] = stops[index]!
    const [toYear, toHex] = stops[index + 1]!
    if (year <= toYear) {
      const t = (year - fromYear) / (toYear - fromYear)
      const a = oklab(fromHex)
      const b = oklab(toHex)
      return oklabToHex([
        a[0] + t * (b[0] - a[0]),
        a[1] + t * (b[1] - a[1]),
        a[2] + t * (b[2] - a[2]),
      ])
    }
  }
  return last[1]
}

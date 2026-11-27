const channel = (hex: string, index: 0 | 1 | 2) =>
  parseInt(hex.slice(1 + index * 2, 3 + index * 2), 16) / 255

/** Valores de tabela (0 a 1) por canal para um duotone: do escuro (tinta) ao claro (fundo), com um meio-termo. */
export function duotoneTable(ink: string, tint: string): { r: string; g: string; b: string } {
  const stops = ([0, 1, 2] as const).map((index) => {
    const from = channel(ink, index)
    const to = channel(tint, index)
    return [from, (from + to) / 2, to].map((value) => value.toFixed(3)).join(' ')
  })
  return { r: stops[0]!, g: stops[1]!, b: stops[2]! }
}

// Padrões de preenchimento (riscado, pontilhado) para distinguir grupos sem depender só da cor. Servem aos gráficos do
// Plot (como marca que só desenha as definições) e aos desenhados com D3 (`appendPatternDefs`).

export type PatternKind = 'solid' | 'hatch' | 'dots'

export type PatternSpec = { id: string; kind: PatternKind; color: string }

const svgNs = 'http://www.w3.org/2000/svg'

function element(doc: Document, name: string, attributes: Record<string, string | number>) {
  const node = doc.createElementNS(svgNs, name)
  for (const [key, value] of Object.entries(attributes)) {
    node.setAttribute(key, String(value))
  }
  return node
}

/** `<defs>` com um `<pattern>` por especificação. As cores vão em `style` para aceitarem variáveis CSS. */
export function createPatternDefs(doc: Document, patterns: readonly PatternSpec[]): SVGDefsElement {
  const defs = element(doc, 'defs', {}) as SVGDefsElement
  for (const { id, kind, color } of patterns) {
    const pattern = element(doc, 'pattern', {
      id,
      width: 6,
      height: 6,
      patternUnits: 'userSpaceOnUse',
    })
    if (kind === 'hatch') {
      pattern.setAttribute('patternTransform', 'rotate(45)')
    }
    const background = element(doc, 'rect', { width: 6, height: 6 })
    background.setAttribute('style', `fill: ${color}; fill-opacity: ${kind === 'solid' ? 1 : 0.22}`)
    pattern.append(background)
    if (kind === 'hatch') {
      const stripe = element(doc, 'rect', { width: 2.6, height: 6 })
      stripe.setAttribute('style', `fill: ${color}`)
      pattern.append(stripe)
    } else if (kind === 'dots') {
      const dot = element(doc, 'circle', { cx: 3, cy: 3, r: 1.5 })
      dot.setAttribute('style', `fill: ${color}`)
      pattern.append(dot)
    }
    defs.append(pattern)
  }
  return defs
}

/** Junta as definições a um SVG já criado (gráficos D3). */
export function appendPatternDefs(svg: SVGSVGElement, patterns: readonly PatternSpec[]) {
  svg.prepend(createPatternDefs(svg.ownerDocument, patterns))
}

/**
 * Marca do Plot que só acrescenta as definições dos padrões ao SVG; as outras marcas usam `fill: url(#id)`.
 * As ids têm de ser únicas na página: cada gráfico usa um prefixo seu.
 */
export function patternDefsMark(patterns: readonly PatternSpec[]) {
  return (
    _index: unknown,
    _scales: unknown,
    _values: unknown,
    _dimensions: unknown,
    context: { document: Document },
  ) => {
    const group = context.document.createElementNS(svgNs, 'g') as SVGGElement
    group.append(createPatternDefs(context.document, patterns))
    return group
  }
}

export const patternFill = (id: string) => `url(#${id})`

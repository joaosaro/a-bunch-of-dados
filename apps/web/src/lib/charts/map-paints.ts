// As cores do mapa das ligas, sem d3: o componente do leitor também as usa.

/** As cores dos três formatos (azul e coral da marca, mais um âmbar): três tons afastados. O padrão distingue-os sem a cor. */
export const formatPaints = {
  'duas-voltas': { kind: 'solid', base: '#85a2d4', mark: '#85a2d4' },
  'mais-voltas': { kind: 'hatch', base: '#fdeebf', mark: '#dba520' },
  'fase-final': { kind: 'dots', base: '#fdb4a6', mark: '#b23b21' },
} as const
/** Os tons da vista por número de clubes, do menor para o maior: um verde, para não lembrar nenhum formato. */
export const sizePaints = ['#cbe5c0', '#a3cf94', '#78b567', '#4f9443'] as const
/** Os países que não entram: cinzento liso, sem número. */
export const contextPaint = '#e3e7ee'

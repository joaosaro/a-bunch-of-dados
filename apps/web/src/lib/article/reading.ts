// Silent reading speed for non-fiction in Portuguese sits a little under English averages.
export const WORDS_PER_MINUTE = 200

// Charts, tables and navigation are scanned rather than read, so they do not count as prose.
// A <noscript> fallback is markup text when JavaScript runs, so it is left out too.
export const NON_PROSE_SELECTOR = 'table, svg, nav, script, style, noscript, [aria-hidden="true"]'

export function countWords(text: string) {
  return text.match(/[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu)?.length ?? 0
}

export function estimateReadingMinutes(text: string, wordsPerMinute = WORDS_PER_MINUTE) {
  return Math.max(1, Math.round(countWords(text) / wordsPerMinute))
}

export function formatReadingTime(minutes: number) {
  return `${minutes} min de leitura`
}

// 0 when the top of the content reaches the top of the viewport, 1 when its end becomes visible.
export function scrollProgress(top: number, height: number, viewportHeight: number) {
  const scrollable = height - viewportHeight

  if (scrollable <= 0) {
    return top <= 0 ? 1 : 0
  }

  return Math.min(1, Math.max(0, -top / scrollable))
}

import { useEffect } from 'react'

// Browser back/forward restores its own scroll position; remember that a traversal just happened.
let traversed = false
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    traversed = true
  })
}

// A reloaded or restored document restores scroll itself while it is still loading.
const RESTORE_WINDOW_MS = 5_000

function isRestoringDocument() {
  const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]

  return (
    performance.now() < RESTORE_WINDOW_MS && entry?.type !== undefined && entry.type !== 'navigate'
  )
}

/**
 * Next.js only resets scroll when the first element of the new page is outside the viewport. Articles start
 * with a figure below the layout header, so arriving from a half-scrolled page keeps the old offset and the
 * title is cut off. Scroll to the top when the article changes, except for hashes and back/forward.
 */
export function useScrollToTopOnArrival(key: string | undefined) {
  useEffect(() => {
    const wasTraversal = traversed
    traversed = false

    if (wasTraversal || window.location.hash || isRestoringDocument()) {
      return
    }

    window.scrollTo(0, 0)
  }, [key])
}

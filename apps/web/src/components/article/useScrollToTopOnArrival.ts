import { useEffect } from 'react'

// Browser back/forward restores its own scroll position; remember that a traversal just happened.
let traversed = false
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    traversed = true
  })
}

// A document that is still loading restores scroll itself (reload, session restore).
const HARD_LOAD_MS = 5_000

/**
 * Next.js only resets scroll when the first element of the new page is outside the viewport. Articles start
 * with a figure below the layout header, so arriving from a half-scrolled page keeps the old offset and the
 * title is cut off. Scroll to the top when the article changes, except for hashes and back/forward.
 */
export function useScrollToTopOnArrival(key: string | undefined) {
  useEffect(() => {
    const wasTraversal = traversed
    traversed = false

    if (wasTraversal || window.location.hash || performance.now() < HARD_LOAD_MS) return

    window.scrollTo(0, 0)
  }, [key])
}

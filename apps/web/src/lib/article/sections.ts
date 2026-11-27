// Headings with an id are shareable sections; asides and navigation only point elsewhere.
export const SECTION_HEADING_SELECTOR = 'h2[id], h3[id]'
export const NON_SECTION_SELECTOR = 'aside, nav'

// A heading that titles a section with its own id shares that id, which is the one the table of contents uses.
export function sectionId(heading: {
  id: string
  parentElement: { tagName: string; id: string } | null
}) {
  const parent = heading.parentElement

  return parent?.tagName === 'SECTION' && parent.id ? parent.id : heading.id
}

export function sectionUrl(pageUrl: string, id: string) {
  const url = new URL(pageUrl)
  url.hash = id

  return url.toString()
}

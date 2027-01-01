import { useEffect, useState } from 'react'
import { CONCEPTS, type ConceptId, type ConceptPage } from '../data/concepts'

export const STUDIO_DEMO_HASH = '#studio-demo'

const CONCEPT_PAGES: ConceptPage[] = ['home', 'timetable', 'offer', 'booking']

function readHash() {
  return window.location.hash || ''
}

export function useHashRoute() {
  const [hash, setHash] = useState(readHash)

  useEffect(() => {
    const sync = () => setHash(readHash())
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  return hash
}

export function isStudioDemoHash(hash: string) {
  return hash === STUDIO_DEMO_HASH
}

export type ConceptRoute = {
  id: ConceptId
  page: ConceptPage
}

export function parseConceptHash(hash: string): ConceptRoute | null {
  const value = hash.replace(/^#/, '')
  const match = /^concept-(reformer|hot-yoga|minimal-yoga)(?:\/(home|timetable|offer|booking))?$/.exec(
    value,
  )
  if (!match) return null
  const id = match[1] as ConceptId
  const page = (match[2] as ConceptPage | undefined) ?? 'home'
  if (!CONCEPTS[id] || !CONCEPT_PAGES.includes(page)) return null
  return { id, page }
}

export function conceptHash(id: ConceptId, page: ConceptPage = 'home') {
  return page === 'home' ? `#concept-${id}` : `#concept-${id}/${page}`
}

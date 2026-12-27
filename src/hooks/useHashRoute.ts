import { useEffect, useState } from 'react'

export const STUDIO_DEMO_HASH = '#studio-demo'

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

import { useEffect, useState } from 'react'

function detectHero3D() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (window.matchMedia('(max-width: 1023px)').matches) return false
  if (window.matchMedia('(pointer: coarse)').matches) return false

  const nav = navigator as Navigator & {
    deviceMemory?: number
    connection?: { saveData?: boolean }
  }
  if (nav.connection?.saveData) return false
  if ((nav.hardwareConcurrency ?? 8) <= 2) return false
  if ((nav.deviceMemory ?? 8) <= 2) return false

  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

export function useCanUseHero3D() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const update = () => setEnabled(detectHero3D())
    update()

    const queries = [
      window.matchMedia('(prefers-reduced-motion: reduce)'),
      window.matchMedia('(max-width: 1023px)'),
      window.matchMedia('(pointer: coarse)'),
    ]
    queries.forEach((query) => query.addEventListener('change', update))
    return () => queries.forEach((query) => query.removeEventListener('change', update))
  }, [])

  return enabled
}

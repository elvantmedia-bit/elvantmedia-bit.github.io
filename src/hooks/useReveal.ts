import { useEffect, useRef } from 'react'

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) {
      node.classList.add('is-visible')
      return
    }

    const showIfVisible = () => {
      const rect = node.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 40) {
        node.classList.add('is-visible')
        return true
      }
      return false
    }

    if (showIfVisible()) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.classList.add('is-visible')
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
    )

    const onScroll = () => {
      if (showIfVisible()) {
        observer.disconnect()
        window.removeEventListener('scroll', onScroll)
      }
    }

    const onFocus = () => {
      node.classList.add('is-visible')
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }

    observer.observe(node)
    window.addEventListener('scroll', onScroll, { passive: true })
    node.addEventListener('focusin', onFocus)
    const timers = [120, 480, 1100].map((delay) => window.setTimeout(onScroll, delay))
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      node.removeEventListener('focusin', onFocus)
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  return ref
}

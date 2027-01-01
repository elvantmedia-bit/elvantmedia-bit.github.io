import { useEffect, useRef, type PointerEvent } from 'react'
import { CONCEPTS } from '../data/concepts'
import { StudioPhoto } from './StudioPhoto'

const MIRA = CONCEPTS.reformer
const NOOR = CONCEPTS['hot-yoga']

export function HeroDevices() {
  const stageRef = useRef<HTMLDivElement>(null)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const frame = useRef(0)

  useEffect(() => {
    const node = stageRef.current
    if (!node) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const wide = window.matchMedia('(min-width: 1024px)')

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.12
      current.current.y += (target.current.y - current.current.y) * 0.12
      const enabled = !reduced.matches && fine.matches && wide.matches
      const x = enabled ? current.current.x : 0
      const y = enabled ? current.current.y : 0
      node.style.setProperty('--tilt-x', `${(-y * 3).toFixed(2)}deg`)
      node.style.setProperty('--tilt-y', `${(x * 3).toFixed(2)}deg`)
      node.style.setProperty('--shift-x', `${(x * 8).toFixed(2)}px`)
      node.style.setProperty('--shift-y', `${(y * 6).toFixed(2)}px`)
      frame.current = window.requestAnimationFrame(tick)
    }

    frame.current = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame.current)
  }, [])

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    target.current = {
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    }
  }

  function handleLeave() {
    target.current = { x: 0, y: 0 }
  }

  return (
    <div
      className="hero-devices"
      ref={stageRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div className="device-tablet" aria-hidden="true">
        <DeviceScreen
          name={NOOR.heroImage}
          alt={NOOR.galleryAlt}
          brand={NOOR.name}
          headline="A clear first visit."
          tone="dark"
        />
      </div>
      <div className="device-browser">
        <div className="browser-bar" aria-hidden="true">
          <span className="browser-dot" />
          <span className="browser-dot" />
          <span className="browser-dot" />
          <span className="browser-url">mirareformer.example</span>
        </div>
        <DeviceScreen
          name={MIRA.heroImage}
          alt={MIRA.galleryAlt}
          brand={MIRA.name}
          headline={MIRA.headline}
        />
      </div>
      <div className="device-phone" aria-hidden="true">
        <div className="phone-bar" />
        <DeviceScreen
          name={MIRA.heroImage}
          alt={MIRA.galleryAlt}
          brand={MIRA.name}
          headline="Book a class."
          compact
        />
      </div>
      <p className="device-note">Fictional concept studios</p>
    </div>
  )
}

function DeviceScreen({
  name,
  alt,
  brand,
  headline,
  tone = 'light',
  compact = false,
}: {
  name: typeof MIRA.heroImage
  alt: string
  brand: string
  headline: string
  tone?: 'light' | 'dark'
  compact?: boolean
}) {
  return (
    <div className={`device-screen device-photo ${tone === 'dark' ? 'is-dark' : ''} ${compact ? 'is-compact' : ''}`}>
      <StudioPhoto name={name} alt={alt} sizes="(max-width: 1023px) 100vw, 36vw" eager />
      <div className="device-photo-copy">
        <p>{brand}</p>
        <p className="device-photo-headline">{headline}</p>
      </div>
    </div>
  )
}

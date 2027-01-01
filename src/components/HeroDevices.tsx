import { useEffect, useRef, type PointerEvent } from 'react'
import { StudioSitePreview } from './StudioSitePreview'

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
    const wide = window.matchMedia('(min-width: 980px)')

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
        <div className="device-screen">
          <StudioSitePreview view="home" mode="after" compact theme="botanical" />
        </div>
      </div>
      <div className="device-browser">
        <div className="browser-bar" aria-hidden="true">
          <span className="browser-dot" />
          <span className="browser-dot" />
          <span className="browser-dot" />
          <span className="browser-url">mirareformer.example</span>
        </div>
        <div className="device-screen">
          <StudioSitePreview view="home" mode="after" theme="reformer" />
        </div>
      </div>
      <div className="device-phone" aria-hidden="true">
        <div className="phone-bar" />
        <div className="device-screen">
          <StudioSitePreview view="home" mode="after" compact theme="reformer" />
        </div>
      </div>
      <p className="device-note">Fictional concept studios</p>
    </div>
  )
}

import { lazy, Suspense, useRef, useState, type PointerEvent } from 'react'
import { LINKS } from '../content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { CanvasGuard } from './CanvasGuard'
import { StudioSitePreview } from './StudioSitePreview'

const HeroScene = lazy(() =>
  import('./HeroScene').then((module) => ({ default: module.HeroScene })),
)

export function Hero() {
  const reduced = usePrefersReducedMotion()
  const stage = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType === 'touch' || !stage.current) return
    const rect = stage.current.getBoundingClientRect()
    setTilt({
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    })
  }

  const deviceTransform = reduced
    ? undefined
    : `rotateY(${tilt.x * 14}deg) rotateX(${-tilt.y * 10}deg)`

  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">Website studio · Pilates & yoga · UK</p>
          <h1>
            Websites that move
            <br />
            your studio <span className="italic-accent">forward.</span>
          </h1>
          <p className="lede">
            Elvant Media builds websites for independent Pilates and yoga studios. Clear timetables,
            a visible intro offer, and a simple path into the booking system you already use.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={LINKS.enquiry} target="_blank" rel="noreferrer">
              Get your free website preview
            </a>
            <a className="btn btn-secondary" href="#experience">
              Explore our work
            </a>
          </div>
          <p className="hero-meta">
            <span>Free personal preview</span>
            <span>Founding website build £149</span>
            <span>No obligation to proceed</span>
          </p>
        </div>

        <div
          className="hero-visual"
          onPointerMove={handleMove}
          onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        >
          <CanvasGuard>
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          </CanvasGuard>
          <div className="hero-stage" ref={stage}>
            <div className="hero-device" style={{ transform: deviceTransform }}>
              <div className="monitor">
                <div className="monitor-bar" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="monitor-screen">
                  <StudioSitePreview view="home" mode="after" />
                </div>
              </div>
              <div className="monitor-stand" aria-hidden="true" />
            </div>
            <p className="hero-caption">
              Concept demonstration · fictional studio website, not a client project
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

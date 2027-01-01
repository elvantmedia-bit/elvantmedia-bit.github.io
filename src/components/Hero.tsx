import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { LINKS } from '../content'
import { useCanUseHero3D } from '../hooks/useCanUseHero3D'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { CanvasGuard } from './CanvasGuard'
import { StudioPhoto } from './StudioPhoto'
import { StudioSitePreview } from './StudioSitePreview'

const HeroScene = lazy(() =>
  import('./HeroScene').then((module) => ({ default: module.HeroScene })),
)

export function Hero() {
  const reduced = usePrefersReducedMotion()
  const can3d = useCanUseHero3D()
  const heroRef = useRef<HTMLElement>(null)
  const progressRef = useRef(0)
  const [sceneReady, setSceneReady] = useState(false)
  const [mockupVisible, setMockupVisible] = useState(true)

  useEffect(() => {
    if (!can3d || reduced) {
      setMockupVisible(true)
      return
    }

    const update = () => {
      const node = heroRef.current
      if (!node) return
      const rect = node.getBoundingClientRect()
      const travel = Math.max(node.offsetHeight - window.innerHeight, 1)
      const progress = Math.min(Math.max(-rect.top / travel, 0), 1)
      progressRef.current = progress
      setMockupVisible(progress > 0.28)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [can3d, reduced])

  const cinematic = can3d && !reduced

  return (
    <section className={`hero ${cinematic ? 'is-cinematic' : ''}`} id="top" ref={heroRef}>
      <div className="hero-pin">
        <div className="wrap hero-grid">
          <div className="hero-copy">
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
              <a className="btn btn-secondary" href="#concept-work">
                Explore our work
              </a>
            </div>
            <p className="hero-meta">
              <span>Free personal preview</span>
              <span>Founding website build £149</span>
              <span>No obligation to proceed</span>
            </p>
          </div>

          <div className="hero-visual">
            <div className={`hero-poster ${sceneReady && cinematic ? 'is-hidden' : ''}`}>
              <StudioPhoto
                name="hero-poster"
                alt="Warm reformer studio with a row of reformers in soft daylight"
                eager
                sizes="(max-width: 899px) 100vw, 48vw"
              />
            </div>
            {cinematic ? (
              <CanvasGuard>
                <Suspense fallback={null}>
                  <HeroScene progressRef={progressRef} onReady={() => setSceneReady(true)} />
                </Suspense>
              </CanvasGuard>
            ) : null}
            <div className={`hero-mockup ${mockupVisible ? 'is-visible' : ''}`}>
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
            </div>
            <p className="hero-caption">
              Concept demonstration · fictional studio website, not a client project
            </p>
            {cinematic ? <p className="hero-scroll-hint">Scroll to walk through the studio</p> : null}
          </div>
        </div>
      </div>
    </section>
  )
}

import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { LINKS } from '../content'
import { useCanUseHero3D } from '../hooks/useCanUseHero3D'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { CanvasGuard } from './CanvasGuard'
import { StudioPhoto } from './StudioPhoto'

const HeroScene = lazy(() =>
  import('./HeroScene').then((module) => ({ default: module.HeroScene })),
)

export function Hero() {
  const reduced = usePrefersReducedMotion()
  const can3d = useCanUseHero3D()
  const heroRef = useRef<HTMLElement>(null)
  const progressRef = useRef(0)
  const [sceneReady, setSceneReady] = useState(false)

  useEffect(() => {
    if (!can3d || reduced) return

    const update = () => {
      const node = heroRef.current
      if (!node) return
      const rect = node.getBoundingClientRect()
      const travel = Math.max(node.offsetHeight - window.innerHeight, 1)
      const progress = Math.min(Math.max(-rect.top / travel, 0), 1)
      progressRef.current = progress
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
        {cinematic ? (
          <div className="hero-backdrop">
            <div className={`hero-poster ${sceneReady ? 'is-hidden' : ''}`}>
              <StudioPhoto
                name="hero-studio"
                alt="Warm reformer studio with a row of reformers in soft daylight"
                eager
                sizes="100vw"
              />
            </div>
            <CanvasGuard>
              <Suspense fallback={null}>
                <HeroScene progressRef={progressRef} onReady={() => setSceneReady(true)} />
              </Suspense>
            </CanvasGuard>
            <div className="hero-grade" aria-hidden="true" />
          </div>
        ) : null}

        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Website studio · Pilates & yoga · UK</p>
            <h1>
              <span>Websites that move</span>{' '}
              <span>
                your studio <span className="italic-accent">forward.</span>
              </span>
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
              <span>Free personalised preview</span>
              <span>Founding website build £149</span>
              <span>No obligation to proceed</span>
            </p>
          </div>

          {cinematic ? (
            <div className="hero-visual-spacer" aria-hidden="true" />
          ) : (
            <div className="hero-visual">
              <picture>
                <source
                  media="(max-width: 899px)"
                  type="image/avif"
                  srcSet="./images/hero-composite-mobile.avif"
                />
                <source
                  media="(max-width: 899px)"
                  type="image/webp"
                  srcSet="./images/hero-composite-mobile.webp"
                />
                <source type="image/avif" srcSet="./images/hero-composite.avif" />
                <img
                  src="./images/hero-composite.webp"
                  alt="Studio photograph with a laptop showing the Mira Reformer concept website"
                  width={1600}
                  height={1066}
                  decoding="async"
                />
              </picture>
              <p className="hero-caption">
                Fictional concept website, not a client project
              </p>
            </div>
          )}
        </div>

        {cinematic ? (
          <>
            <p className="hero-caption">
              Fictional concept website, not a client project
            </p>
            <p className="hero-scroll-hint" aria-hidden="true">
              <span className="hero-scroll-line" />
              Scroll
            </p>
          </>
        ) : null}
      </div>
    </section>
  )
}

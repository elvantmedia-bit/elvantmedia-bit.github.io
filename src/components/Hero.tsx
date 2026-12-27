import { lazy, Suspense, useEffect, useRef, useState, type PointerEvent } from 'react'
import { LINKS, REPORT_METRICS } from '../content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { PhonePreview, type StudioTheme } from './PhonePreview'

const THEMES: { id: StudioTheme; label: string }[] = [
  { id: 'reformer', label: 'Warm Reformer' },
  { id: 'botanical', label: 'Botanical Yoga' },
  { id: 'loft', label: 'Minimalist Loft' },
]

const HeroScene = lazy(() =>
  import('./HeroScene').then((module) => ({ default: module.HeroScene })),
)

export function Hero() {
  const reduced = usePrefersReducedMotion()
  const stage = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [scrollShift, setScrollShift] = useState(0)
  const [theme, setTheme] = useState<StudioTheme>('reformer')

  useEffect(() => {
    if (reduced) return
    const onScroll = () => {
      const y = Math.min(window.scrollY, 420)
      setScrollShift(y * 0.04)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reduced])

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType === 'touch' || !stage.current) return
    const rect = stage.current.getBoundingClientRect()
    setTilt({
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    })
  }

  function handleLeave() {
    setTilt({ x: 0, y: 0 })
  }

  const phoneTransform = reduced
    ? undefined
    : `rotateY(${tilt.x * 16}deg) rotateX(${-tilt.y * 12}deg) translateY(${scrollShift}px)`
  const reportTransform = reduced
    ? undefined
    : `translate3d(${tilt.x * -18}px, ${tilt.y * -12 - scrollShift * 0.4}px, 30px)`
  const approvalTransform = reduced
    ? undefined
    : `translate3d(${tilt.x * 16}px, ${tilt.y * 10 + scrollShift * 0.25}px, 40px)`

  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">Instagram & studio websites · Pilates & yoga · UK-wide</p>
          <h1>
            Your studio
            <br />
            deserves a
            <br />
            <span className="italic-accent">beautiful</span>
            <br />
            Instagram and website.
          </h1>
          <p className="lede">
            Instagram management for independent Pilates and yoga studios, with a custom studio
            website from Growth (£275/month). Created for your studio. Approved by you.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={LINKS.enquiry} target="_blank" rel="noreferrer">
              Start a conversation
            </a>
            <a className="btn btn-secondary" href="#studio-demo">
              Open 3D Studio Demo
            </a>
            <a className="btn btn-secondary" href="#pricing">
              See packages
            </a>
          </div>
        </div>

        <div
          className="hero-visual"
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
        >
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
          <div className="hero-stage" ref={stage}>
            <div className="orbit-line" />
            <aside className="float-card report-card" style={{ transform: reportTransform }}>
              <p className="card-kicker">Monthly report</p>
              <h3>Your month, in real numbers</h3>
              {REPORT_METRICS.map((metric) => (
                <div className="metric-row" key={metric.label}>
                  <span>{metric.label}</span>
                  <div className="metric-bar">
                    <span style={{ width: metric.width }} />
                  </div>
                </div>
              ))}
              <p className="card-note">Illustrative layout · figures come from your insights</p>
            </aside>
            <div style={{ transform: phoneTransform, transformStyle: 'preserve-3d' }}>
              <PhonePreview theme={theme} />
            </div>
            <div className="theme-switcher" role="group" aria-label="Illustrative studio aesthetic">
              {THEMES.map((item) => (
                <button
                  key={item.id}
                  className={`theme-pill ${theme === item.id ? 'is-active' : ''}`}
                  type="button"
                  aria-pressed={theme === item.id}
                  onClick={() => setTheme(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <aside className="float-card approval-card" style={{ transform: approvalTransform }}>
              <p className="card-kicker">Monthly approval</p>
              <h3>Review your grid, then approve.</h3>
              <p className="card-note">A five-minute monthly review before anything is scheduled.</p>
              <span className="approval-pill">Approve month</span>
            </aside>
            <p className="hero-caption">
              Illustrative layout preview · fictional demo studio, not a client
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

import { lazy, Suspense, useEffect, useState, type PointerEvent } from 'react'
import { LINKS } from '../../content'
import { STUDIO_THEME_PACKS, type FeedMode, type StudioTheme } from '../../data/studioDemo'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { CanvasGuard } from '../CanvasGuard'
import { StudioSitePreview, type PreviewView } from '../StudioSitePreview'
import '../../studio-demo.css'

const StudioScene = lazy(() =>
  import('./StudioScene').then((module) => ({ default: module.StudioScene })),
)

const THEMES = Object.values(STUDIO_THEME_PACKS)
const VIEWS: { id: PreviewView; label: string }[] = [
  { id: 'home', label: 'Homepage' },
  { id: 'timetable', label: 'Timetable' },
  { id: 'booking', label: 'Booking' },
  { id: 'offer', label: 'Intro offer' },
]

export function StudioDemoPage() {
  const reduced = usePrefersReducedMotion()
  const [theme, setTheme] = useState<StudioTheme>('reformer')
  const [mode, setMode] = useState<FeedMode>('after')
  const [view, setView] = useState<PreviewView>('home')
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop')
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  useEffect(() => {
    document.title = 'Example studio website demo · Elvant Media'
    window.scrollTo(0, 0)
    return () => {
      document.title = 'Elvant Media | Websites for UK Pilates & Yoga Studios'
    }
  }, [])

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    setTilt({
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    })
  }

  const stageTransform = reduced
    ? undefined
    : `rotateY(${tilt.x * 8}deg) rotateX(${-tilt.y * 6}deg)`

  return (
    <div className={`studio-demo theme-${theme} mode-${mode}`}>
      <header className="studio-top">
        <div className="wrap studio-top-inner">
          <a className="btn btn-secondary studio-back" href="#top">
            ← Back to Elvant Media
          </a>
          <span className="demo-pill">CONCEPT WEBSITE DEMO</span>
          <div className="theme-switcher studio-themes" role="group" aria-label="Studio aesthetic">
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
        </div>
      </header>

      <main className="studio-main" id="main" tabIndex={-1}>
        <CanvasGuard>
          <Suspense fallback={null}>
            <StudioScene theme={theme} mode={mode} />
          </Suspense>
        </CanvasGuard>

        <div className="wrap studio-layout studio-website-layout">
          <div className="studio-intro">
            <p className="eyebrow">Fictional London studio · not a client</p>
            <h1>
              A studio website you can
              <span className="italic-accent"> try for yourself.</span>
            </h1>
            <p className="lede">
              Solis is a fictional demonstration studio, not a client. Switch the aesthetic, compare
              the before and after, and move through the homepage, timetable, booking path, and intro
              offer.
            </p>
            <div className="mode-toggle" role="group" aria-label="Website section">
              {VIEWS.map((item) => (
                <button
                  key={item.id}
                  className={`tab-pill ${view === item.id ? 'is-active' : ''}`}
                  type="button"
                  aria-pressed={view === item.id}
                  onClick={() => setView(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mode-toggle" role="group" aria-label="Before or after">
              <button
                className={`tab-pill ${mode === 'before' ? 'is-active' : ''}`}
                type="button"
                aria-pressed={mode === 'before'}
                onClick={() => setMode('before')}
              >
                Before
              </button>
              <button
                className={`tab-pill ${mode === 'after' ? 'is-active' : ''}`}
                type="button"
                aria-pressed={mode === 'after'}
                onClick={() => setMode('after')}
              >
                After
              </button>
            </div>
            <div className="mode-toggle" role="group" aria-label="Device view">
              <button
                className={`tab-pill ${device === 'desktop' ? 'is-active' : ''}`}
                type="button"
                aria-pressed={device === 'desktop'}
                onClick={() => setDevice('desktop')}
              >
                Desktop
              </button>
              <button
                className={`tab-pill ${device === 'mobile' ? 'is-active' : ''}`}
                type="button"
                aria-pressed={device === 'mobile'}
                onClick={() => setDevice('mobile')}
              >
                Mobile
              </button>
            </div>
          </div>

          <div
            className="studio-stage studio-website-stage"
            onPointerMove={handleMove}
            onPointerLeave={() => setTilt({ x: 0, y: 0 })}
          >
            <div className="device-rig" style={{ transform: stageTransform }}>
              {device === 'desktop' ? (
                <>
                  <div className="monitor">
                    <div className="monitor-bar" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="monitor-screen">
                      <StudioSitePreview
                        key={`${view}-${mode}-${theme}`}
                        view={view}
                        mode={mode}
                        theme={theme}
                        onViewChange={mode === 'after' ? setView : undefined}
                      />
                    </div>
                  </div>
                  <div className="monitor-stand" aria-hidden="true" />
                </>
              ) : (
                <div className="phone">
                  <div className="phone-screen">
                    <StudioSitePreview
                      key={`${view}-${mode}-${theme}`}
                      view={view}
                      mode={mode}
                      theme={theme}
                      compact
                      onViewChange={mode === 'after' ? setView : undefined}
                    />
                  </div>
                </div>
              )}
            </div>
            <p className="studio-demo-note">
              Concept demonstration for a fictional studio. Not an existing client project.
            </p>
          </div>
        </div>
      </main>

      <div className="studio-cta">
        <div className="wrap studio-cta-inner">
          <p>Want a website preview for your studio?</p>
          <a className="btn btn-primary" href={LINKS.enquiry} target="_blank" rel="noreferrer">
            Get your free website preview
          </a>
        </div>
      </div>
    </div>
  )
}

import { lazy, Suspense, useState, type PointerEvent } from 'react'
import { useCanUseHero3D } from '../hooks/useCanUseHero3D'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { CanvasGuard } from './CanvasGuard'
import { Reveal } from './Reveal'
import { StudioSitePreview, type PreviewMode, type PreviewView } from './StudioSitePreview'

const ShowcaseScene = lazy(() =>
  import('./ShowcaseScene').then((module) => ({ default: module.ShowcaseScene })),
)

const VIEWS: { id: PreviewView; label: string }[] = [
  { id: 'home', label: 'Homepage' },
  { id: 'timetable', label: 'Timetable' },
  { id: 'booking', label: 'Booking' },
  { id: 'offer', label: 'Intro offer' },
]

export function Experience() {
  const reduced = usePrefersReducedMotion()
  const can3d = useCanUseHero3D()
  const [view, setView] = useState<PreviewView>('home')
  const [mode, setMode] = useState<PreviewMode>('after')
  const [device, setDevice] = useState<'desktop' | 'mobile'>(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 759px)').matches ? 'mobile' : 'desktop',
  )
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    setTilt({
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    })
  }

  const rigTransform = reduced
    ? undefined
    : `rotateY(${tilt.x * 12}deg) rotateX(${-tilt.y * 8}deg)`

  return (
    <section className="section" id="experience">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">The website experience</p>
          <div className="section-head experience-head">
            <h2>
              See the studio website
              <br />
              as a <span className="italic-accent">working tool.</span>
            </h2>
            <p className="lede">
              Switch between homepage, timetable, booking, and intro offer. Compare a cluttered
              before state with a clearer studio site. All examples are concept demonstrations.
            </p>
          </div>
        </Reveal>

        <div className="experience-shell">
          <div className="control-row" role="group" aria-label="Website section">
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
          <div className="control-row">
            <div className="control-row" role="group" aria-label="Before or after">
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
            <div className="control-row" role="group" aria-label="Device view">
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
            className="experience-stage"
            onPointerMove={handleMove}
            onPointerLeave={() => setTilt({ x: 0, y: 0 })}
          >
            {can3d && !reduced ? (
              <CanvasGuard>
                <Suspense fallback={null}>
                  <ShowcaseScene />
                </Suspense>
              </CanvasGuard>
            ) : null}
            <div className="device-rig" style={{ transform: rigTransform }}>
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
                        key={`${view}-${mode}`}
                        view={view}
                        mode={mode}
                        onViewChange={setView}
                      />
                    </div>
                  </div>
                  <div className="monitor-stand" aria-hidden="true" />
                </>
              ) : (
                <div className="phone">
                  <div className="phone-screen">
                    <StudioSitePreview
                      key={`${view}-${mode}`}
                      view={view}
                      mode={mode}
                      compact
                      onViewChange={setView}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
          <p className="section-label">
            Concept demonstration for a fictional studio. Not an existing client project.{' '}
            <a href="#concept-work">Open the concept studio sites</a>
          </p>
        </div>
      </div>
    </section>
  )
}

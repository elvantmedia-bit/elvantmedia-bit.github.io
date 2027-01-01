import { useState } from 'react'
import { Reveal } from './Reveal'
import { StudioSitePreview, type PreviewMode, type PreviewView } from './StudioSitePreview'

const VIEWS: { id: PreviewView; label: string }[] = [
  { id: 'home', label: 'Homepage' },
  { id: 'timetable', label: 'Timetable' },
  { id: 'booking', label: 'Booking' },
  { id: 'offer', label: 'Intro offer' },
]

export function Experience() {
  const [view, setView] = useState<PreviewView>('home')
  const [mode, setMode] = useState<PreviewMode>('after')
  const [device, setDevice] = useState<'desktop' | 'mobile'>(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 759px)').matches ? 'mobile' : 'desktop',
  )

  return (
    <section className="section" id="experience">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">The website experience</p>
          <div className="section-head">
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
          <div className="experience-controls">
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
            <div className="control-row control-groups">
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
          </div>

          <div className="experience-stage">
            {device === 'desktop' ? (
              <div className="monitor">
                <div className="monitor-screen">
                  <StudioSitePreview
                    key={`${view}-${mode}`}
                    view={view}
                    mode={mode}
                    onViewChange={setView}
                  />
                </div>
              </div>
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
          <p className="section-label">
            Concept demonstration for a fictional studio. Not an existing client project.{' '}
            <a href="#concept-work">Open the concept studio sites</a>
          </p>
        </div>
      </div>
    </section>
  )
}

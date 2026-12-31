import { useState } from 'react'
import { DEMO_CLASSES } from '../content'
import type { StudioTheme } from '../data/studioDemo'

export type PreviewView = 'home' | 'timetable' | 'booking' | 'offer'
export type PreviewMode = 'before' | 'after'

const THEME_COPY: Record<
  StudioTheme,
  { brand: string; place: string; headline: string; lede: string }
> = {
  reformer: {
    brand: 'Solis Reformer',
    place: 'Independent studio · London',
    headline: 'Move with more ease this week.',
    lede: 'Reformer and yoga classes, a clear timetable, and a first visit that is easy to book.',
  },
  botanical: {
    brand: 'Solis Botanical',
    place: 'Independent studio · London',
    headline: 'A calmer week starts here.',
    lede: 'Garden-quiet yoga and reformer classes, with the timetable and first visit in plain view.',
  },
  loft: {
    brand: 'Solis Loft',
    place: 'Independent studio · London',
    headline: 'Classes, times, and a clear way in.',
    lede: 'A minimal studio website with the week’s classes and a direct path to booking.',
  },
}

type StudioSitePreviewProps = {
  view: PreviewView
  mode: PreviewMode
  compact?: boolean
  theme?: StudioTheme
  onViewChange?: (view: PreviewView) => void
}

export function StudioSitePreview({
  view,
  mode,
  compact = false,
  theme = 'reformer',
  onViewChange,
}: StudioSitePreviewProps) {
  const copy = THEME_COPY[theme]
  const [selectedClass, setSelectedClass] = useState<string | null>(null)
  const [bookingReady, setBookingReady] = useState(false)

  if (mode === 'before') {
    return (
      <div className="site-preview is-before" aria-label="Concept demonstration of an outdated studio website">
        <div className="preview-nav">
          <span className="preview-brand">Solis Studio</span>
          <span>Menu</span>
        </div>
        <div className="preview-panel before-mess">
          <div className="blob">Welcome to our website!!! Classes sometimes. Call or DM.</div>
          <div className="blob">Timetable.pdf (opens in a new tab)</div>
          <div className="blob">Prices maybe on Instagram</div>
          <div className="blob">Intro offer? Ask at reception</div>
          <p className="preview-note">Concept demonstration · fictional studio, not a client</p>
        </div>
      </div>
    )
  }

  const links: { id: PreviewView; label: string }[] = [
    { id: 'home', label: 'Classes' },
    { id: 'timetable', label: 'Timetable' },
    { id: 'offer', label: 'Visit' },
  ]

  return (
    <div className={`site-preview theme-${theme}`} aria-label="Concept demonstration of a studio website">
      <div className="preview-nav">
        <span className="preview-brand">{copy.brand}</span>
        {compact ? null : (
          <div className="preview-links">
            {links.map((link) =>
              onViewChange ? (
                <button
                  key={link.id}
                  className={view === link.id ? 'is-active' : ''}
                  type="button"
                  onClick={() => onViewChange(link.id)}
                >
                  {link.label}
                </button>
              ) : (
                <span key={link.id}>{link.label}</span>
              ),
            )}
          </div>
        )}
      </div>

      {view === 'home' ? (
        <div className="preview-hero">
          <p className="preview-note">{copy.place}</p>
          <h3>{copy.headline}</h3>
          <p>{copy.lede}</p>
          {onViewChange ? (
            <button className="preview-cta" type="button" onClick={() => onViewChange('booking')}>
              Book a class
            </button>
          ) : (
            <span className="preview-cta">Book a class</span>
          )}
          <div className="preview-offer">
            <strong>New here?</strong>
            <p>Three classes for a first visit. Concept offer only.</p>
          </div>
          {compact ? null : (
            <ul className="class-list preview-mini-table">
              {DEMO_CLASSES.slice(0, 3).map((item) => (
                <li key={item.time}>
                  <span>{item.time}</span>
                  <span>{item.name}</span>
                  <span>{item.length}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}

      {view === 'timetable' ? (
        <div className="preview-panel">
          <h3>This week</h3>
          <p>A timetable students can scan on a phone.</p>
          <ul className="class-list">
            {DEMO_CLASSES.map((item) => (
              <li key={item.time}>
                <span>{item.time}</span>
                <span>{item.name}</span>
                <span>{item.length}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {view === 'booking' ? (
        <div className="preview-panel">
          {bookingReady ? (
            <>
              <h3>Continue to booking</h3>
              <p>
                {selectedClass} is selected. This concept demonstration stops here. A live studio
                website would continue to the studio’s existing booking system.
              </p>
              <button
                className="preview-cta"
                type="button"
                onClick={() => {
                  setBookingReady(false)
                  setSelectedClass(null)
                }}
              >
                Choose another class
              </button>
            </>
          ) : (
            <>
              <h3>Book in two steps</h3>
              <p>Choose a class, then continue to the studio’s existing booking system.</p>
              <ul className="class-list">
                {DEMO_CLASSES.slice(0, 3).map((item) => (
                  <li key={item.time}>
                    <button
                      className={`class-choice ${selectedClass === item.name ? 'is-selected' : ''}`}
                      type="button"
                      aria-pressed={selectedClass === item.name}
                      onClick={() => setSelectedClass(item.name)}
                    >
                      <span>{item.time}</span>
                      <span>{item.name}</span>
                      <span>{selectedClass === item.name ? 'Selected' : 'Select'}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <button
                className="preview-cta"
                type="button"
                disabled={!selectedClass}
                onClick={() => setBookingReady(true)}
              >
                Continue to booking
              </button>
            </>
          )}
        </div>
      ) : null}

      {view === 'offer' ? (
        <div className="preview-panel">
          <h3>First visit</h3>
          <p>The introductory offer sits on the homepage, not in a forgotten highlight.</p>
          <div className="preview-offer">
            <strong>Three classes</strong>
            <p>A gentle start for new students. Fictional demonstration content.</p>
          </div>
          {onViewChange ? (
            <button className="preview-cta" type="button" onClick={() => onViewChange('booking')}>
              Claim the intro offer
            </button>
          ) : (
            <span className="preview-cta">Claim the intro offer</span>
          )}
        </div>
      ) : null}

      <p className="preview-note" style={{ padding: '0 0.95rem 0.9rem' }}>
        Concept demonstration · fictional studio, not a client
      </p>
    </div>
  )
}

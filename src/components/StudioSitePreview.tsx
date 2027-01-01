import { useState } from 'react'
import { CONCEPTS } from '../data/concepts'
import type { StudioTheme } from '../data/studioDemo'
import { StudioPhoto } from './StudioPhoto'

const MIRA = CONCEPTS.reformer
const PREVIEW_CLASSES = MIRA.classes.map(({ day, time, name, length }) => ({
  day,
  time,
  name,
  length,
}))

export type PreviewView = 'home' | 'timetable' | 'booking' | 'offer'
export type PreviewMode = 'before' | 'after'

const THEME_COPY: Record<
  StudioTheme,
  {
    brand: string
    place: string
    headline: string
    lede: string
    image: 'reformers-warm' | 'yoga-studio' | 'mats-light'
    imageAlt: string
  }
> = {
  reformer: {
    brand: 'Mira Reformer',
    place: 'Fictional studio · Bristol',
    headline: 'A quieter kind of strength.',
    lede: 'Reformer classes in a warm, considered room. The week’s timetable, a first-visit offer, and a clear way into\u00a0booking.',
    image: 'reformers-warm',
    imageAlt: 'Warm reformer studio with a row of reformers in soft daylight',
  },
  botanical: {
    brand: 'Noor Heat',
    place: 'Fictional studio · Manchester',
    headline: 'Heat, quiet, and a clear first visit.',
    lede: 'Heated yoga classes, a readable timetable, and an intro offer that sits in plain view.',
    image: 'yoga-studio',
    imageAlt: 'Empty yoga studio with mats, blocks, and a circular wall installation',
  },
  loft: {
    brand: 'Field & Form',
    place: 'Fictional studio · Leeds',
    headline: 'Come as you are.',
    lede: 'A bright community yoga website with the week’s classes and a direct path to booking.',
    image: 'mats-light',
    imageAlt: 'People balancing on tiptoe on yoga mats in a bright studio',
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
          <span className="preview-brand">Mira Reformer</span>
          <span>Menu</span>
        </div>
        <div className="preview-panel before-mess">
          <div className="blob">Welcome to our website!!! Classes sometimes. Call or DM.</div>
          <div className="blob">Timetable.pdf (opens in a new tab)</div>
          <div className="blob">Prices maybe on Instagram</div>
          <div className="blob">Intro offer? Ask at reception</div>
          <p className="preview-note">Concept demonstration · fictional studio, not a client&nbsp;project</p>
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
          <div className="preview-hero-copy">
            <p className="preview-place">{copy.place}</p>
            <h3>{copy.headline}</h3>
            <p>{copy.lede}</p>
            {onViewChange ? (
              <button className="preview-cta" type="button" onClick={() => onViewChange('booking')}>
                Book a class
              </button>
            ) : (
              <span className="preview-cta">Book a class</span>
            )}
          </div>
          {compact ? null : (
            <div className="preview-hero-media">
              <StudioPhoto name={copy.image} alt={copy.imageAlt} sizes="(max-width: 900px) 100vw, 40vw" />
            </div>
          )}
          <div className="preview-offer">
            <strong>New here?</strong>
            <p>
              {MIRA.offerTitle} for {MIRA.offerPrice}. Concept offer only.
            </p>
          </div>
          {compact ? null : (
            <ul className="class-list preview-mini-table">
              {PREVIEW_CLASSES.slice(0, 3).map((item) => (
                <li key={`${item.day}-${item.time}-${item.name}`}>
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
            {PREVIEW_CLASSES.map((item) => (
              <li key={`${item.day}-${item.time}-${item.name}`}>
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
                {PREVIEW_CLASSES.slice(0, 3).map((item) => (
                  <li key={`${item.day}-${item.time}-${item.name}`}>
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
            <strong>
              {MIRA.offerTitle} · {MIRA.offerPrice}
            </strong>
            <p>{MIRA.offerCopy} Fictional demonstration content.</p>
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

      <p className="preview-note">
        Concept demonstration · fictional studio, not a client&nbsp;project
      </p>
    </div>
  )
}

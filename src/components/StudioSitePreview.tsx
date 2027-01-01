import { useState } from 'react'
import { CONCEPTS } from '../data/concepts'
import type { StudioTheme } from '../data/studioDemo'
import { StudioPhoto } from './StudioPhoto'

const THEME_STUDIO = {
  reformer: CONCEPTS.reformer,
  botanical: CONCEPTS['hot-yoga'],
  loft: CONCEPTS['minimal-yoga'],
} as const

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
  const studio = THEME_STUDIO[theme]
  const previewClasses = studio.classes.map(({ day, time, name, length }) => ({
    day,
    time,
    name,
    length,
  }))
  const [selectedClass, setSelectedClass] = useState<string | null>(null)
  const [bookingReady, setBookingReady] = useState(false)

  if (mode === 'before') {
    return (
      <div className="site-preview is-before" aria-label="Concept demonstration of an outdated studio website">
        <div className="preview-nav before-nav">
          <span className="preview-brand">Mira Reformer</span>
          <span>Home · About · Classes · Prices · Gallery · Blog · Contact</span>
        </div>
        <div className="preview-panel before-mess">
          <p className="before-kicker">Welcome to Mira Reformer Studio, Bristol</p>
          <p>
            We are a friendly reformer studio and we have been teaching for several years. Please read
            this page carefully because class times, prices, parking, and first-visit notes are written
            out in full below. If something is unclear, send a message and we will reply when we can.
            Classes run most days, though the week can change, and the latest times are kept in a file
            rather than on this homepage.
          </p>
          <p>
            New students sometimes ask about a first class. Details are not listed here. Ask at
            reception or check a recent Instagram post. Booking is by phone, direct message, or the
            contact form further down the site.
          </p>
          <p className="before-file">Timetable_this_week.pdf · opens in a new tab</p>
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
              {studio.offerTitle} for {studio.offerPrice}. Concept offer only.
            </p>
          </div>
          {compact ? null : (
            <ul className="class-list preview-mini-table">
              {previewClasses.slice(0, 3).map((item) => (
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
            {previewClasses.map((item) => (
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
                {previewClasses.slice(0, 3).map((item) => (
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
              {studio.offerTitle} · {studio.offerPrice}
            </strong>
            <p>{studio.offerCopy} Fictional demonstration content.</p>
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

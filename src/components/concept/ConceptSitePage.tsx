import { useEffect, useMemo, useState } from 'react'
import { LINKS } from '../../content'
import { CONCEPT_ORDER, CONCEPTS, type ConceptClass, type ConceptId, type ConceptPage } from '../../data/concepts'
import { conceptHash } from '../../hooks/useHashRoute'
import { StudioPhoto } from '../StudioPhoto'
import '../../concept-site.css'

type ConceptSitePageProps = {
  id: ConceptId
  page: ConceptPage
}

const NAV: { page: ConceptPage; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'timetable', label: 'Timetable' },
  { page: 'offer', label: 'Intro offer' },
  { page: 'booking', label: 'Book' },
]

function groupByDay(classes: ConceptClass[]) {
  const days: { day: string; items: ConceptClass[] }[] = []
  for (const item of classes) {
    const existing = days.find((entry) => entry.day === item.day)
    if (existing) existing.items.push(item)
    else days.push({ day: item.day, items: [item] })
  }
  return days
}

export function ConceptSitePage({ id, page }: ConceptSitePageProps) {
  const studio = CONCEPTS[id]
  const [menuOpen, setMenuOpen] = useState(false)
  const [selected, setSelected] = useState<ConceptClass | null>(null)
  const [handedOff, setHandedOff] = useState(false)
  const days = useMemo(() => groupByDay(studio.classes), [studio.classes])

  useEffect(() => {
    document.title = `${studio.name} · concept demonstration · Elvant Media`
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    setMenuOpen(false)
    setHandedOff(false)
    return () => {
      document.title = 'Elvant Media | Websites for UK Pilates & Yoga Studios'
    }
  }, [id, page, studio.name])

  function go(next: ConceptPage) {
    window.location.hash = conceptHash(id, next)
  }

  function chooseClass(item: ConceptClass) {
    setSelected(item)
    setHandedOff(false)
    go('booking')
  }

  return (
    <div className={`concept-site theme-${id}`}>
      <div className="concept-banner">
        <p>Concept demonstration · fictional studio · not a client&nbsp;project</p>
        <a href="#concept-work">Back to Elvant Media</a>
      </div>

      <header className="concept-header">
        <div className="concept-wrap concept-header-inner">
          <a className="concept-brand" href={conceptHash(id)}>
            {studio.name}
          </a>
          <nav className="concept-nav" aria-label={`${studio.name} pages`}>
            {NAV.map((item) => (
              <a
                key={item.page}
                href={conceptHash(id, item.page)}
                className={page === item.page ? 'is-active' : ''}
                aria-current={page === item.page ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            className="concept-menu"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="concept-mobile-nav"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
        <div
          id="concept-mobile-nav"
          className={`concept-mobile-nav ${menuOpen ? 'is-open' : ''}`}
          hidden={!menuOpen}
        >
          {NAV.map((item) => (
            <a key={item.page} href={conceptHash(id, item.page)}>
              {item.label}
            </a>
          ))}
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        {page === 'home' ? (
          <>
            <section className="concept-hero">
              <div className="concept-wrap concept-hero-grid">
                <div>
                  <p className="concept-kicker">{studio.kicker}</p>
                  <h1>
                    {studio.headline.split('\n').map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </h1>
                  <p className="concept-lede">{studio.lede}</p>
                  <div className="concept-actions">
                    <a className="concept-btn" href={conceptHash(id, 'booking')}>
                      Book a class
                    </a>
                    <a className="concept-btn concept-btn-ghost" href={conceptHash(id, 'timetable')}>
                      See the timetable
                    </a>
                  </div>
                </div>
                <figure className="concept-hero-media">
                  <StudioPhoto name={studio.heroImage} alt={studio.galleryAlt} eager sizes="(max-width: 759px) 100vw, 48vw" />
                </figure>
              </div>
            </section>

            <section className="concept-section">
              <div className="concept-wrap concept-split">
                <div>
                  <p className="concept-kicker">This week</p>
                  <h2>Next classes</h2>
                  <ul className="concept-class-list">
                    {studio.classes.slice(0, 4).map((item) => (
                      <li key={`${item.day}-${item.time}`}>
                        <span>{item.time}</span>
                        <strong>{item.name}</strong>
                        <em>
                          {item.day} · {item.length}
                        </em>
                      </li>
                    ))}
                  </ul>
                  <a className="concept-text-link" href={conceptHash(id, 'timetable')}>
                    Full timetable
                  </a>
                </div>
                <aside className="concept-offer-card">
                  <p className="concept-kicker">Intro offer</p>
                  <h2>{studio.offerTitle}</h2>
                  <p className="concept-price">{studio.offerPrice}</p>
                  <p>{studio.offerCopy}</p>
                  <a className="concept-btn" href={conceptHash(id, 'offer')}>
                    See the first visit
                  </a>
                </aside>
              </div>
            </section>

            <section className="concept-section concept-about">
              <div className="concept-wrap concept-split">
                <figure className="concept-detail-media">
                  <StudioPhoto
                    name={studio.detailImage}
                    alt={studio.detailAlt}
                    sizes="(max-width: 759px) 100vw, 46vw"
                  />
                </figure>
                <div>
                  <p className="concept-kicker">{studio.location}</p>
                  <h2>A studio website with a clear way in.</h2>
                  <p className="concept-lede">{studio.about}</p>
                </div>
              </div>
            </section>
          </>
        ) : null}

        {page === 'timetable' ? (
          <section className="concept-section">
            <div className="concept-wrap">
              <p className="concept-kicker">Timetable</p>
              <h1>The week, laid out clearly.</h1>
              <p className="concept-lede">
                Choose a class to continue to the booking hand&#8209;off. Times below are fictional.
              </p>
              <div className="concept-days">
                {days.map((group) => (
                  <section key={group.day} className="concept-day">
                    <h2>{group.day}</h2>
                    <ul>
                      {group.items.map((item) => (
                        <li key={`${item.day}-${item.time}-${item.name}`}>
                          <button type="button" onClick={() => chooseClass(item)}>
                            <span>{item.time}</span>
                            <strong>{item.name}</strong>
                            <em>
                              {item.length}
                            </em>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {page === 'offer' ? (
          <section className="concept-section concept-offer-page">
            <div className="concept-wrap concept-split">
              <div>
                <p className="concept-kicker">Intro offer</p>
                <h1>{studio.offerTitle}</h1>
                <p className="concept-price">{studio.offerPrice}</p>
                <p className="concept-lede">{studio.offerCopy}</p>
                <a className="concept-btn" href={conceptHash(id, 'booking')}>
                  Book the first visit
                </a>
              </div>
              <figure className="concept-detail-media">
                <StudioPhoto name={studio.heroImage} alt={studio.galleryAlt} sizes="(max-width: 759px) 100vw, 46vw" />
              </figure>
            </div>
          </section>
        ) : null}

        {page === 'booking' ? (
          <section className="concept-section">
            <div className="concept-wrap concept-booking">
              <p className="concept-kicker">Booking hand-off</p>
              <h1>Choose a class, then continue.</h1>
              <p className="concept-lede">
                This concept site does not take payment. On a real studio website, the next step would
                open the booking system the studio already uses.
              </p>
              <ul className="concept-class-list">
                {studio.classes.map((item) => {
                  const active =
                    selected?.day === item.day && selected.time === item.time && selected.name === item.name
                  return (
                    <li key={`${item.day}-${item.time}-${item.name}`}>
                      <button
                        type="button"
                        className={active ? 'is-selected' : ''}
                        onClick={() => {
                          setSelected(item)
                          setHandedOff(false)
                        }}
                      >
                        <span>{item.time}</span>
                        <strong>
                          {item.name}
                          <small>
                            {item.day} · {item.length}
                          </small>
                        </strong>
                      </button>
                    </li>
                  )
                })}
              </ul>
              <button
                className="concept-btn"
                type="button"
                disabled={!selected}
                onClick={() => setHandedOff(true)}
              >
                Continue to {studio.bookingSystem}
              </button>
              {handedOff && selected ? (
                <div className="concept-handoff" role="status">
                  <h2>Hand-off ready</h2>
                  <p>
                    {selected.name} on {selected.day} at {selected.time} would now open{' '}
                    {studio.bookingSystem}. This is a fictional demonstration, so no booking is made.
                  </p>
                </div>
              ) : null}
            </div>
          </section>
        ) : null}
      </main>

      <footer className="concept-footer">
        <div className="concept-wrap concept-footer-inner">
          <div>
            <strong>{studio.name}</strong>
            <p>{studio.location}</p>
            <p>Fictional concept demonstration by Elvant Media. Not a client project.</p>
          </div>
          <div className="concept-switch">
            {CONCEPT_ORDER.map((conceptId) => (
              <a
                key={conceptId}
                href={conceptHash(conceptId)}
                className={conceptId === id ? 'is-active' : ''}
              >
                {CONCEPTS[conceptId].name}
              </a>
            ))}
          </div>
          <a className="concept-btn" href={LINKS.enquiry} target="_blank" rel="noreferrer">
            Get a preview for your studio
          </a>
        </div>
      </footer>
    </div>
  )
}

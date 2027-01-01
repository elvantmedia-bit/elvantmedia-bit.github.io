import { useState } from 'react'
import { SERVICES } from '../content'
import { Reveal } from './Reveal'

const KINDS = ['design', 'redesign', 'booking', 'timetable', 'seo', 'care'] as const

function ServiceVisual({ kind }: { kind: (typeof KINDS)[number] }) {
  if (kind === 'design') {
    return (
      <div className="service-visual" aria-hidden="true">
        <span className="sv-bar" />
        <span className="sv-line wide" />
        <span className="sv-line" />
        <span className="sv-chip">Book a class</span>
      </div>
    )
  }
  if (kind === 'redesign') {
    return (
      <div className="service-visual is-split" aria-hidden="true">
        <span className="sv-pane is-old">PDF · DM</span>
        <span className="sv-pane is-new">Clear site</span>
      </div>
    )
  }
  if (kind === 'booking') {
    return (
      <div className="service-visual" aria-hidden="true">
        <span className="sv-step">1 Choose a class</span>
        <span className="sv-step">2 Continue to booking</span>
      </div>
    )
  }
  if (kind === 'timetable') {
    return (
      <div className="service-visual is-table" aria-hidden="true">
        <span>07:00 Reformer foundations</span>
        <span>09:30 Slow reformer</span>
        <span>18:15 Evening reformer</span>
      </div>
    )
  }
  if (kind === 'seo') {
    return (
      <div className="service-visual" aria-hidden="true">
        <span className="sv-kicker">Studio · City</span>
        <span className="sv-line wide" />
        <span className="sv-line" />
      </div>
    )
  }
  return (
    <div className="service-visual is-care" aria-hidden="true">
      <span>Timetable updated</span>
      <span>Intro offer refreshed</span>
    </div>
  )
}

export function Services() {
  const [active, setActive] = useState(0)

  return (
    <section className="section" id="services">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">What we do</p>
          <div className="section-head">
            <h2>
              Websites that look considered
              <br />
              and <span className="italic-accent">work as tools.</span>
            </h2>
            <p className="lede">
              Design, redesigns, timetables, booking paths, local SEO foundations, and ongoing care.
            </p>
          </div>
        </Reveal>
        <div className="service-grid">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title}>
              <button
                className={`service-card ${active === index ? 'is-active' : ''}`}
                type="button"
                data-kind={KINDS[index]}
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                <span className="service-number">{service.number}</span>
                <ServiceVisual kind={KINDS[index]} />
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

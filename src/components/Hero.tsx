import { LINKS } from '../content'
import { HeroDevices } from './HeroDevices'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>
            <span>Your studio deserves</span>
            <span>a website as considered</span>
            <span>as the experience you create.</span>
          </h1>
          <p className="lede">
            Premium website design for independent Pilates and yoga studios across the UK.
            Clear timetables, booking links, and a first visit that is easy to find.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={LINKS.enquiry} target="_blank" rel="noreferrer">
              Get your free preview <span aria-hidden="true">→</span>
            </a>
            <a className="btn btn-secondary" href="#concept-work">
              Explore our portfolio
            </a>
          </div>
          <p className="hero-meta">Custom design / Timetables / Booking links / Local SEO</p>
        </div>
        <HeroDevices />
      </div>
    </section>
  )
}

import {
  CARE_INCLUDES,
  COST_NOTE,
  FOUNDING,
  LINKS,
  PRICES,
  TERMS_NOTE,
  WEBSITE_INCLUDES,
} from '../content'
import { Reveal } from './Reveal'

export function Pricing() {
  return (
    <section className="pricing-band" id="pricing">
      <div className="wrap pricing-layout">
        <Reveal>
          <div className="pricing-intro">
            <p className="eyebrow">Our pricing</p>
            <h2>Premium websites. Transparent pricing.</h2>
            <p>A founding opportunity to work with Elvant Media.</p>
            <p className="founding-strip">
              Founding availability is updated by hand. {FOUNDING.websitePlacesRemaining} of{' '}
              {FOUNDING.websitePlacesTotal} website spaces and {FOUNDING.carePlacesRemaining} of{' '}
              {FOUNDING.carePlacesTotal} Website Care spaces are currently open.
            </p>
          </div>
        </Reveal>

        <div className="price-grid">
          <Reveal>
            <article className="price-card">
              <p className="price-tab">Founding studio offer</p>
              <h3>Website build</h3>
              <p className="price">
                {PRICES.websiteFounding} <span>one-off</span>
              </p>
              <p className="price-future">{PRICES.websiteStandard} standard price</p>
              <p className="places">
                First {FOUNDING.websitePlacesTotal} studios. {FOUNDING.websitePlacesRemaining} of{' '}
                {FOUNDING.websitePlacesTotal} spaces remaining.
              </p>
              <ul>
                {WEBSITE_INCLUDES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="btn btn-primary" href={LINKS.enquiry} target="_blank" rel="noreferrer">
                Get your free preview <span aria-hidden="true">→</span>
              </a>
            </article>
          </Reveal>

          <Reveal>
            <article className="price-card">
              <p className="price-tab">Founding studio offer</p>
              <h3>Website Care</h3>
              <p className="price">
                {PRICES.careFounding} <span>/month</span>
              </p>
              <p className="price-future">{PRICES.careStandard} standard price</p>
              <p className="places">
                First {FOUNDING.carePlacesTotal} studios. {FOUNDING.carePlacesRemaining} of{' '}
                {FOUNDING.carePlacesTotal} spaces remaining.
              </p>
              <ul>
                {CARE_INCLUDES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="price-note">
                New pages, redesigns, and new features are quoted separately. {TERMS_NOTE}
              </p>
              <a className="btn btn-primary" href={LINKS.enquiry} target="_blank" rel="noreferrer">
                Ask about Website Care <span aria-hidden="true">→</span>
              </a>
            </article>
          </Reveal>

          <Reveal>
            <article className="price-card">
              <p className="price-kicker">Optional extra</p>
              <h3>Social media management</h3>
              <p className="price price-plain">Get in touch</p>
              <p className="price-future">Pricing depends on your studio’s needs</p>
              <p className="places">No fixed packages or prices.</p>
              <a className="btn btn-primary" href={LINKS.enquiry} target="_blank" rel="noreferrer">
                Get in touch <span aria-hidden="true">→</span>
              </a>
            </article>
          </Reveal>
        </div>

        <p className="price-footnote">{COST_NOTE}</p>
        <p className="price-footnote">
          If a studio you refer becomes a Website Care client, you receive one free month of Website
          Care. Preview requests are free.
        </p>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { CARE_INCLUDES, FOUNDING, LINKS, WEBSITE_EXCLUDES, WEBSITE_INCLUDES } from '../content'
import { Reveal } from './Reveal'

export function Pricing() {
  const [showDetail, setShowDetail] = useState(false)

  return (
    <section className="section" id="pricing">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Pricing</p>
          <div className="section-head">
            <h2>
              Founding offers,
              <br />
              stated <span className="italic-accent">plainly.</span>
            </h2>
            <p className="lede">
              The website build is a&nbsp;one&#8209;off&nbsp;founding&nbsp;price. Website Care is optional.
              Social&nbsp;media&nbsp;management is&nbsp;available&nbsp;separately.
            </p>
          </div>
        </Reveal>

        <p className="founding-strip">
          Founding availability is updated by hand. {FOUNDING.websitePlacesRemaining} of{' '}
          {FOUNDING.websitePlacesTotal} website spaces and {FOUNDING.carePlacesRemaining} of{' '}
          {FOUNDING.carePlacesTotal} Website Care spaces are currently open.
        </p>

        <div className="price-grid">
          <Reveal>
            <article className="price-card featured">
              <div className="price-intro">
                <p className="price-kicker">Founding studio offer</p>
                <h3>Website build</h3>
                <p className="price">
                  £149 <span>one&#8209;off</span>
                </p>
                <p className="places">
                  First {FOUNDING.websitePlacesTotal} studios. {FOUNDING.websitePlacesRemaining} of{' '}
                  {FOUNDING.websitePlacesTotal} spaces remaining.
                </p>
              </div>
              <a className="btn btn-light" href={LINKS.enquiry} target="_blank" rel="noreferrer">
                Get your free website preview
              </a>
              <ul>
                {WEBSITE_INCLUDES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal>
            <article className="price-card">
              <div className="price-intro">
                <p className="price-kicker">Founding care offer</p>
                <h3>Website Care</h3>
                <p className="price">
                  £8.99<span>/month</span>
                </p>
                <p className="price-was">Standard price £19/month</p>
                <p className="places">
                  First {FOUNDING.carePlacesTotal} studios. {FOUNDING.carePlacesRemaining} of{' '}
                  {FOUNDING.carePlacesTotal} spaces remaining.
                </p>
              </div>
              <a className="btn btn-secondary" href={LINKS.enquiry} target="_blank" rel="noreferrer">
                Ask about Website Care
              </a>
              <ul>
                {CARE_INCLUDES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="price-note">Rolling monthly · 30 days’ notice · no setup&nbsp;fee</p>
            </article>
          </Reveal>

          <Reveal>
            <article className="price-card">
              <div className="price-intro">
                <p className="price-kicker">Optional extra</p>
                <h3>Social media</h3>
                <p className="price price-plain">Available separately</p>
                <p className="price-was">Quoted before any work starts</p>
              </div>
              <a className="btn btn-secondary" href={LINKS.enquiry} target="_blank" rel="noreferrer">
                Enquire about social
              </a>
              <ul>
                <li>Optional social&nbsp;media&nbsp;management</li>
                <li>Not included in the website&nbsp;build</li>
                <li>Not included in Website Care</li>
                <li>Scope and price agreed before any work&nbsp;starts</li>
              </ul>
            </article>
          </Reveal>
        </div>

        <div className="include-toggle">
          <button
            className="btn btn-secondary"
            type="button"
            aria-expanded={showDetail}
            aria-controls="pricing-detail"
            onClick={() => setShowDetail((value) => !value)}
          >
            {showDetail ? 'Hide what is included' : 'See what is and isn’t included'}
          </button>
          {showDetail ? (
            <div className="include-grid" id="pricing-detail">
              <div className="soft-panel">
                <h3>Included in the £149 build</h3>
                <ul>
                  {WEBSITE_INCLUDES.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="soft-panel">
                <h3>Not included</h3>
                <ul>
                  {WEBSITE_EXCLUDES.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}
        </div>

        <div className="social-note">
          <strong>Referral reward.</strong> If a studio you refer becomes a Website Care client, you
          receive one free month of Website Care.
        </div>
        <p className="price-footnote">Preview requests are free.</p>
      </div>
    </section>
  )
}

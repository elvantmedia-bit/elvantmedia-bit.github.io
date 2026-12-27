import { LINKS, PACKAGES } from '../content'
import { PackageCompare } from './PackageCompare'
import { Reveal } from './Reveal'
import { TiltCard } from './TiltCard'

export function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Pricing</p>
          <h2>
            Simple monthly <span className="italic-accent">packages.</span>
          </h2>
          <p className="lede">
            Starter is Instagram-only. Growth and Premium include a custom studio website. No setup
            fee. One month to start, then rolling monthly with 30 days&apos; notice.
          </p>
        </Reveal>
        <div className="price-grid">
          {PACKAGES.map((pack) => (
            <Reveal key={pack.name}>
              <TiltCard intensity={pack.recommended ? 7 : 9}>
                <article className={`price-card ${pack.recommended ? 'recommended' : ''}`}>
                  {pack.recommended ? <div className="badge">Recommended</div> : null}
                  <h3>{pack.name}</h3>
                  <p className="price">
                    {pack.price} <span>/month</span>
                  </p>
                  <p className="price-scope">{pack.scope}</p>
                  {pack.highlight ? <p className="price-highlight">{pack.highlight}</p> : null}
                  <p className="price-summary">{pack.summary}</p>
                  <ul>
                    {pack.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <a
                    className={`btn ${pack.recommended ? 'btn-light' : 'btn-secondary'}`}
                    href={LINKS.enquiry}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Start a conversation
                  </a>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
        <p className="price-footnote">
          All prices per month · No setup fee · Initial one-month term, then rolling monthly with 30
          days&apos; notice
        </p>
        <PackageCompare />
      </div>
    </section>
  )
}

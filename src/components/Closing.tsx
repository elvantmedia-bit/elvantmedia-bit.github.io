import { LINKS } from '../content'
import { Reveal } from './Reveal'

export function Closing() {
  return (
    <section className="closing" id="enquire">
      <div className="wrap">
        <Reveal>
          <div className="closing-panel">
            <p className="eyebrow">Start here</p>
            <h2>Your next website starts here.</h2>
            <p>Show us your studio. We’ll show you what’s&nbsp;possible. The preview is free.</p>
            <div className="closing-actions">
              <a className="btn btn-light" href={LINKS.enquiry} target="_blank" rel="noreferrer">
                Get your free preview →
              </a>
              <a className="btn btn-ghost-light" href={LINKS.email}>
                {LINKS.emailLabel}
              </a>
            </div>
          </div>
        </Reveal>
        <div className="enquiry-card">
          <p className="eyebrow">Enquiry</p>
          <h3>Tell us about your studio.</h3>
          <p>
            Include the studio name, website, location, booking platform, class types, and what you
            want the website to do. The preview is free.
          </p>
          <div className="enquiry-actions">
            <a className="btn btn-primary" href={LINKS.enquiry} target="_blank" rel="noreferrer">
              Get your free preview <span aria-hidden="true">→</span>
            </a>
            <a className="btn btn-secondary" href={LINKS.email}>
              {LINKS.emailLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

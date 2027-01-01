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
        <div className="enquiry-frame">
          <iframe
            className="enquiry-embed"
            title="Elvant Media enquiry form"
            src={LINKS.enquiryEmbed}
            loading="lazy"
          />
          <p className="enquiry-fallback">
            If the form does not load,{' '}
            <a href={LINKS.enquiry} target="_blank" rel="noreferrer">
              open the enquiry form
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  )
}

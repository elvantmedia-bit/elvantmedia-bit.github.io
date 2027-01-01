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
            <p>Show us your studio. We’ll show you what’s&nbsp;possible.</p>
            <div className="closing-actions">
              <a className="btn btn-light" href={LINKS.enquiry} target="_blank" rel="noreferrer">
                Get your free website preview
              </a>
              <a className="btn btn-ghost-light" href={LINKS.email}>
                {LINKS.emailLabel}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

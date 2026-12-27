import { LINKS } from '../content'
import { Reveal } from './Reveal'

export function Closing() {
  return (
    <section className="closing" id="enquire">
      <div className="wrap">
        <Reveal>
          <div className="closing-panel">
            <p className="eyebrow">Start here</p>
            <h2>Let&apos;s make your studio stand out.</h2>
            <p>
              Tell us a little about your studio and we will take it from there. Instagram on every
              package, with a custom studio website from Growth. Created for your studio. Approved by
              you.
            </p>
            <div className="closing-actions">
              <a className="btn btn-light" href={LINKS.enquiry} target="_blank" rel="noreferrer">
                Start a conversation
              </a>
              <a className="btn btn-secondary" href={LINKS.email} style={{ color: '#faf7f2', borderColor: 'rgba(250,247,242,0.35)' }}>
                {LINKS.emailLabel}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

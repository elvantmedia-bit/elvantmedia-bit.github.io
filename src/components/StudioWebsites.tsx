import { WEBSITE_FEATURES } from '../content'
import { Reveal } from './Reveal'
import { TiltCard } from './TiltCard'

export function StudioWebsites() {
  return (
    <section className="section" id="studio-websites">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Studio websites</p>
          <h2>
            A custom studio website, <span className="italic-accent">from Growth.</span>
          </h2>
          <p className="lede">
            Growth and Premium include a mobile-first studio website wired to your existing booking
            system, timetable, intro offer, and Instagram. Starter stays Instagram-only.
          </p>
        </Reveal>
        <div className="website-grid">
          {WEBSITE_FEATURES.map((feature) => (
            <Reveal key={feature.title}>
              <TiltCard>
                <article className="soft-card">
                  <h3>{feature.title}</h3>
                  <p>{feature.copy}</p>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="note-line">
            Custom studio websites are included in Growth (£275/month) and Premium (£450/month), with
            £0 setup fee and a preview before launch.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

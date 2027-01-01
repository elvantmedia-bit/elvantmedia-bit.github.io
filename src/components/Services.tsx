import { SERVICES } from '../content'
import { Reveal } from './Reveal'

export function Services() {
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
          {SERVICES.map((service) => (
            <Reveal key={service.title}>
              <article className="service-card">
                <span className="service-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

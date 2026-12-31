import { WHY } from '../content'
import { Reveal } from './Reveal'

export function WhyElvant() {
  return (
    <section className="section" id="why">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Why Elvant</p>
          <div className="section-head">
            <h2>
              Built around the way
              <br />
              studios actually <span className="italic-accent">work.</span>
            </h2>
            <p className="lede">
              A website builder can give you a page. A studio website also needs a timetable, a first
              visit, and a booking path that makes sense.
            </p>
          </div>
        </Reveal>
        <div className="why-grid">
          {WHY.map((item) => (
            <Reveal key={item.title}>
              <article className="why-card">
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

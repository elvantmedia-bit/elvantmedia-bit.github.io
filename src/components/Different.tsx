import { DIFFERENTIATORS } from '../content'
import { Reveal } from './Reveal'
import { TiltCard } from './TiltCard'

export function Different() {
  return (
    <section className="section" id="different">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">What makes Elvant different</p>
          <h2>
            Built for independent <span className="italic-accent">UK Pilates & yoga studios.</span>
          </h2>
          <div className="diff-rule" />
        </Reveal>
        <div className="diff-grid">
          {DIFFERENTIATORS.map((item) => (
            <Reveal key={item.number}>
              <TiltCard>
                <article className="diff-card">
                  <span className="diff-number">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

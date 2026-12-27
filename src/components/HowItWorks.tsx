import { STEPS } from '../content'
import { Reveal } from './Reveal'
import { TiltCard } from './TiltCard'

export function HowItWorks() {
  return (
    <section className="section" id="how-it-works">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">How it works</p>
          <h2>A quiet monthly rhythm, from first note to scheduled posts.</h2>
          <p className="lede">
            Four clear steps for Instagram. On Growth and Premium, the same approval rhythm covers
            your studio website. You stay in control of what represents your studio.
          </p>
        </Reveal>
        <div className="step-grid">
          {STEPS.map((step) => (
            <Reveal key={step.number}>
              <TiltCard>
                <article className="step-card">
                  <span className="step-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

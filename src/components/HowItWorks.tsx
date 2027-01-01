import { STEPS } from '../content'
import { Reveal } from './Reveal'

export function HowItWorks() {
  return (
    <section className="section" id="how-it-works">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">How it works</p>
          <div className="section-head">
            <h2>
              Four steps.
              <br />
              The preview is <span className="italic-accent">free.</span>
            </h2>
            <p className="lede">
              You see the direction before any build begins. There is no obligation to proceed.
            </p>
          </div>
        </Reveal>
        <ol className="step-list">
          {STEPS.map((step) => (
            <li key={step.number}>
              <span>{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

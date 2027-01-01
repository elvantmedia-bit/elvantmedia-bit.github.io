import { useState } from 'react'
import { STEPS } from '../content'
import { Reveal } from './Reveal'

export function HowItWorks() {
  const [active, setActive] = useState(0)
  const step = STEPS[active]

  return (
    <section className="section" id="how-it-works">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">How it works</p>
          <div className="section-head">
            <h2>
              Four steps.
              <br />
              A free preview.
              <br />
              Then <span className="italic-accent">you decide.</span>
            </h2>
            <p className="lede">
              The process is meant to feel easy and low-risk. You see the direction before any build
              begins.
            </p>
          </div>
        </Reveal>
        <div className="timeline">
          <div className="step-tabs" role="tablist" aria-label="Process steps">
            {STEPS.map((item, index) => (
              <button
                key={item.number}
                className={`step-tab ${active === index ? 'is-active' : ''}`}
                type="button"
                role="tab"
                id={`step-tab-${item.number}`}
                aria-selected={active === index}
                aria-controls="step-panel"
                onClick={() => setActive(index)}
              >
                <span>{item.number}</span>
                <strong>{item.title}</strong>
              </button>
            ))}
          </div>
          <div
            className="step-panel"
            id="step-panel"
            role="tabpanel"
            aria-labelledby={`step-tab-${step.number}`}
            aria-live="polite"
          >
            <p className="price-kicker">Step {step.number} of 04</p>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
            <ol className="step-progress" aria-hidden="true">
              {STEPS.map((item, index) => (
                <li key={item.number} className={index <= active ? 'is-done' : ''}>
                  {item.number}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

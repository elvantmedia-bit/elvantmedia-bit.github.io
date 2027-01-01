import { useState } from 'react'
import { FAQS } from '../content'
import { Reveal } from './Reveal'

export function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section className="section" id="faq">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">FAQs</p>
          <h2>Clear answers before you begin.</h2>
        </Reveal>
        <div className="faq-list">
          {FAQS.map((item, index) => {
            const isOpen = open === index
            return (
              <article className={`faq-item ${isOpen ? 'is-open' : ''}`} key={item.question}>
                <h3>
                  <button
                    className="faq-trigger"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-trigger-${index}`}
                    onClick={() => setOpen(isOpen ? -1 : index)}
                  >
                    <span>{item.question}</span>
                    <span aria-hidden="true">{isOpen ? '–' : '+'}</span>
                  </button>
                </h3>
                <div
                  className="faq-panel"
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${index}`}
                  hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

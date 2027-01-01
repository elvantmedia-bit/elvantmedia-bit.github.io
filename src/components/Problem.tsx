import { PROBLEMS } from '../content'
import { Reveal } from './Reveal'

export function Problem() {
  return (
    <section className="section" id="problem">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">The problem</p>
          <div className="section-head">
            <h2>
              The studio is ready.
              <br />
              <span className="heading-keep">
                The website often <span className="italic-accent">is&nbsp;not.</span>
              </span>
            </h2>
            <p className="lede">
              Independent Pilates and yoga studios can feel exceptional in the room, then lose people
              online because the site is hard&nbsp;to&nbsp;use.
            </p>
          </div>
        </Reveal>
        <div className="problem-grid">
          {PROBLEMS.map((item, index) => (
            <Reveal key={item.title}>
              <article className="problem-card">
                <span className="problem-index">{String(index + 1).padStart(2, '0')}</span>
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

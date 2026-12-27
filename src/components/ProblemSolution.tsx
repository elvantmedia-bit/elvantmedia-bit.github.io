import { PILLARS } from '../content'
import { Reveal } from './Reveal'
import { TiltCard } from './TiltCard'

export function ProblemSolution() {
  return (
    <section className="section" id="approach">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">The approach</p>
          <div className="split problem-copy">
            <h2>Running a studio is already a full-time job.</h2>
            <div>
              <h2 className="italic-accent">Consider Instagram, and your website, taken care of.</h2>
              <p className="lede">
                Elvant Media plans, designs, and prepares Instagram content for independent Pilates
                and yoga studios. From Growth, that includes a custom studio website. Nothing is
                scheduled or launched without your approval.
              </p>
            </div>
          </div>
        </Reveal>
        <div className="pillar-grid">
          {PILLARS.map((pillar) => (
            <Reveal key={pillar.title}>
              <TiltCard>
                <article className="soft-card">
                  <h3>{pillar.title}</h3>
                  <p>{pillar.copy}</p>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="note-line">AI helps us draft. A person reviews everything.</p>
        </Reveal>
      </div>
    </section>
  )
}

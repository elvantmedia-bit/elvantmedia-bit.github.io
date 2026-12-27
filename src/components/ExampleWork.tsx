import { EXAMPLE_POSTS } from '../content'
import { Reveal } from './Reveal'
import { TiltCard } from './TiltCard'

const TONE_CLASS = {
  sage: 'tone-sage',
  cream: 'tone-cream',
  espresso: 'tone-espresso',
  terracotta: 'tone-terracotta',
} as const

export function ExampleWork() {
  return (
    <section className="section" id="example-work">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Example work</p>
          <h2>A considered feed, designed around studio life.</h2>
          <p className="lede">
            Sample layouts for timetables, intro offers, teaching notes, and class series. These
            are illustrative designs for fictional demo studios.
          </p>
        </Reveal>
        <div className="work-grid">
          {EXAMPLE_POSTS.map((post) => (
            <Reveal key={post.kind}>
              <TiltCard intensity={11}>
                <article className="work-card">
                  <div className={`work-visual ${TONE_CLASS[post.tone]}`}>
                    <span className="work-orb" aria-hidden="true" />
                    <p className="kicker">{post.kicker}</p>
                    <strong>{post.title}</strong>
                    <p>{post.body}</p>
                  </div>
                  <div className="work-meta">
                    <span>{post.kind}</span>
                    <p>Fictional demo studio, not a client.</p>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
        <p className="section-label">Example work · Fictional demo studios, not clients.</p>
      </div>
    </section>
  )
}

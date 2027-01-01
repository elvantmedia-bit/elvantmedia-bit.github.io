import { Reveal } from './Reveal'
import { BeforeAfterSlider } from './BeforeAfterSlider'

export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="wrap experience-layout">
        <Reveal>
          <div className="experience-copy">
            <p className="eyebrow">The website experience</p>
            <h2>A clearer studio homepage.</h2>
            <p className="lede">
              Drag to compare a cluttered fictional homepage with the same studio laid out more
              clearly. This is a concept demonstration, not a client project.
            </p>
          </div>
        </Reveal>
        <BeforeAfterSlider />
      </div>
    </section>
  )
}

import { STUDIO_INTRO } from '../content'
import { Reveal } from './Reveal'

export function WhyElvant() {
  return (
    <section className="section" id="about">
      <div className="wrap about-layout">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2>A small studio for independent rooms.</h2>
        </Reveal>
        <Reveal>
          <p className="lede">{STUDIO_INTRO}</p>
        </Reveal>
      </div>
    </section>
  )
}

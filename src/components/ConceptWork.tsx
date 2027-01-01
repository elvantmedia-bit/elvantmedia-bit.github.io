import { CONCEPT_ORDER, CONCEPTS } from '../data/concepts'
import { conceptHash } from '../hooks/useHashRoute'
import { Reveal } from './Reveal'
import { StudioPhoto } from './StudioPhoto'

export function ConceptWork() {
  return (
    <section className="section concept-work" id="concept-work">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Our concept work</p>
          <div className="section-head">
            <h2>
              Three studio websites, each
              <br />
              with a different <span className="italic-accent">room.</span>
            </h2>
            <p className="lede">
              These are fictional concept demonstrations, not&nbsp;client&nbsp;projects. Open a site,
              move through the homepage, timetable, intro offer, and booking hand-off, then come
              back.
            </p>
          </div>
        </Reveal>

        <div className="concept-gallery">
          {CONCEPT_ORDER.map((id, index) => {
            const studio = CONCEPTS[id]
            return (
              <Reveal key={id}>
                <a className={`concept-card concept-card-${id}`} href={conceptHash(id)}>
                  <div className="concept-card-media">
                    <StudioPhoto
                      name={studio.galleryImage}
                      alt={studio.galleryAlt}
                      sizes="(max-width: 759px) 100vw, 33vw"
                    />
                  </div>
                  <div className="concept-card-copy">
                    <p className="concept-card-kicker">
                      0{index + 1} · {studio.styleLabel}
                    </p>
                    <h3>{studio.name}</h3>
                    <p>{studio.location}</p>
                    <span className="concept-card-cta">Open concept site</span>
                  </div>
                </a>
              </Reveal>
            )
          })}
        </div>
        <p className="section-label">
          Concept demonstrations for fictional studios. Not existing client projects.
        </p>
      </div>
    </section>
  )
}

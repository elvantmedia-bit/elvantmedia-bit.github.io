import { CONCEPT_ORDER, CONCEPTS } from '../data/concepts'
import { conceptHash } from '../hooks/useHashRoute'
import { Reveal } from './Reveal'
import { StudioPhoto } from './StudioPhoto'

const STYLE_LINE = {
  reformer: 'Reformer Pilates',
  'hot-yoga': 'Heated yoga',
  'minimal-yoga': 'Community yoga',
} as const

const MONOGRAM = {
  reformer: 'MR',
  'hot-yoga': 'NH',
  'minimal-yoga': 'FF',
} as const

export function ConceptWork() {
  return (
    <section className="section concept-work" id="concept-work">
      <div className="wrap portfolio-band">
        <Reveal>
          <div className="portfolio-intro">
            <p className="eyebrow">Our portfolio</p>
            <h2>Concept websites for modern studios.</h2>
            <p className="lede">
              These are fictional concept designs, not client projects.
            </p>
            <a className="btn btn-secondary" href="#concept-reformer">
              View all projects
            </a>
          </div>
        </Reveal>

        <div className="portfolio-tiles">
          {CONCEPT_ORDER.map((id) => {
            const studio = CONCEPTS[id]
            return (
              <Reveal key={id}>
                <a className="portfolio-tile" href={conceptHash(id)}>
                  <div className="portfolio-tile-media">
                    <StudioPhoto
                      name={studio.galleryImage}
                      alt={studio.galleryAlt}
                      sizes="(max-width: 759px) 100vw, 22vw"
                    />
                    <span className="fictional-tag">Fictional concept</span>
                  </div>
                  <div className="portfolio-tile-copy">
                    <span className="portfolio-monogram" aria-hidden="true">
                      {MONOGRAM[id]}
                    </span>
                    <div>
                      <h3>{studio.name}</h3>
                      <p>{STYLE_LINE[id]}</p>
                    </div>
                    <span className="portfolio-arrow" aria-hidden="true">
                      →
                    </span>
                  </div>
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

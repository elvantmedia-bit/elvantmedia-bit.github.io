import { Reveal } from './Reveal'
import { StudioPhoto } from './StudioPhoto'

const DETAILS = [
  {
    name: 'straps-reformer' as const,
    alt: 'Hands holding reformer straps during a Pilates class',
    caption: 'Hands on the straps',
  },
  {
    name: 'rolled-mat' as const,
    alt: 'Rolled yoga mat with a woven strap in window light',
    caption: 'A rolled mat, ready',
  },
  {
    name: 'reformer-arches' as const,
    alt: 'Reformer and tower framed by studio arches',
    caption: 'Arches and a quiet machine',
  },
  {
    name: 'mat-detail' as const,
    alt: 'Close-up of a rolled yoga mat on cushions',
    caption: 'Texture, light, and cloth',
  },
]

export function StudioDetails() {
  return (
    <section className="section studio-details" id="studio-details">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Studio detail</p>
          <div className="section-head">
            <h2>
              The room should feel
              <br />
              as considered as the <span className="italic-accent">website.</span>
            </h2>
            <p className="lede">
              Calm, close photographs of studio materials. These images set the atmosphere. They are
              not client work.
            </p>
          </div>
        </Reveal>
        <div className="detail-grid">
          {DETAILS.map((item) => (
            <Reveal key={item.name}>
              <figure className="detail-card">
                <StudioPhoto name={item.name} alt={item.alt} sizes="(max-width: 759px) 100vw, 25vw" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

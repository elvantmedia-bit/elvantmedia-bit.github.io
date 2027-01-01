import { Reveal } from './Reveal'
import { StudioPhoto } from './StudioPhoto'

const DETAILS = [
  {
    name: 'straps-reformer' as const,
    alt: 'Person lying on a reformer and holding the straps',
    caption: 'A reformer session',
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
    alt: 'Close-up of a rolled blue yoga mat on patterned cushions',
    caption: 'A rolled mat on cushions',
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
              The website should feel
              <br />
              as considered{' '}
              <span className="heading-keep">
                as the <span className="italic-accent">room.</span>
              </span>
            </h2>
            <p className="lede">
              Photographs of studio rooms, equipment, and practice. These images set the atmosphere.
              They are not client work.
            </p>
          </div>
        </Reveal>
        <div className="detail-grid">
          {DETAILS.map((item) => (
            <Reveal key={item.name}>
              <figure className="detail-card">
                <StudioPhoto name={item.name} alt={item.alt} sizes="(max-width: 767px) 50vw, (max-width: 1099px) 50vw, 25vw" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

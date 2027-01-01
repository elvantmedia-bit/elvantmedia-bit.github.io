import { SERVICES } from '../content'
import { Reveal } from './Reveal'

const ICONS = [
  'M4 7h16M4 12h10M4 17h13',
  'M5 6h14v12H5zM8 10h8M8 14h5',
  'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 3v5l3 2',
  'M5 12h14M12 5v14',
  'M6 18c2-6 4-9 6-9s4 3 6 9M9 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0',
]

export function Services() {
  return (
    <section className="services-strip" id="services">
      <div className="wrap">
        <Reveal>
          <h2 className="sr-only">Services</h2>
          <div className="services-row">
            {SERVICES.map((service, index) => (
              <article className="services-item" key={service.title}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={ICONS[index]} />
                </svg>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

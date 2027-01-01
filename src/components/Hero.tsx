import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { LINKS } from '../content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const CARDS = [
  {
    kicker: 'Founding offer',
    title: 'Website build',
    copy: '£149 one\u2011off for the first 5 studios.',
  },
  {
    kicker: 'Timing',
    title: 'About seven days',
    copy: 'The usual aim is to launch in about seven days once we have your studio information.',
  },
  {
    kicker: 'On a phone',
    title: 'Clear to book',
    copy: 'Timetable, intro offer, and booking\u00a0link, clear on every\u00a0phone.',
  },
] as const

function useHeroMotion() {
  const reduced = usePrefersReducedMotion()
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setEnabled(wide.matches && fine.matches && !motion.matches && !reduced)
    update()
    wide.addEventListener('change', update)
    fine.addEventListener('change', update)
    motion.addEventListener('change', update)
    return () => {
      wide.removeEventListener('change', update)
      fine.removeEventListener('change', update)
      motion.removeEventListener('change', update)
    }
  }, [reduced])

  return enabled
}

export function Hero() {
  const motion = useHeroMotion()
  const heroRef = useRef<HTMLElement>(null)
  const target = useRef({ x: 0.62, y: 0.42 })
  const current = useRef({ x: 0.62, y: 0.42 })
  const frame = useRef(0)

  useEffect(() => {
    const node = heroRef.current
    if (!node || !motion) {
      node?.style.setProperty('--spot-x', '68%')
      node?.style.setProperty('--spot-y', '38%')
      node?.style.setProperty('--photo-x', '0px')
      node?.style.setProperty('--photo-y', '0px')
      return
    }

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.12
      current.current.y += (target.current.y - current.current.y) * 0.12
      const x = current.current.x
      const y = current.current.y
      node.style.setProperty('--spot-x', `${(x * 100).toFixed(2)}%`)
      node.style.setProperty('--spot-y', `${(y * 100).toFixed(2)}%`)
      const photoX = Math.max(-6, Math.min(6, (x - 0.5) * 12))
      const photoY = Math.max(-4, Math.min(4, (y - 0.5) * 8))
      node.style.setProperty('--photo-x', `${photoX.toFixed(2)}px`)
      node.style.setProperty('--photo-y', `${photoY.toFixed(2)}px`)
      frame.current = window.requestAnimationFrame(tick)
    }

    frame.current = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame.current)
  }, [motion])

  function handleMove(event: PointerEvent<HTMLElement>) {
    if (!motion || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    target.current = {
      x: (event.clientX - rect.left) / rect.width,
      y: (event.clientY - rect.top) / rect.height,
    }
  }

  function handleLeave() {
    target.current = { x: 0.62, y: 0.42 }
  }

  return (
    <section
      className={`hero ${motion ? 'is-live' : ''}`}
      id="top"
      ref={heroRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div className="hero-photo" aria-hidden="true">
        <picture>
          <source
            type="image/avif"
            srcSet="./images/hero-studio-sm.avif 1280w, ./images/hero-studio.avif 2000w, ./images/hero-studio-lg.avif 3200w"
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet="./images/hero-studio-sm.webp 1280w, ./images/hero-studio.webp 2000w, ./images/hero-studio-lg.webp 3200w"
            sizes="100vw"
          />
          <img
            src="./images/hero-studio.webp"
            alt=""
            width={2000}
            height={1333}
            decoding="async"
            fetchPriority="high"
          />
        </picture>
      </div>
      <div className="hero-wash" aria-hidden="true" />
      <div className="hero-spot" aria-hidden="true" />

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Website studio · Pilates & yoga · UK</p>
          <h1>
            <span>Websites that move</span>
            <span>
              your studio <span className="italic-accent">forward.</span>
            </span>
          </h1>
          <p className="lede">
            Elvant Media builds websites for independent Pilates and yoga studios. Clear&nbsp;timetables,
            a&nbsp;visible intro offer, and a simple path into the booking&nbsp;system you&nbsp;already&nbsp;use.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={LINKS.enquiry} target="_blank" rel="noreferrer">
              Get your free website preview
            </a>
            <a className="btn btn-secondary" href="#concept-work">
              Explore our work
            </a>
          </div>
          <p className="hero-meta">
            <span>Free personalised preview</span>
            <span>Founding website build £149</span>
            <span>No obligation to proceed</span>
          </p>
        </div>

        <div className="hero-cards">
          {CARDS.map((card) => (
            <HeroCard key={card.title} {...card} interactive={motion} />
          ))}
        </div>
      </div>
      <p className="wrap hero-note">
        Studio photograph used for atmosphere.{' '}
        <span className="heading-keep">Not a client project.</span>
      </p>
    </section>
  )
}

function HeroCard({
  kicker,
  title,
  copy,
  interactive,
}: {
  kicker: string
  title: string
  copy: string
  interactive: boolean
}) {
  const ref = useRef<HTMLElement>(null)

  function handleMove(event: PointerEvent<HTMLElement>) {
    if (!interactive || !ref.current || event.pointerType === 'touch') return
    const rect = ref.current.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    const tiltY = Math.max(-3, Math.min(3, x * 6))
    const tiltX = Math.max(-3, Math.min(3, -y * 6))
    ref.current.style.transform = `perspective(900px) rotateY(${tiltY.toFixed(2)}deg) rotateX(${tiltX.toFixed(2)}deg) translateY(-6px)`
  }

  function handleLeave() {
    if (!ref.current) return
    ref.current.style.transform = ''
  }

  return (
    <article
      ref={ref}
      className="hero-card"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <p className="hero-card-kicker">{kicker}</p>
      <p className="hero-card-title">{title}</p>
      <p>{copy}</p>
    </article>
  )
}

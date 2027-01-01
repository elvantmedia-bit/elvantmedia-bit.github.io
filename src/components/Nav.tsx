import { useEffect, useState } from 'react'
import { LINKS, NAV_LINKS } from '../content'

export function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const ids = NAV_LINKS.map((link) => link.href.slice(1))
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node))
    if (!nodes.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: [0.12, 0.3, 0.55] },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={`site-nav ${open ? 'is-menu-open' : ''}`}>
      <div className="wrap nav-inner">
        <a className="wordmark" href="#top" onClick={() => setOpen(false)}>
          <span className="wordmark-name">Elvant</span>
          <span className="wordmark-sub">Media</span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              className={`nav-link ${active === link.href ? 'is-active' : ''}`}
              href={link.href}
              aria-current={active === link.href ? 'true' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-primary nav-cta" href={LINKS.enquiry} target="_blank" rel="noreferrer">
          Get your free preview <span aria-hidden="true">→</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <div
        id="mobile-nav"
        className={`mobile-panel ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="wrap mobile-panel-inner">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={active === link.href ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a className="btn btn-primary" href={LINKS.enquiry} target="_blank" rel="noreferrer">
            Get your free preview <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </header>
  )
}

import { useEffect, useState } from 'react'
import { LINKS, NAV_LINKS } from '../content'

export function Nav() {
  const [open, setOpen] = useState(false)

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
          Elvant <span>Media</span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} className="nav-link" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-primary nav-cta" href={LINKS.enquiry} target="_blank" rel="noreferrer">
          Free website preview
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
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="btn btn-primary" href={LINKS.enquiry} target="_blank" rel="noreferrer">
            Get your free website preview
          </a>
        </div>
      </div>
    </header>
  )
}

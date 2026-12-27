import { useState } from 'react'
import { LINKS, NAV_LINKS } from '../content'

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-nav">
      <div className="wrap nav-inner">
        <a className="wordmark" href="#top">
          Elvant Media
        </a>
        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} className="nav-link" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-secondary nav-demo" href="#studio-demo">
          Open 3D Studio Demo
        </a>
        <a className="btn btn-primary nav-cta" href={LINKS.enquiry} target="_blank" rel="noreferrer">
          Start a conversation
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
      <div id="mobile-nav" className={`wrap mobile-panel ${open ? 'is-open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a className="btn btn-secondary" href="#studio-demo" onClick={() => setOpen(false)}>
          Open 3D Studio Demo
        </a>
        <a className="btn btn-primary" href={LINKS.enquiry} target="_blank" rel="noreferrer">
          Start a conversation
        </a>
      </div>
    </header>
  )
}

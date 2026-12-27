import { LINKS } from '../content'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-links">
          <a href={LINKS.email}>{LINKS.emailLabel}</a>
          <a href={LINKS.instagram} target="_blank" rel="noreferrer">
            {LINKS.instagramLabel}
          </a>
          <a href={LINKS.privacy} target="_blank" rel="noreferrer">
            Privacy notice
          </a>
        </div>
        <p>© 2026 Elvant Media · Instagram & studio websites for independent Pilates & yoga studios · UK-wide</p>
      </div>
    </footer>
  )
}

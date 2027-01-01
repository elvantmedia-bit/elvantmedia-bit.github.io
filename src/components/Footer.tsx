import { LINKS, NAV_LINKS } from '../content'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a className="wordmark" href="#top">
              <span className="wordmark-name">Elvant</span>
              <span className="wordmark-sub">Media</span>
            </a>
            <p>Website studio for independent UK Pilates and yoga&nbsp;studios.</p>
          </div>
          <div>
            <p className="footer-label">Navigate</p>
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <div>
            <p className="footer-label">Services</p>
            <a href="#services">Website design</a>
            <a href="#services">Website redesigns</a>
            <a href="#services">Booking integration</a>
            <a href="#pricing">Website Care</a>
            <a href="#pricing">Social media management</a>
          </div>
          <div>
            <p className="footer-label">Contact</p>
            <a href={LINKS.email}>{LINKS.emailLabel}</a>
            <a href={LINKS.instagram} target="_blank" rel="noreferrer">
              {LINKS.instagramLabel}
            </a>
            <a href={LINKS.enquiry} target="_blank" rel="noreferrer">
              Enquiry form
            </a>
            <a href={LINKS.privacy}>Privacy policy</a>
          </div>
        </div>
        <p className="footer-legal">
          © 2027 Elvant Media · UK-wide · Concept demonstrations on&nbsp;this&nbsp;site are fictional
          and&nbsp;are not client&nbsp;projects. Studio photographs are from&nbsp;Pexels.
        </p>
      </div>
    </footer>
  )
}

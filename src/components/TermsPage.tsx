import { useEffect } from 'react'
import { LINKS } from '../content'

export function TermsPage() {
  useEffect(() => {
    document.title = 'Draft terms and conditions · Elvant Media'
    window.scrollTo(0, 0)
    return () => {
      document.title = 'Elvant Media | Websites for UK Pilates & Yoga Studios'
    }
  }, [])

  return (
    <main className="legal-page" id="main" tabIndex={-1}>
      <div className="wrap">
        <a className="btn btn-secondary legal-back" href="#top">
          ← Back to Elvant Media
        </a>
        <p className="eyebrow">Legal</p>
        <h1>Terms and conditions</h1>
        <div className="draft-banner">
          <strong>Draft for owner review.</strong> These terms are a working draft only. They are not
          final legal advice and should be checked before the site is published.
        </div>
        <p>
          These draft terms describe the current Elvant Media offers for independent UK Pilates and
          yoga studios. If anything here differs from a written agreement, the written agreement
          applies.
        </p>

        <h2>The free preview</h2>
        <p>
          A personalised website preview is free and does not oblige you to buy a website. Elvant
          Media prepares the preview from the studio information you provide.
        </p>

        <h2>Website build</h2>
        <p>
          The founding website build is £149 one-off for the first five studios. It includes a
          one-page website, custom visual design, mobile optimisation, studio-specific content,
          timetable and class information, booking links or a suitable existing booking integration,
          contact information, basic SEO foundations, and agreed revisions.
        </p>
        <p>
          The build does not include a new booking system, guaranteed search rankings, ongoing
          monthly updates, or social media management unless those are agreed separately.
        </p>

        <h2>Website Care</h2>
        <p>
          Website Care is £8.99 a month for the first three founding clients. The standard price is
          £19 a month. The plan covers small content updates, timetable changes, pricing changes,
          introductory offer updates, updates taken from the client’s latest Instagram posts, routine
          website checks, and ongoing support within an agreed scope.
        </p>
        <p>
          Website Care is rolling monthly with 30 days’ notice. There is no setup fee.
        </p>

        <h2>Social media management</h2>
        <p>
          Social media management is optional and quoted separately. It is not included in the
          website build or Website Care.
        </p>

        <h2>Timing</h2>
        <p>
          Once all required studio information has been received, the usual aim is to deliver in
          about seven days. Timing depends on feedback and the completeness of the materials
          provided.
        </p>

        <h2>Referrals</h2>
        <p>
          If a studio you refer becomes a Website Care client, you receive one free month of the
          update plan.
        </p>

        <h2>Booking systems</h2>
        <p>
          Elvant Media can usually link a studio website to an existing booking system such as
          Mindbody, Momence, or TeamUp. The exact setup is confirmed before work begins. Elvant Media
          does not replace those systems.
        </p>

        <h2>Ownership and hosting</h2>
        <p>
          Ownership, hosting, and handover are confirmed in writing before a project proceeds.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these draft terms can be sent to{' '}
          <a href={LINKS.email}>{LINKS.emailLabel}</a> or through the{' '}
          <a href={LINKS.enquiry} target="_blank" rel="noreferrer">
            enquiry form
          </a>
          .
        </p>
      </div>
    </main>
  )
}

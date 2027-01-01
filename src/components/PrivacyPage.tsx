import { useEffect } from 'react'
import { LINKS } from '../content'

export function PrivacyPage() {
  useEffect(() => {
    document.title = 'Privacy notice · Elvant Media'
    window.scrollTo(0, 0)
    return () => {
      document.title = 'Elvant Media | Websites for UK Pilates & Yoga Studios'
    }
  }, [])

  return (
    <>
      <header className="site-nav">
        <div className="wrap nav-inner">
          <a className="wordmark" href="#top">
            <span className="wordmark-name">Elvant</span>
            <span className="wordmark-sub">Media</span>
          </a>
          <a className="btn btn-primary nav-cta privacy-back" href="#top">
            Back to the studio
          </a>
        </div>
      </header>
      <main id="main" className="privacy-page" tabIndex={-1}>
        <div className="wrap privacy-wrap">
          <p className="eyebrow">Privacy</p>
          <h1>Elvant Media: Privacy Notice</h1>
          <p className="privacy-updated">Last updated: December 2026</p>
          <p>
            This notice explains how Elvant Media uses personal information, why, and what rights you
            have. We've kept it short and simple.
          </p>

          <h2>Who we are</h2>
          <p>
            Elvant Media is a UK sole trader business. Elvant Media is the "controller" of the
            personal information described below, which means we decide how and why it is used.
          </p>
          <p>
            Email: <a href={LINKS.email}>{LINKS.emailLabel}</a>
          </p>
          <p>If you have any questions about your information, email us at the address above.</p>

          <h2>What information we use and why</h2>
          <div className="privacy-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Information</th>
                  <th>Where it comes from</th>
                  <th>Why we use it</th>
                  <th>Lawful basis</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    Business contact details of studios, such as the studio name, business email
                    address, phone number, website, social media accounts, and sometimes the owner's
                    or manager's name
                  </td>
                  <td>The studio's own public website or public business listings</td>
                  <td>
                    To contact studios that might be interested in our social media service, and to
                    keep a record of who we've contacted
                  </td>
                  <td>
                    Legitimate interests: offering a relevant business service to independent
                    studios, in a limited and low-impact way (see "Your choices" below)
                  </td>
                </tr>
                <tr>
                  <td>
                    Enquiry details, such as your name, email address, studio name and what you tell
                    us in your message
                  </td>
                  <td>You, when you reply to us or get in touch</td>
                  <td>To reply to you and discuss whether our service suits your studio</td>
                  <td>
                    Legitimate interests in responding to enquiries. If you go on to sign up,
                    contract (see below)
                  </td>
                </tr>
                <tr>
                  <td>
                    Client account and content data, such as the contact details of the studio's
                    owner or manager, brand details, photos, video clips and other content the studio
                    shares with us, approvals and correspondence
                  </td>
                  <td>Our clients</td>
                  <td>
                    To deliver the social media service we've agreed, communicate with the client and
                    keep business records
                  </td>
                  <td>
                    Contract: the information is needed to provide the service. Keeping invoices and
                    payment records is also needed to meet our legal obligations (for example tax
                    record-keeping)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            If a client's photos or content include other people (for example studio members or
            staff), we only use that content to make the client's posts, as the client instructs. The
            studio is responsible for having permission from the people in its photos.
          </p>
          <p>We don't sell personal information, and we don't use it for automated decision-making.</p>

          <h2>Your choices: how to opt out</h2>
          <p>
            If you don't want to hear from us, just reply "stop" to any email from us. We'll stop
            contacting you and remove your details from our prospect list. We may keep your email
            address on a short "do not contact" list so we don't contact you again by mistake.
          </p>

          <h2>Who we share information with</h2>
          <p>
            We use these service providers ("processors") to run the business. They only process
            information to provide their services to us:
          </p>
          <ul>
            <li>Google: Gmail (email) and Google Drive (storing files and content)</li>
            <li>Airtable: keeping our list of studios, enquiries and client records</li>
          </ul>
          <p>
            Google and Airtable are international companies, so your information may be stored or
            processed outside the UK, including in the United States. When this happens, they rely on
            safeguards recognised under UK data protection law, such as the UK's adequacy regulations
            or approved standard contract terms.
          </p>
          <p>We may also share information if the law requires it.</p>

          <h2>How long we keep information</h2>
          <ul>
            <li>
              Prospects who don't reply or don't become clients: deleted 12 months after our last
              contact.
            </li>
            <li>Enquiries that don't become clients: deleted 12 months after our last contact.</li>
            <li>
              Opt-out ("do not contact") list: kept for as long as we carry out outreach, so we
              respect your choice.
            </li>
            <li>
              Client account details, content and correspondence: kept during the service and deleted
              within 6 months after it ends, unless you ask us to delete them sooner or agree we can
              keep portfolio examples.
            </li>
            <li>
              Invoices and payment records: kept for 6 years after the end of the tax year they
              relate to, as tax rules require.
            </li>
          </ul>

          <h2>How we keep information safe</h2>
          <p>
            We keep business information in the business's own Google and Airtable accounts, use
            strong passwords, and only keep what we need.
          </p>

          <h2>Your rights</h2>
          <p>Under UK data protection law, you have the right to:</p>
          <ul>
            <li>be informed about how your information is used (this notice);</li>
            <li>access a copy of the information we hold about you;</li>
            <li>have inaccurate information corrected;</li>
            <li>have your information deleted in certain cases;</li>
            <li>restrict how we use your information in certain cases;</li>
            <li>
              object to us using your information, including for marketing. If you object to
              marketing, we'll stop;
            </li>
            <li>data portability, where this applies.</li>
          </ul>
          <p>
            To use any of these rights, email {LINKS.emailLabel}. We'll reply within one month. We
            won't charge you for this.
          </p>

          <h2>Complaints</h2>
          <p>
            If you're unhappy with how we've handled your information, please contact us first so we
            can try to put it right. You also have the right to complain to the UK's data protection
            regulator, the Information Commissioner's Office (ICO), at ico.org.uk or on 0303 123
            1113.
          </p>

          <h2>Changes to this notice</h2>
          <p>
            If we change how we use personal information, we'll update this notice and the date at
            the top.
          </p>
        </div>
      </main>
    </>
  )
}

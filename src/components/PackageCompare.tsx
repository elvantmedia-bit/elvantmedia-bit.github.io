import { useState } from 'react'

const ROWS = [
  { feature: 'Instagram management', starter: 'Included', growth: 'Included', premium: 'Included' },
  { feature: 'Custom studio website', starter: 'Not included', growth: 'Included', premium: 'Included' },
  { feature: 'Website booking-system links', starter: '—', growth: 'Included', premium: 'Included' },
  { feature: 'Website timetable, intro offer & Instagram', starter: '—', growth: 'Included', premium: 'Included' },
  { feature: 'Website preview before launch', starter: '—', growth: 'Included', premium: 'Included' },
  { feature: 'Monthly website updates', starter: '—', growth: '—', premium: 'Included' },
  { feature: '£0 setup fee', starter: 'Included', growth: 'Included', premium: 'Included' },
  { feature: 'Feed posts', starter: '8', growth: '12', premium: '20' },
  { feature: 'Video scripts', starter: '2', growth: '4', premium: '8' },
  { feature: 'Story frames', starter: '—', growth: '8', premium: '16' },
  { feature: 'Campaign kits', starter: '—', growth: '1', premium: '2' },
  { feature: 'Custom studio brand kit (Month 1)', starter: 'Included', growth: 'Included', premium: 'Included' },
  { feature: 'Local discovery captions & hashtags', starter: 'Included', growth: 'Included', premium: 'Included' },
  { feature: '5-minute monthly approval + Buffer auto-scheduling', starter: 'Included', growth: 'Included', premium: 'Included' },
  { feature: '48-hour revisions before scheduling', starter: 'Included', growth: 'Included', premium: 'Included' },
  { feature: 'Shared Google Drive photo drop folder', starter: 'Included', growth: 'Included', premium: 'Included' },
  { feature: 'Monthly performance report', starter: 'Included', growth: 'Included', premium: 'Included' },
  { feature: 'Month 1 Instagram profile & bio makeover', starter: '—', growth: 'Included', premium: 'Included' },
  { feature: 'Pinned “New Here?” 3-post welcome strip', starter: '—', growth: 'Included', premium: 'Included' },
  { feature: 'Full 9-post grid visual preview', starter: '—', growth: 'Included', premium: 'Included' },
  { feature: '10-minute monthly “What to Film” shot list', starter: '—', growth: 'Included', premium: 'Included' },
  { feature: 'Class-fill Story templates', starter: '—', growth: 'Included', premium: 'Included' },
  { feature: 'Urgent Story swaps per month', starter: '—', growth: '1', premium: '2' },
  { feature: 'Google Business Profile cross-posting', starter: '—', growth: '2–4 posts', premium: '2–4 posts' },
  { feature: 'DM booking quick-reply pack', starter: '—', growth: '—', premium: '5 scripts' },
  { feature: '5-star Google reviews turned into posts', starter: '—', growth: '—', premium: 'Included' },
  { feature: 'Meet the Teacher & beginner spotlights', starter: '—', growth: '—', premium: 'Included' },
  { feature: 'Workshop & intro-offer launch bursts', starter: '—', growth: '—', premium: 'Included' },
  { feature: 'Quarterly strategy refresh', starter: '—', growth: '—', premium: 'Included' },
  { feature: 'UK seasonal wellness calendar planning', starter: '—', growth: '—', premium: 'Included' },
] as const

function renderCell(value: string) {
  if (value === 'Included') {
    return (
      <span className="compare-yes">
        <span aria-hidden="true">✓</span>
        <span className="sr-only">Included</span>
      </span>
    )
  }
  if (value === 'Not included') {
    return <span className="compare-no">Not included</span>
  }
  if (value === '—') {
    return (
      <span className="compare-no">
        <span aria-hidden="true">—</span>
        <span className="sr-only">Not included</span>
      </span>
    )
  }
  return value
}

export function PackageCompare() {
  const [open, setOpen] = useState(false)

  return (
    <div className="compare-block">
      <button
        className="btn btn-secondary compare-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="package-compare"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Hide full comparison' : 'Compare every feature across plans'}
      </button>
      {open ? (
        <div className="compare-table-wrap" id="package-compare">
          <table className="compare-table">
            <caption className="sr-only">Starter, Growth, and Premium feature comparison</caption>
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">Starter</th>
                <th scope="col">Growth</th>
                <th scope="col">Premium</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.feature}>
                  <th scope="row">{row.feature}</th>
                  <td>{renderCell(row.starter)}</td>
                  <td>{renderCell(row.growth)}</td>
                  <td>{renderCell(row.premium)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  )
}

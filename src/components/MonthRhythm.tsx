import { useState } from 'react'
import { Reveal } from './Reveal'

const MONTH_ONE = [
  {
    title: 'Profile and bio makeover',
    copy: 'On Growth and Premium, Month 1 includes a local search bio, matching Story Highlight covers, and a booking link-in-bio.',
  },
  {
    title: 'Custom studio brand kit',
    copy: 'Colours, type, and layouts shaped around your studio so the month feels like yours.',
  },
  {
    title: 'Pinned “New Here?” strip',
    copy: 'On Growth and Premium, three evergreen welcome posts sit at the top of the grid.',
  },
  {
    title: 'Local audit',
    copy: 'A first look at how the studio currently appears, so captions and discovery details stay local and clear.',
  },
  {
    title: 'First 9-post grid',
    copy: 'On Growth and Premium, you see the opening month laid out together before anything is scheduled.',
  },
  {
    title: 'Custom studio website preview',
    copy: 'On Growth and Premium, you preview the mobile-first studio website before launch, with links to your booking system, timetable, intro offer, and Instagram.',
  },
] as const

const ONGOING = [
  {
    title: '10-minute “What to Film” list',
    copy: 'Simple phone prompts so real studio footage is easy to capture.',
  },
  {
    title: 'Google Drive photo drop',
    copy: 'A shared folder for the month’s studio photos and clips.',
  },
  {
    title: '9-post grid preview',
    copy: 'On Growth and Premium, the whole month is shown side by side before approval.',
  },
  {
    title: '5-minute monthly approval',
    copy: 'You review the month in one sitting. Nothing is scheduled without your yes.',
  },
  {
    title: 'Buffer auto-scheduling',
    copy: 'Once approved, posts can be scheduled so the month is ready to go.',
  },
  {
    title: 'Monthly performance report',
    copy: 'Real month-over-month viewers/reach, followers, profile visits, and booking-link clicks.',
  },
  {
    title: 'Monthly website updates',
    copy: 'On Premium, workshops, seasonal offers, timetable details, and photos can be refreshed on the studio website each month.',
  },
] as const

export function MonthRhythm() {
  const [tab, setTab] = useState<'month-one' | 'ongoing'>('month-one')
  const items = tab === 'month-one' ? MONTH_ONE : ONGOING

  return (
    <section className="section rhythm-section" id="month-rhythm">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Month 1 and after</p>
          <h2>What happens first, then what repeats.</h2>
          <p className="lede">
            A simple view of the opening month and the quieter rhythm that follows. Package details
            stay listed in full below.
          </p>
          <div className="tab-row" role="tablist" aria-label="Monthly rhythm">
            <button
              className={`tab-pill ${tab === 'month-one' ? 'is-active' : ''}`}
              type="button"
              role="tab"
              aria-selected={tab === 'month-one'}
              onClick={() => setTab('month-one')}
            >
              Month 1
            </button>
            <button
              className={`tab-pill ${tab === 'ongoing' ? 'is-active' : ''}`}
              type="button"
              role="tab"
              aria-selected={tab === 'ongoing'}
              onClick={() => setTab('ongoing')}
            >
              Every month after
            </button>
          </div>
        </Reveal>
        <ol className="rhythm-list">
          {items.map((item, index) => (
            <li key={item.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

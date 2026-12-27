export type ReleaseType = 'feature' | 'offer'

export type ReleaseItem = {
  title: string
  tagline: string
  type: ReleaseType
  releaseAt: string
}

export const RELEASES_FALLBACK: ReleaseItem[] = [
  {
    title: 'Custom Studio Websites',
    tagline:
      'A mobile-first studio website wired to your booking system, timetable, intro offer, and Instagram. Included in Growth & Premium, with £0 setup fee.',
    type: 'feature',
    releaseAt: '2026-12-28T08:00:00Z',
  },
  {
    title: 'Free Month 1 Instagram Profile Makeover',
    tagline: 'Local search bio, matching Story Highlight covers, and a clear booking link-in-bio.',
    type: 'feature',
    releaseAt: '2026-12-28T10:00:00Z',
  },
  {
    title: 'Class-Fill Story Templates',
    tagline:
      'Ready-to-post Stories for quiet weekday sessions, timetables, intro offers, and teacher spotlights.',
    type: 'feature',
    releaseAt: '2026-12-29T10:00:00Z',
  },
  {
    title: '5-Minute Monthly Approval & Buffer Scheduling',
    tagline: 'Approve your whole month in one sitting; every post schedules automatically.',
    type: 'feature',
    releaseAt: '2026-12-30T10:00:00Z',
  },
  {
    title: 'Google Maps Cross-Posting & Monthly Report',
    tagline:
      'Your best posts reused on Google Business Profile, plus real month-over-month viewer, follower, and click reporting.',
    type: 'feature',
    releaseAt: '2026-12-31T10:00:00Z',
  },
  {
    title: 'Full 9-Post Grid Preview & 48-Hour Revisions',
    tagline: 'See how the whole month looks side-by-side before anything schedules.',
    type: 'feature',
    releaseAt: '2027-01-01T10:00:00Z',
  },
  {
    title: 'Pinned "New Here?" Welcome Strip & Studio Brand Kit',
    tagline:
      'Three evergreen pinned posts plus custom colours, fonts, and layouts built around your studio.',
    type: 'feature',
    releaseAt: '2027-01-02T10:00:00Z',
  },
  {
    title: '10-Minute Monthly "What to Film" Shot List',
    tagline: 'Five simple phone prompts each month so you never have to guess what to capture.',
    type: 'feature',
    releaseAt: '2027-01-03T10:00:00Z',
  },
  {
    title: 'Google Reviews Turned Into Posts',
    tagline: 'Your genuine 5-star studio reviews styled into calm, high-trust social proof.',
    type: 'feature',
    releaseAt: '2027-01-04T10:00:00Z',
  },
  {
    title: 'Meet the Teacher & Beginner Spotlights',
    tagline: 'Warm recurring posts that remove first-timer nerves and introduce your team.',
    type: 'feature',
    releaseAt: '2027-01-05T10:00:00Z',
  },
  {
    title: 'DM Booking Quick-Reply Pack',
    tagline: 'Five warm, copy-paste DM replies for pricing, beginner nerves, and booking questions.',
    type: 'feature',
    releaseAt: '2027-01-06T10:00:00Z',
  },
  {
    title: 'Urgent Story Swap Slot',
    tagline:
      'Fast Story swaps on Growth and Premium when a class has empty mats or a workshop sells out.',
    type: 'feature',
    releaseAt: '2027-01-07T10:00:00Z',
  },
  {
    title: 'Zero Lock-In Rolling Terms',
    tagline: "No setup fee, one-month start, then rolling monthly with 30 days' notice.",
    type: 'offer',
    releaseAt: '2027-01-08T10:00:00Z',
  },
]

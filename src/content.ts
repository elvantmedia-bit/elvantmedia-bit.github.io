export const LINKS = {
  enquiry: 'https://airtable.com/appo6tKDIPuFjMwVE/pagEIXUM5m4bGKl7P/form',
  privacy: 'https://docs.google.com/document/d/1BfcHfuJq2LjxLdyyHdyFlXBnwTvrDsZt0-4acLgSQzs/edit',
  email: 'mailto:elvantmedia@gmail.com',
  emailLabel: 'elvantmedia@gmail.com',
  instagram: 'https://www.instagram.com/elvantmedia2026/',
  instagramLabel: '@elvantmedia2026',
} as const

export const NAV_LINKS = [
  { href: '#approach', label: 'Approach' },
  { href: '#studio-websites', label: 'Websites' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#example-work', label: 'Example work' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
] as const

export const PILLARS = [
  {
    title: 'Content planning',
    copy: 'A calm monthly plan shaped around your timetable, classes, and studio rhythm.',
  },
  {
    title: 'Instagram designs',
    copy: 'Thoughtful feed posts and story frames that feel considered, local, and true to your studio.',
  },
  {
    title: 'Captions & hashtags',
    copy: 'Clear captions and local discovery hashtags written for independent UK studios.',
  },
  {
    title: 'Your approval first',
    copy: 'You review the month before anything is scheduled. Nothing goes live without your yes.',
  },
] as const

export const WEBSITE_FEATURES = [
  {
    title: 'Mobile-first studio design',
    copy: 'A calm, custom website shaped for phones first, so class details, the timetable, and the intro offer stay easy to find.',
  },
  {
    title: 'Direct booking-system links',
    copy: 'Buttons and pages wired straight to the studio’s existing booking system, such as Mindbody, Momence, or TeamUp.',
  },
  {
    title: 'Synced with Instagram',
    copy: 'The same studio voice, timetable, and offers appear on Instagram and on the website, so the two stay in step.',
  },
  {
    title: '£0 setup fee',
    copy: 'Growth and Premium include the custom studio website with no setup fee. One month to start, then rolling monthly.',
  },
  {
    title: 'Preview before launch',
    copy: 'You review the website before it goes live, the same way you approve Instagram content.',
  },
  {
    title: 'Unlocked in Growth & Premium',
    copy: 'Starter stays Instagram-only. The custom studio website is included from Growth (£275/month), with monthly updates on Premium.',
  },
] as const

export const STEPS = [
  {
    number: '01',
    title: 'Tell us about your studio',
    copy: 'Share your classes, neighbourhood, and how you like your studio to sound.',
  },
  {
    number: '02',
    title: 'We plan and create',
    copy: 'We prepare your month of posts, captions, and hashtags for your review. On Growth and Premium, we also prepare your studio website for preview.',
  },
  {
    number: '03',
    title: 'You review and approve',
    copy: 'You look through the month, and the website preview on Growth and Premium, then request any changes before scheduling or launch.',
  },
  {
    number: '04',
    title: 'Your content is scheduled and ready',
    copy: 'Once approved, your posts can be scheduled so the month is ready to go.',
  },
] as const

export const EXAMPLE_POSTS = [
  {
    kind: 'Timetable',
    kicker: 'This week',
    title: 'Studio timetable',
    body: 'Reformer · Mat · Slow flow',
    tone: 'sage',
  },
  {
    kind: 'Intro Offer',
    kicker: 'New here?',
    title: 'Try three classes',
    body: 'A gentle first visit for new students.',
    tone: 'cream',
  },
  {
    kind: 'Educational Tip',
    kicker: 'Practice note',
    title: 'Three slow breaths',
    body: 'Then reset. A quieter way into class.',
    tone: 'espresso',
  },
  {
    kind: 'Promotion',
    kicker: 'This month',
    title: 'Bring a friend',
    body: 'Share a class with someone new to the studio.',
    tone: 'terracotta',
  },
  {
    kind: 'Studio Tip',
    kicker: 'Before class',
    title: 'Arrive a little early',
    body: 'Settle in, find your reformer, and begin calmly.',
    tone: 'cream',
  },
  {
    kind: 'Class Series',
    kicker: 'Four weeks',
    title: 'Beginner foundations',
    body: 'A simple series for students starting Pilates or yoga.',
    tone: 'sage',
  },
] as const

export const DIFFERENTIATORS = [
  {
    number: '01',
    title: 'Full 9-post grid preview',
    copy: 'See how your whole month looks together before you approve it.',
  },
  {
    number: '02',
    title: '10-minute “What to Film” list',
    copy: 'Simple monthly phone shot prompts, so real studio footage is easy to capture.',
  },
  {
    number: '03',
    title: '5-minute monthly approval + Buffer auto-scheduling',
    copy: 'Approve once a month and your posts are scheduled for you.',
  },
  {
    number: '04',
    title: 'Monthly performance report',
    copy: 'Real month-over-month viewers/reach, followers, profile visits, and booking-link clicks.',
  },
  {
    number: '05',
    title: 'Zero lock-in',
    copy: 'No setup fee. One month to start, then rolling monthly with 30 days’ notice.',
  },
] as const

export const PACKAGES = [
  {
    name: 'Starter',
    price: '£150',
    recommended: false,
    scope: 'Instagram-only · website not included',
    highlight: null,
    summary: '8 feed posts · 2 video scripts',
    features: [
      'Instagram-only package — custom studio website is not included',
      'Custom studio brand kit (Month 1)',
      'Local discovery captions & hashtags',
      '5-minute monthly approval + Buffer auto-scheduling',
      '48-hour revisions before scheduling',
      'Shared Google Drive photo drop folder',
      'Monthly performance report (real month-over-month viewers/reach, followers, profile visits & booking-link clicks)',
    ],
  },
  {
    name: 'Growth',
    price: '£275',
    recommended: true,
    scope: 'Instagram + custom studio website',
    highlight: 'Custom studio website included',
    summary: '12 feed posts · 4 video scripts · 8 story frames · 1 campaign kit',
    features: [
      'Starter Instagram features, plus:',
      'Custom studio website included — mobile-first, wired to your existing booking system (e.g. Mindbody, Momence, TeamUp)',
      'Website pages for timetable, intro offer, and Instagram, with a preview before launch',
      '£0 setup fee for the studio website',
      'Free Month 1 Instagram profile & bio makeover (local search bio, matching Story Highlight covers, booking link-in-bio)',
      'Pinned “New Here?” 3-post welcome strip',
      'Full 9-post grid visual preview before approval',
      '10-minute monthly “What to Film” phone shot list',
      'Class-fill Story templates',
      '1 urgent Story swap per month',
      'Google Business Profile cross-posting (2–4 posts/month)',
    ],
  },
  {
    name: 'Premium',
    price: '£450',
    recommended: false,
    scope: 'Instagram + website, with monthly updates',
    highlight: 'Custom studio website + monthly updates',
    summary: '20 feed posts · 8 video scripts · 16 story frames · 2 campaign kits',
    features: [
      'Everything in Growth, plus:',
      'Custom studio website + monthly updates for workshops, seasonal offers, timetable, and photo refreshes',
      'Full Instagram management alongside ongoing website care',
      'DM booking quick-reply pack (5 copy-paste scripts)',
      'Real 5-star Google reviews turned into posts',
      '“Meet the Teacher” & beginner spotlights',
      'Workshop & intro-offer launch bursts',
      '2 urgent Story swaps per month',
      'Quarterly strategy refresh',
      'UK seasonal wellness calendar planning',
    ],
  },
] as const

export const FAQS = [
  {
    question: 'Do I approve everything?',
    answer: 'Yes. Nothing is posted, scheduled, or launched on a studio website without your approval.',
  },
  {
    question: 'Is a website included in every package?',
    answer:
      'Starter (£150/month) is Instagram-only, so a custom studio website is not included. Growth (£275/month) and Premium (£450/month) include a custom, mobile-first studio website with £0 setup fee. Premium also includes monthly website updates.',
  },
  {
    question: 'Do you replace our booking system?',
    answer:
      'No. On Growth and Premium, the studio website links straight to the booking system you already use, such as Mindbody, Momence, or TeamUp, along with your timetable, intro offer, and Instagram.',
  },
  {
    question: 'Is there a contract?',
    answer:
      'You start with one month, then it continues rolling monthly. After the first month, you can cancel with 30 days’ written notice. There is no setup fee.',
  },
  {
    question: 'Do you post for us?',
    answer:
      'Yes. Once you approve your month, we can schedule your posts for you with Buffer, or in Meta Business Suite if you grant partner access. Otherwise, we prepare everything ready to post from our schedule sheet.',
  },
  {
    question: 'Which studios do you work with?',
    answer: 'Independent Pilates and yoga studios across the UK.',
  },
  {
    question: 'How do we start?',
    answer:
      'Fill in our short enquiry form or email elvantmedia@gmail.com and tell us a little about your studio.',
  },
] as const

export const REPORT_METRICS = [
  { label: 'Viewers / reach', width: '72%' },
  { label: 'Followers', width: '54%' },
  { label: 'Profile visits', width: '63%' },
  { label: 'Booking-link clicks', width: '41%' },
] as const

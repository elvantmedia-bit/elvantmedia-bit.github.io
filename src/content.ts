export const LINKS = {
  enquiry: 'https://airtable.com/appo6tKDIPuFjMwVE/pagEIXUM5m4bGKl7P/form',
  privacy: 'https://docs.google.com/document/d/1BfcHfuJq2LjxLdyyHdyFlXBnwTvrDsZt0-4acLgSQzs/edit',
  email: 'mailto:elvantmedia@gmail.com',
  emailLabel: 'elvantmedia@gmail.com',
  instagram: 'https://www.instagram.com/elvantmedia2026/',
  instagramLabel: '@elvantmedia2026',
  terms: '#terms',
} as const

export const NAV_LINKS = [
  { href: '#problem', label: 'The problem' },
  { href: '#services', label: 'What we do' },
  { href: '#experience', label: 'The work' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
] as const

/** Manually controlled founding availability. Update these values when a place is taken. */
export const FOUNDING = {
  websitePlacesTotal: 5,
  websitePlacesRemaining: 5,
  carePlacesTotal: 3,
  carePlacesRemaining: 3,
} as const

export const PROBLEMS = [
  {
    title: 'The studio looks better in person',
    copy: 'The rooms feel considered. The website still looks like it was finished in a hurry.',
  },
  {
    title: 'The timetable is hard to find',
    copy: 'Class times sit in a PDF, a highlight, or a buried page. New students leave before they book.',
  },
  {
    title: 'Booking takes too many steps',
    copy: 'People should move from “this looks right” to your existing booking system without hunting.',
  },
  {
    title: 'The intro offer is easy to miss',
    copy: 'A first visit should be obvious. If the offer is hidden, the website is not doing its job.',
  },
] as const

export const SERVICES = [
  {
    number: '01',
    title: 'Website design',
    copy: 'A custom studio website with a clear homepage, class information, and a calm path to booking.',
  },
  {
    number: '02',
    title: 'Website redesigns',
    copy: 'An existing site, rebuilt so it matches the quality of the studio and is easier to use.',
  },
  {
    number: '03',
    title: 'Booking integration',
    copy: 'Links into the booking system you already use, such as Mindbody, Momence, or TeamUp, once we have confirmed your setup.',
  },
  {
    number: '04',
    title: 'Timetable presentation',
    copy: 'Class times laid out so students can scan the week on a phone and know what to book.',
  },
  {
    number: '05',
    title: 'Local SEO foundations',
    copy: 'Clear page titles, headings, and studio details so search engines can understand who you are and where you teach.',
  },
  {
    number: '06',
    title: 'Website maintenance',
    copy: 'Ongoing updates for timetables, prices, and offers, including changes taken from your latest Instagram posts.',
  },
] as const

export const STEPS = [
  {
    number: '01',
    title: 'Tell us about your studio',
    copy: 'Share your classes, booking system, and how you want the studio to feel online.',
  },
  {
    number: '02',
    title: 'We create a personalised preview',
    copy: 'You see a website direction made for your studio before you decide whether to go ahead.',
  },
  {
    number: '03',
    title: 'You decide whether to proceed',
    copy: 'The preview is free. If it is not right, you can walk away with no obligation.',
  },
  {
    number: '04',
    title: 'We build and launch',
    copy: 'Once we have everything we need, the usual aim is to launch in about seven days.',
  },
] as const

export const WEBSITE_INCLUDES = [
  'One-page website',
  'Custom visual design',
  'Mobile optimisation',
  'Studio-specific content',
  'Timetable and class information',
  'Booking links or a suitable existing booking integration',
  'Contact information',
  'Basic SEO foundations',
  'Agreed revisions',
] as const

export const WEBSITE_EXCLUDES = [
  'A new booking system, payments platform, or member app',
  'Ongoing monthly updates, unless you add Website Care',
  'Social media management, unless agreed separately',
  'Guaranteed search rankings or booking numbers',
] as const

export const CARE_INCLUDES = [
  'Small website content updates',
  'Timetable changes',
  'Pricing changes',
  'Introductory offer updates',
  'Updates taken from your latest Instagram posts',
  'Routine website checks',
  'Ongoing website support within an agreed scope',
] as const

export const WHY = [
  {
    title: 'Studio-specific understanding',
    copy: 'The site is planned around classes, first visits, timetables, and the way students actually book.',
  },
  {
    title: 'Design that matches the room',
    copy: 'A studio website should feel as considered as the space itself, on a phone and on a desktop.',
  },
  {
    title: 'Practical booking paths',
    copy: 'We connect the website to the tools you already use, rather than asking you to start again.',
  },
  {
    title: 'Personal attention',
    copy: 'You deal with a small studio, not a ticket queue. The preview, revisions, and launch stay close.',
  },
  {
    title: 'Clear communication',
    copy: 'You see the direction before you commit, and you know what is included before work begins.',
  },
  {
    title: 'Founding prices, stated plainly',
    copy: 'The website build is £149 for the first five studios. Website Care starts at £8.99 a month for the first three.',
  },
] as const

export const FAQS = [
  {
    question: 'What happens after I request a preview?',
    answer:
      'You send a short note about your studio through the enquiry form or by email. We use that to prepare a personalised website preview, then share it with you so you can decide whether you want to proceed.',
  },
  {
    question: 'Do I have to pay for a preview?',
    answer: 'No. The personalised website preview is free, and there is no obligation to continue.',
  },
  {
    question: 'How long does a website take?',
    answer:
      'Once we have all the required studio information, the usual aim is about seven days. Timing depends on how quickly details, images, and feedback come back.',
  },
  {
    question: 'Can you redesign my existing website?',
    answer:
      'Yes. We can rebuild an existing studio website so it is clearer, more current, and easier to use on a phone.',
  },
  {
    question: 'Can you integrate Mindbody?',
    answer:
      'We can usually add booking links to Mindbody if that is the system your studio already uses. We confirm what is possible for your setup before work begins. We do not replace Mindbody.',
  },
  {
    question: 'Can you integrate Momence?',
    answer:
      'We can usually add booking links to Momence if that is the system your studio already uses. We confirm what is possible for your setup before work begins. We do not replace Momence.',
  },
  {
    question: 'Can you integrate TeamUp?',
    answer:
      'We can usually add booking links to TeamUp if that is the system your studio already uses. We confirm what is possible for your setup before work begins. We do not replace TeamUp.',
  },
  {
    question: 'Do I own my website?',
    answer:
      'Ownership, hosting, and handover are confirmed in writing before you proceed. Ask us when you request your preview so the arrangement is clear for your studio.',
  },
  {
    question: 'Can I request changes after launch?',
    answer:
      'Yes. The website build includes agreed revisions. After launch, small updates can be handled through Website Care, or quoted separately if you are not on that plan.',
  },
  {
    question: 'What happens if I cancel the monthly plan?',
    answer:
      'Website Care is rolling monthly with 30 days’ notice and no setup fee. If you cancel, ongoing updates stop at the end of the notice period. What happens to hosting and the live site is confirmed in writing before you start.',
  },
  {
    question: 'Do you work outside Pilates and yoga?',
    answer:
      'The studio is focused on independent UK Pilates and yoga studios first. Other small-business websites may be considered later. If you are outside that focus, you can still ask.',
  },
  {
    question: 'Is social media management included?',
    answer:
      'Social media management is available as an additional service. It is not included in the website build or Website Care, and it is quoted separately.',
  },
  {
    question: 'What is the referral reward?',
    answer:
      'If a studio you refer becomes a Website Care client, you receive one free month of the update plan.',
  },
] as const

export const DEMO_CLASSES = [
  { time: '07:00', name: 'Reformer foundations', length: '50 min' },
  { time: '09:30', name: 'Slow flow', length: '60 min' },
  { time: '12:15', name: 'Express reformer', length: '45 min' },
  { time: '18:00', name: 'Evening yoga', length: '60 min' },
] as const

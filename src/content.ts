export const LINKS = {
  enquiry: 'https://airtable.com/appo6tKDIPuFjMwVE/pagEIXUM5m4bGKl7P/form',
  enquiryEmbed: 'https://airtable.com/embed/appo6tKDIPuFjMwVE/pagEIXUM5m4bGKl7P/form',
  privacy: '#privacy',
  privacySource: 'https://docs.google.com/document/d/1BfcHfuJq2LjxLdyyHdyFlXBnwTvrDsZt0-4acLgSQzs/edit',
  email: 'mailto:elvantmedia@gmail.com',
  emailLabel: 'elvantmedia@gmail.com',
  instagram: 'https://www.instagram.com/elvantmedia2026/',
  instagramLabel: '@elvantmedia2026',
} as const

export const NAV_LINKS = [
  { href: '#concept-work', label: 'Portfolio' },
  { href: '#services', label: 'Services' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQs' },
] as const

/** Manually controlled founding availability. Update these values when a place is taken. */
export const FOUNDING = {
  websitePlacesTotal: 5,
  websitePlacesRemaining: 5,
  carePlacesTotal: 3,
  carePlacesRemaining: 3,
} as const

export const PRICES = {
  websiteFounding: '£349',
  websiteStandard: '£599',
  careFounding: '£19',
  careStandard: '£29',
} as const

export const COST_NOTE =
  'Domain, hosting and booking software costs are confirmed before work starts.'

export const TERMS_NOTE =
  'Hosting, domain, cancellation, and support limits are confirmed before work starts.'

export const PROBLEMS = [
  {
    title: 'The studio looks better in person',
    copy: 'The rooms feel considered. The website still looks like it was finished in a\u00a0hurry.',
  },
  {
    title: 'The timetable is hard to find',
    copy: 'Class times sit in a PDF, a highlight, or a buried page. New students leave before they\u00a0book.',
  },
  {
    title: 'Booking takes too many steps',
    copy: 'People should move from “this looks right” to your existing booking system without\u00a0hunting.',
  },
  {
    title: 'The intro offer is easy to miss',
    copy: 'A first visit should be obvious. If the offer is hidden, the website is not doing its job.',
  },
] as const

export const SERVICES = [
  {
    title: 'Custom website design',
    copy: 'A one-page studio website, designed around your rooms, classes, and first visit.',
  },
  {
    title: 'Timetable and booking integration',
    copy: 'The week laid out clearly, with links into the booking system you already use.',
  },
  {
    title: 'Local SEO foundations',
    copy: 'Clear titles, headings, and studio details so the site can be understood in search.',
  },
  {
    title: 'Ongoing website maintenance',
    copy: 'Small updates to timetables, prices, and offers, within an agreed Website Care scope.',
  },
  {
    title: 'Designed for Pilates and yoga',
    copy: 'The work is focused on independent UK Pilates and yoga studios.',
  },
] as const

export const STEPS = [
  {
    number: '01',
    title: 'Tell us about your studio',
    copy: 'Share your classes, booking system, and how you want the studio to feel\u00a0online.',
  },
  {
    number: '02',
    title: 'We create a personalised preview',
    copy: 'The preview is free. You see a website direction made for your studio before any build begins.',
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
  'Custom-designed one-page website',
  'Premium visual design',
  'Mobile optimisation',
  'Studio-specific copy and content',
  'Timetable and class information',
  'Booking links or suitable confirmed integrations',
  'Introductory offer presentation',
  'Contact information',
  'Basic SEO foundations',
  'Agreed revisions',
] as const

export const WEBSITE_EXCLUDES = [
  'A new booking system, payments platform, or member app',
  'Ongoing monthly updates, unless you add Website Care',
  'Social media management, unless agreed separately',
  'Guaranteed search rankings or booking numbers',
  'Domain, hosting, and booking software costs',
] as const

export const CARE_INCLUDES = [
  'Small website content updates',
  'Timetable changes',
  'Pricing changes',
  'Introductory offer updates',
  'Routine website checks',
  'Ongoing support within an agreed scope',
] as const

export const CARE_EXCLUDES = [
  'New pages, quoted separately',
  'Redesigns, quoted separately',
  'New features, quoted separately',
  'Social media management, unless agreed separately',
] as const

export const SOCIAL_INCLUDES = [
  'Available separately from the website build and Website Care',
  'Scope agreed around the studio’s requirements',
  'Pricing confirmed before any work starts',
] as const

export const SOCIAL_EXCLUDES = [
  'No fixed packages or prices',
  'Not included in the website build',
  'Not included in Website Care',
] as const

export const STUDIO_INTRO =
  'Elvant Media is a small UK website studio for independent Pilates and yoga studios. We design clear studio websites, then keep the practical details easy to find: the timetable, the first visit, and the path into booking.'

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
    question: 'How much does a website cost?',
    answer:
      'The founding website build is £349 one-off for the first five studios. The future standard price is £599 one-off. Website Care is £19 a month as a Founding Studio Offer, and the future standard price is £29 a month. Social media management is available separately. Pricing depends on the studio’s requirements and scope, with no fixed packages or prices. Domain, hosting and booking software costs are confirmed before work starts.',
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
      'Ownership, hosting, and handover are confirmed before work starts. Ask when you request your preview so the arrangement is clear for your studio.',
  },
  {
    question: 'Can I request changes after launch?',
    answer:
      'Yes. The website build includes agreed revisions. After launch, small updates can be handled through Website Care, or quoted separately if you are not on that plan.',
  },
  {
    question: 'What happens if I cancel the monthly plan?',
    answer:
      'Cancellation, hosting, and what happens to the live site are confirmed before work starts. If Website Care ends, ongoing updates stop as agreed for that studio.',
  },
  {
    question: 'Do you work outside Pilates and yoga?',
    answer:
      'The studio is focused on independent UK Pilates and yoga studios first. Other small-business websites may be considered later. If you are outside that focus, you can still ask.',
  },
  {
    question: 'Is social media management included?',
    answer:
      'Social media management is available separately. Pricing depends on the studio’s requirements and scope. There are no fixed packages or prices, and it is not included in the website build or Website Care.',
  },
  {
    question: 'What is the referral reward?',
    answer:
      'If a studio you refer becomes a Website Care client, you receive one free month of Website Care.',
  },
] as const


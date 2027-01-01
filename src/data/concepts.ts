import type { StudioImageName } from './images'

export type ConceptId = 'reformer' | 'hot-yoga' | 'minimal-yoga'
export type ConceptPage = 'home' | 'timetable' | 'offer' | 'booking'

export type ConceptClass = {
  day: string
  time: string
  name: string
  length: string
  teacher: string
}

export type ConceptStudio = {
  id: ConceptId
  name: string
  styleLabel: string
  designDirection: string
  location: string
  kicker: string
  headline: string
  lede: string
  about: string
  offerTitle: string
  offerPrice: string
  offerCopy: string
  bookingSystem: string
  heroImage: StudioImageName
  detailImage: StudioImageName
  galleryImage: StudioImageName
  galleryAlt: string
  detailAlt: string
  classes: ConceptClass[]
}

export const CONCEPT_ORDER: ConceptId[] = ['reformer', 'hot-yoga', 'minimal-yoga']

export const CONCEPTS: Record<ConceptId, ConceptStudio> = {
  reformer: {
    id: 'reformer',
    name: 'Mira Reformer',
    styleLabel: 'Warm boutique reformer',
    designDirection: 'Warm, quiet, and built around the week’s reformer timetable.',
    location: 'Fictional studio · Bristol',
    kicker: 'Boutique reformer · small classes',
    headline: 'A quieter kind of strength.',
    lede: 'Reformer classes in a warm, considered room. The week’s timetable, a first-visit offer, and a clear way into booking.',
    about:
      'Mira Reformer is a fictional boutique reformer studio. This concept site shows how a small studio can feel calm online without hiding the practical details.',
    offerTitle: 'First reformer class',
    offerPrice: '£15',
    offerCopy: 'A first visit for new students. Arrive ten minutes early, and we will show you the room.',
    bookingSystem: 'Mindbody',
    heroImage: 'reformers-warm',
    detailImage: 'straps-reformer',
    galleryImage: 'reformers-warm',
    galleryAlt: 'Warm reformer studio with a row of reformers in soft daylight',
    detailAlt: 'Person lying on a reformer and holding the straps',
    classes: [
      { day: 'Monday', time: '07:00', name: 'Reformer foundations', length: '50 min', teacher: 'Studio team' },
      { day: 'Monday', time: '18:15', name: 'Evening reformer', length: '50 min', teacher: 'Studio team' },
      { day: 'Tuesday', time: '09:30', name: 'Slow reformer', length: '55 min', teacher: 'Studio team' },
      { day: 'Wednesday', time: '12:15', name: 'Express reformer', length: '45 min', teacher: 'Studio team' },
      { day: 'Thursday', time: '07:00', name: 'Reformer strength', length: '50 min', teacher: 'Studio team' },
      { day: 'Friday', time: '10:00', name: 'Open reformer', length: '50 min', teacher: 'Studio team' },
      { day: 'Saturday', time: '09:00', name: 'Weekend reformer', length: '55 min', teacher: 'Studio team' },
    ],
  },
  'hot-yoga': {
    id: 'hot-yoga',
    name: 'Noor Heat',
    styleLabel: 'Heated yoga studio',
    designDirection: 'Darker and calmer, with the first visit kept in plain view.',
    location: 'Fictional studio · Manchester',
    kicker: 'Heated yoga · evening practice',
    headline: 'Heat, quiet, and a clear first visit.',
    lede: 'A darker studio website for heated yoga. Class times stay readable, and the intro offer sits in plain view.',
    about:
      'Noor Heat is a fictional heated yoga studio. This concept shows a more dramatic visual direction while keeping booking and the timetable easy to use.',
    offerTitle: 'First heated class',
    offerPrice: '£12',
    offerCopy: 'A first visit for new students. Bring water, and arrive in time to settle before the room warms.',
    bookingSystem: 'Momence',
    heroImage: 'yoga-studio',
    detailImage: 'yoga-candle',
    galleryImage: 'yoga-studio',
    galleryAlt: 'Empty yoga studio with mats, blocks, and a circular wall installation',
    detailAlt: 'Person in a seated forward fold on a yoga mat beside a lit candle',
    classes: [
      { day: 'Monday', time: '06:30', name: 'Hot vinyasa', length: '60 min', teacher: 'Studio team' },
      { day: 'Tuesday', time: '19:00', name: 'Candle heat', length: '75 min', teacher: 'Studio team' },
      { day: 'Wednesday', time: '12:00', name: 'Lunch heat', length: '45 min', teacher: 'Studio team' },
      { day: 'Thursday', time: '18:30', name: 'Hot slow flow', length: '60 min', teacher: 'Studio team' },
      { day: 'Friday', time: '07:15', name: 'Morning heat', length: '60 min', teacher: 'Studio team' },
      { day: 'Saturday', time: '10:00', name: 'Weekend heat', length: '75 min', teacher: 'Studio team' },
      { day: 'Sunday', time: '17:00', name: 'Restore in heat', length: '60 min', teacher: 'Studio team' },
    ],
  },
  'minimal-yoga': {
    id: 'minimal-yoga',
    name: 'Field & Form',
    styleLabel: 'Bright minimal yoga',
    designDirection: 'Light, open, and easy to scan on a phone.',
    location: 'Fictional studio · Leeds',
    kicker: 'Community yoga · daylight studio',
    headline: 'Come as you are.\nThe week is easy to read.',
    lede: 'A bright, minimal website for a neighbourhood yoga studio. Classes, prices, and the first visit stay simple.',
    about:
      'Field & Form is a fictional community yoga studio. This concept keeps the page light, open, and practical on a phone.',
    offerTitle: 'First week',
    offerPrice: '£18',
    offerCopy: 'Unlimited classes for seven days. A simple way to try the studio before choosing a membership.',
    bookingSystem: 'TeamUp',
    heroImage: 'mats-light',
    detailImage: 'window-practice',
    galleryImage: 'mats-light',
    galleryAlt: 'People balancing on tiptoe on yoga mats in a bright studio',
    detailAlt: 'Person holding a forearm plank on a green yoga mat by a window',
    classes: [
      { day: 'Monday', time: '07:30', name: 'Morning flow', length: '60 min', teacher: 'Studio team' },
      { day: 'Tuesday', time: '18:00', name: 'Community vinyasa', length: '60 min', teacher: 'Studio team' },
      { day: 'Wednesday', time: '09:30', name: 'Gentle yoga', length: '55 min', teacher: 'Studio team' },
      { day: 'Thursday', time: '12:15', name: 'Lunchtime stretch', length: '45 min', teacher: 'Studio team' },
      { day: 'Friday', time: '17:45', name: 'Friday unwind', length: '60 min', teacher: 'Studio team' },
      { day: 'Saturday', time: '09:00', name: 'Saturday flow', length: '70 min', teacher: 'Studio team' },
      { day: 'Sunday', time: '10:30', name: 'Sunday restore', length: '60 min', teacher: 'Studio team' },
    ],
  },
}

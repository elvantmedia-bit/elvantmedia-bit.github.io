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
  classes: ConceptClass[]
}

export const CONCEPT_ORDER: ConceptId[] = ['reformer', 'hot-yoga', 'minimal-yoga']

export const CONCEPTS: Record<ConceptId, ConceptStudio> = {
  reformer: {
    id: 'reformer',
    name: 'Mira Reformer',
    styleLabel: 'Warm boutique reformer',
    location: 'Fictional studio · Bristol',
    kicker: 'Boutique reformer · small classes',
    headline: 'A quieter kind of strength.',
    lede: 'Reformer classes in a warm, considered room. The week’s timetable, a first-visit offer, and a clear way into booking.',
    about:
      'Mira is a fictional boutique reformer studio. This concept site shows how a small studio can feel calm online without hiding the practical details.',
    offerTitle: 'First reformer class',
    offerPrice: '£15',
    offerCopy: 'A first visit for new students. Arrive ten minutes early, and we will show you the room.',
    bookingSystem: 'Mindbody',
    heroImage: 'reformers-warm',
    detailImage: 'straps-reformer',
    galleryImage: 'reformers-warm',
    galleryAlt: 'Warm reformer studio with a row of reformers in soft daylight',
    classes: [
      { day: 'Monday', time: '07:00', name: 'Reformer foundations', length: '50 min', teacher: 'Asha' },
      { day: 'Monday', time: '18:15', name: 'Evening reformer', length: '50 min', teacher: 'Asha' },
      { day: 'Tuesday', time: '09:30', name: 'Slow reformer', length: '55 min', teacher: 'Leah' },
      { day: 'Wednesday', time: '12:15', name: 'Express reformer', length: '45 min', teacher: 'Asha' },
      { day: 'Thursday', time: '07:00', name: 'Reformer strength', length: '50 min', teacher: 'Leah' },
      { day: 'Friday', time: '10:00', name: 'Open reformer', length: '50 min', teacher: 'Asha' },
      { day: 'Saturday', time: '09:00', name: 'Weekend reformer', length: '55 min', teacher: 'Leah' },
    ],
  },
  'hot-yoga': {
    id: 'hot-yoga',
    name: 'Noor Heat',
    styleLabel: 'Dark luxury hot yoga',
    location: 'Fictional studio · Manchester',
    kicker: 'Heated yoga · evening practice',
    headline: 'Heat, quiet, and a clear first visit.',
    lede: 'A darker studio website for heated yoga. Class times stay readable, and the intro offer sits in plain view.',
    about:
      'Noor Heat is a fictional hot yoga studio. This concept shows a more dramatic visual direction while keeping booking and the timetable easy to use.',
    offerTitle: 'First heated class',
    offerPrice: '£12',
    offerCopy: 'A first visit for new students. Bring water, and arrive in time to settle before the room warms.',
    bookingSystem: 'Momence',
    heroImage: 'studio-windows',
    detailImage: 'dark-reformer',
    galleryImage: 'studio-windows',
    galleryAlt: 'Dark reformer studio with window light and a row of machines',
    classes: [
      { day: 'Monday', time: '06:30', name: 'Hot vinyasa', length: '60 min', teacher: 'Rafi' },
      { day: 'Tuesday', time: '19:00', name: 'Candle heat', length: '75 min', teacher: 'Noor' },
      { day: 'Wednesday', time: '12:00', name: 'Lunch heat', length: '45 min', teacher: 'Rafi' },
      { day: 'Thursday', time: '18:30', name: 'Hot slow flow', length: '60 min', teacher: 'Noor' },
      { day: 'Friday', time: '07:15', name: 'Morning heat', length: '60 min', teacher: 'Rafi' },
      { day: 'Saturday', time: '10:00', name: 'Weekend heat', length: '75 min', teacher: 'Noor' },
      { day: 'Sunday', time: '17:00', name: 'Restore in heat', length: '60 min', teacher: 'Rafi' },
    ],
  },
  'minimal-yoga': {
    id: 'minimal-yoga',
    name: 'Field & Form',
    styleLabel: 'Bright minimal community yoga',
    location: 'Fictional studio · Leeds',
    kicker: 'Community yoga · daylight studio',
    headline: 'Come as you are. The week is easy to read.',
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
    galleryAlt: 'Bright studio floor with yoga mats and window light',
    classes: [
      { day: 'Monday', time: '07:30', name: 'Morning flow', length: '60 min', teacher: 'Ivy' },
      { day: 'Tuesday', time: '18:00', name: 'Community vinyasa', length: '60 min', teacher: 'Sam' },
      { day: 'Wednesday', time: '09:30', name: 'Gentle yoga', length: '55 min', teacher: 'Ivy' },
      { day: 'Thursday', time: '12:15', name: 'Lunchtime stretch', length: '45 min', teacher: 'Sam' },
      { day: 'Friday', time: '17:45', name: 'Friday unwind', length: '60 min', teacher: 'Ivy' },
      { day: 'Saturday', time: '09:00', name: 'Saturday flow', length: '70 min', teacher: 'Sam' },
      { day: 'Sunday', time: '10:30', name: 'Sunday restore', length: '60 min', teacher: 'Ivy' },
    ],
  },
}

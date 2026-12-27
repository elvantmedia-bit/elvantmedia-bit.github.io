import type { StudioTheme } from '../components/PhonePreview'

export type FeedMode = 'before' | 'after'

export type StudioSlide = {
  kicker: string
  title: string
  body: string
}

export type StudioPost = {
  id: string
  pinned?: boolean
  reel?: boolean
  kind: string
  kicker: string
  title: string
  art: string
  slides: StudioSlide[]
  caption: string
  hashtags: string[]
  annotation: string
}

export type StudioStory = {
  id: string
  label: string
  slides: StudioSlide[]
}

export type StudioThemePack = {
  id: StudioTheme
  label: string
  studioName: string
  handle: string
  location: string
  bioAfter: string
  bioBefore: string
  linkLabel: string
  palette: {
    bg: string
    ink: string
    accent: string
    soft: string
    card: string
  }
}

export const STUDIO_THEME_PACKS: Record<StudioTheme, StudioThemePack> = {
  reformer: {
    id: 'reformer',
    label: 'Warm Reformer',
    studioName: 'Solis Reformer & Yoga',
    handle: '@solisstudio.demo',
    location: 'London, UK',
    bioAfter:
      'Independent reformer and yoga studio in London. Small classes, calm rooms, first visits welcome.',
    bioBefore: 'Pilates yoga London. DM for info!!! Classes sometimes.',
    linkLabel: 'Book a class',
    palette: {
      bg: '#f3ebe1',
      ink: '#25221f',
      accent: '#c77f68',
      soft: '#efe6d8',
      card: '#fffdf9',
    },
  },
  botanical: {
    id: 'botanical',
    label: 'Botanical Yoga',
    studioName: 'Solis Reformer & Yoga',
    handle: '@solisstudio.demo',
    location: 'London, UK',
    bioAfter:
      'Independent yoga and reformer studio in London. Garden-calm rooms, slow classes, first visits welcome.',
    bioBefore: 'yoga studio vibes 🌿 book maybe? timetable in highlights idk',
    linkLabel: 'Book a class',
    palette: {
      bg: '#eef2ea',
      ink: '#243028',
      accent: '#6f8a6c',
      soft: '#dce6d6',
      card: '#f7f6f1',
    },
  },
  loft: {
    id: 'loft',
    label: 'Minimalist Loft',
    studioName: 'Solis Reformer & Yoga',
    handle: '@solisstudio.demo',
    location: 'London, UK',
    bioAfter:
      'Independent reformer and yoga studio in London. Quiet loft rooms, clear timetable, first visits welcome.',
    bioBefore: 'STUDIO. classes. london. link in bio maybe.',
    linkLabel: 'Book a class',
    palette: {
      bg: '#f4f2ee',
      ink: '#1f1e1c',
      accent: '#5c5852',
      soft: '#e6e1d8',
      card: '#fbfaf7',
    },
  },
}

const AFTER_POSTS: Record<StudioTheme, StudioPost[]> = {
  reformer: [
    {
      id: 'welcome',
      pinned: true,
      kind: 'Pinned welcome',
      kicker: 'New here?',
      title: 'Three classes',
      art: 'welcome',
      slides: [
        { kicker: 'New here?', title: 'Three classes', body: 'A gentle first visit for anyone new to the studio.' },
        { kicker: 'What to expect', title: 'Small rooms', body: 'A calm welcome, a clear start, and time to settle in.' },
        { kicker: 'Book', title: 'Start softly', body: 'Use the booking link in the bio when you are ready.' },
      ],
      caption:
        'New here? Start with three classes and see how the room feels. Solis is an independent London studio with small reformer and yoga sessions, a clear welcome, and space to arrive as you are.',
      hashtags: ['#LondonPilates', '#ReformerPilates', '#LondonYoga', '#BeginnerPilates'],
      annotation:
        'Pinned welcome posts sit at the top of the grid so a first-time visitor can understand the studio before scrolling further.',
    },
    {
      id: 'timetable',
      pinned: true,
      kind: 'Pinned welcome',
      kicker: 'This week',
      title: 'Timetable',
      art: 'timetable',
      slides: [
        { kicker: 'This week', title: 'Timetable', body: 'Reformer · Mat · Slow flow, laid out in one calm view.' },
        { kicker: 'Weekdays', title: 'Quiet mornings', body: 'A simple way to see which sessions still have space.' },
      ],
      caption:
        'This week at Solis: reformer, mat, and slow flow. Save the timetable, pick a session that fits your day, and book from the link in the bio.',
      hashtags: ['#LondonPilates', '#PilatesTimetable', '#LondonStudio'],
      annotation:
        'A pinned timetable post answers the practical question first: when can someone actually come in?',
    },
    {
      id: 'visit',
      pinned: true,
      kind: 'Pinned welcome',
      kicker: 'First visit',
      title: 'What to bring',
      art: 'visit',
      slides: [
        { kicker: 'First visit', title: 'What to bring', body: 'Grip socks, water, and a layer for afterwards.' },
        { kicker: 'Arrive', title: 'Five minutes early', body: 'Time to find a reformer and settle before class.' },
      ],
      caption:
        'First visit? Bring grip socks, water, and a light layer. Arrive a few minutes early so you can settle in before class begins.',
      hashtags: ['#BeginnerPilates', '#LondonPilates', '#FirstClass'],
      annotation:
        'The third pinned post removes first-timer nerves with practical details, completing the New Here? welcome strip.',
    },
    {
      id: 'classfill',
      kind: 'Class-fill',
      kicker: 'This week',
      title: 'Tuesday reformer',
      art: 'classfill',
      slides: [
        { kicker: 'Quiet session', title: 'Tuesday reformer', body: 'A smaller weekday class with space to move slowly.' },
      ],
      caption:
        'Tuesday reformer still has space. A quieter weekday session for anyone who prefers a smaller room and a slower start.',
      hashtags: ['#LondonPilates', '#ReformerClass', '#WeekdayPilates'],
      annotation:
        'Class-fill posts point to a specific session without pressure, using the real timetable rather than invented urgency.',
    },
    {
      id: 'teacher',
      kind: 'Teacher spotlight',
      kicker: 'Meet the teacher',
      title: 'Example teacher',
      art: 'teacher',
      slides: [
        { kicker: 'Meet the teacher', title: 'Example teacher', body: 'A warm introduction for anyone new to the room.' },
        { kicker: 'In class', title: 'Clear cues', body: 'Simple guidance, room to ask questions, no rush.' },
      ],
      caption:
        'Meet the teacher. Example studio profile for this demo: calm cues, small groups, and a welcome for first-timers. This is a fictional layout, not a real instructor profile.',
      hashtags: ['#LondonPilates', '#PilatesTeacher', '#LondonYoga'],
      annotation:
        'Teacher spotlights put a face and a tone to the studio, which helps first visits feel less anonymous.',
    },
    {
      id: 'guide',
      kind: 'Beginner guide',
      kicker: 'Reformer ease',
      title: 'Beginner guide',
      art: 'guide',
      slides: [
        { kicker: '01', title: 'Arrive early', body: 'Give yourself a few quiet minutes before class.' },
        { kicker: '02', title: 'Ask for a cue', body: 'Teachers can show a simpler option at any point.' },
        { kicker: '03', title: 'Move slowly', body: 'The reformer rewards control more than speed.' },
      ],
      caption:
        'A beginner reformer guide: arrive early, ask for a cue, and move slowly. The first class is for learning the room, not for keeping up.',
      hashtags: ['#BeginnerPilates', '#ReformerPilates', '#LondonPilates'],
      annotation:
        'Educational posts make the studio feel usable. They answer the quiet questions people have before they book.',
    },
    {
      id: 'reel',
      reel: true,
      kind: 'Studio atmosphere',
      kicker: 'Reel preview',
      title: 'The room',
      art: 'reel',
      slides: [
        { kicker: 'Reel preview', title: 'The room', body: 'Light, quiet, and ready for class. Example motion layout.' },
      ],
      caption:
        'A short look at the room before class: light across the reformers, a quiet floor, and space to arrive. Example Reel layout for this fictional studio.',
      hashtags: ['#LondonStudio', '#PilatesStudio', '#LondonYoga'],
      annotation:
        'Atmosphere Reels show the feeling of the studio. This card is an animated example layout, not filmed client footage.',
    },
    {
      id: 'season',
      kind: 'Seasonal UK',
      kicker: 'January',
      title: 'A slower start',
      art: 'season',
      slides: [
        { kicker: 'January', title: 'A slower start', body: 'Winter classes, warm rooms, no January pressure.' },
      ],
      caption:
        'January in the studio: a slower start, warm rooms, and classes that do not ask you to reinvent the year. Book a session that fits a quieter week.',
      hashtags: ['#LondonPilates', '#JanuaryYoga', '#UKStudio'],
      annotation:
        'Seasonal UK posts keep the feed current without chasing trends. The tone stays calm and local.',
    },
    {
      id: 'experience',
      kind: 'Example layout',
      kicker: 'In the room',
      title: 'A first class',
      art: 'experience',
      slides: [
        { kicker: 'Example layout', title: 'A first class', body: 'How a first visit can feel. Not a client review.' },
      ],
      caption:
        'A first class, gently. Example layout showing how a studio might describe the feeling of arriving, settling, and leaving a little clearer. Not a client review or result.',
      hashtags: ['#LondonPilates', '#FirstClass', '#LondonYoga'],
      annotation:
        'Experience graphics can describe the visit without inventing testimonials. This card is labelled as an example layout.',
    },
  ],
  botanical: [],
  loft: [],
}

function retitle(posts: StudioPost[], theme: StudioTheme): StudioPost[] {
  if (theme === 'reformer') return posts
  return posts.map((post) => {
    if (theme === 'botanical') {
      const titles: Record<string, Partial<StudioPost>> = {
        welcome: { title: 'Soft opening', caption: post.caption.replace('reformer and yoga', 'yoga and reformer') },
        timetable: { title: 'Garden flow' },
        classfill: { title: 'Morning flow', kicker: 'Quiet class' },
        guide: { title: 'Beginner flow', kicker: 'Barefoot ease' },
        season: { title: 'Winter light' },
      }
      return { ...post, ...titles[post.id] }
    }
    const titles: Record<string, Partial<StudioPost>> = {
      welcome: { title: 'First visit' },
      timetable: { title: 'Hours' },
      visit: { title: 'Arrive' },
      classfill: { title: 'Open mats' },
      guide: { title: 'Quiet focus' },
      season: { title: 'Clear January' },
    }
    return { ...post, ...titles[post.id] }
  })
}

AFTER_POSTS.botanical = retitle(AFTER_POSTS.reformer, 'botanical')
AFTER_POSTS.loft = retitle(AFTER_POSTS.reformer, 'loft')

const BEFORE_POSTS: StudioPost[] = [
  {
    id: 'b1',
    kind: 'Unsorted',
    kicker: 'promo??',
    title: 'SALE',
    art: 'messy-a',
    slides: [{ kicker: 'Before', title: 'SALE', body: 'A loud promo with no studio context.' }],
    caption: 'SALE THIS WEEK DM US!!!!',
    hashtags: ['#fitness', '#london'],
    annotation: 'Before Elvant, a feed often leads with a shouty promo and no welcome for new students.',
  },
  {
    id: 'b2',
    kind: 'Unsorted',
    kicker: 'class',
    title: 'maybe 6pm',
    art: 'messy-b',
    slides: [{ kicker: 'Before', title: 'maybe 6pm', body: 'A timetable fragment with no full week view.' }],
    caption: 'class tonight if anyone wants',
    hashtags: ['#pilates'],
    annotation: 'Scattered timetable posts make it hard to see the week at a glance.',
  },
  {
    id: 'b3',
    kind: 'Unsorted',
    kicker: 'quote',
    title: 'breathe',
    art: 'messy-c',
    slides: [{ kicker: 'Before', title: 'breathe', body: 'A generic quote with no studio identity.' }],
    caption: 'just breathe ✨',
    hashtags: ['#yoga', '#vibes'],
    annotation: 'Generic quotes fill the grid without helping someone decide to visit.',
  },
  {
    id: 'b4',
    kind: 'Unsorted',
    kicker: 'PHOTO',
    title: 'studio',
    art: 'messy-d',
    slides: [{ kicker: 'Before', title: 'studio', body: 'A cropped room photo with no caption craft.' }],
    caption: 'studio pic',
    hashtags: [],
    annotation: 'Uncaptioned room photos waste a chance to explain the space.',
  },
  {
    id: 'b5',
    kind: 'Unsorted',
    kicker: 'INFO',
    title: 'prices?',
    art: 'messy-e',
    slides: [{ kicker: 'Before', title: 'prices?', body: 'Pricing buried in a hard-to-read graphic.' }],
    caption: 'prices in highlights maybe',
    hashtags: ['#londonfitness'],
    annotation: 'Practical details get lost when the bio, highlights, and grid do not agree.',
  },
  {
    id: 'b6',
    kind: 'Unsorted',
    kicker: 'reel',
    title: 'clip',
    art: 'messy-f',
    slides: [{ kicker: 'Before', title: 'clip', body: 'A leftover clip with no title or next step.' }],
    caption: 'new reel',
    hashtags: ['#reels'],
    annotation: 'A Reel without a clear studio feeling or booking path rarely helps a first visit.',
  },
  {
    id: 'b7',
    kind: 'Unsorted',
    kicker: 'monday',
    title: 'motivation',
    art: 'messy-a',
    slides: [{ kicker: 'Before', title: 'motivation', body: 'A Monday slogan in a different visual style.' }],
    caption: 'monday motivation lets go',
    hashtags: ['#mondaymotivation'],
    annotation: 'Trend posts in a different style break the visual identity of the grid.',
  },
  {
    id: 'b8',
    kind: 'Unsorted',
    kicker: 'event',
    title: 'workshop',
    art: 'messy-c',
    slides: [{ kicker: 'Before', title: 'workshop', body: 'An event tile with no date hierarchy.' }],
    caption: 'workshop soon watch this space',
    hashtags: [],
    annotation: 'Event posts need a date, a place, and a next step. This example has none of those.',
  },
  {
    id: 'b9',
    kind: 'Unsorted',
    kicker: 'old',
    title: '2024',
    art: 'messy-b',
    slides: [{ kicker: 'Before', title: '2024', body: 'An outdated tile still sitting in the recent grid.' }],
    caption: 'throwback',
    hashtags: ['#tbt'],
    annotation: 'An unplanned grid makes the studio look quieter and less current than it is.',
  },
]

const STORIES_AFTER: Record<StudioTheme, StudioStory[]> = {
  reformer: [
    {
      id: 'new-here',
      label: 'New Here',
      slides: [
        { kicker: 'New Here', title: 'Welcome in', body: 'Solis is a fictional London studio used for this demo.' },
        { kicker: 'New Here', title: 'Small classes', body: 'Reformer and yoga sessions, with room to ask questions.' },
        { kicker: 'New Here', title: 'Start softly', body: 'The pinned grid posts explain the first visit.' },
      ],
    },
    {
      id: 'classes',
      label: 'Classes',
      slides: [
        { kicker: 'Classes', title: 'This week', body: 'Reformer, mat, and slow flow in one calm timetable.' },
        { kicker: 'Classes', title: 'Weekday space', body: 'Quieter sessions are highlighted when the room is open.' },
      ],
    },
    {
      id: 'teachers',
      label: 'Teachers',
      slides: [
        { kicker: 'Teachers', title: 'Example teacher', body: 'A fictional spotlight, not a real instructor profile.' },
        { kicker: 'Teachers', title: 'Clear cues', body: 'Warm introductions help first visits feel less anonymous.' },
      ],
    },
    {
      id: 'studio',
      label: 'Studio',
      slides: [
        { kicker: 'Studio', title: 'The room', body: 'Light, quiet floors, and space to arrive.' },
        { kicker: 'Studio', title: 'London', body: 'Independent studio demo · not a client.' },
      ],
    },
    {
      id: 'book',
      label: 'Book',
      slides: [
        { kicker: 'Book', title: 'Link in bio', body: 'A clear booking path, shown here as an example layout.' },
        { kicker: 'Book', title: 'First visit', body: 'Grip socks, water, and a few minutes to settle.' },
      ],
    },
  ],
  botanical: [],
  loft: [],
}

STORIES_AFTER.botanical = STORIES_AFTER.reformer.map((story) => ({
  ...story,
  slides: story.slides.map((slide) => ({
    ...slide,
    body: slide.body.replace('Reformer and yoga', 'Yoga and reformer').replace('Reformer, mat', 'Garden flow, mat'),
  })),
}))

STORIES_AFTER.loft = STORIES_AFTER.reformer.map((story) => ({
  ...story,
  slides: story.slides.map((slide) => ({
    ...slide,
    body: slide.body.replace('Small classes', 'Quiet loft classes'),
  })),
}))

const STORIES_BEFORE: StudioStory[] = [
  {
    id: 'random-1',
    label: 'hi',
    slides: [{ kicker: 'Before', title: 'hi', body: 'An unclear highlight with no welcome.' }],
  },
  {
    id: 'random-2',
    label: 'stuff',
    slides: [{ kicker: 'Before', title: 'stuff', body: 'A catch-all highlight that hides the timetable.' }],
  },
  {
    id: 'random-3',
    label: '2023',
    slides: [{ kicker: 'Before', title: '2023', body: 'An old highlight still sitting on the profile.' }],
  },
]

export function getStudioPosts(theme: StudioTheme, mode: FeedMode) {
  return mode === 'after' ? AFTER_POSTS[theme] : BEFORE_POSTS
}

export function getStudioStories(theme: StudioTheme, mode: FeedMode) {
  return mode === 'after' ? STORIES_AFTER[theme] : STORIES_BEFORE
}

export type StudioTheme = 'reformer' | 'botanical' | 'loft'

const THEMES: Record<
  StudioTheme,
  {
    handle: string
    highlights: string[]
    posts: { tone: string; kicker: string; title: string }[]
  }
> = {
  reformer: {
    handle: 'demo.studio',
    highlights: ['New here', 'Timetable', 'Intro', 'Teachers'],
    posts: [
      { tone: 'tone-sage', kicker: 'New here?', title: 'Three classes' },
      { tone: 'tone-cream', kicker: 'This week', title: 'Timetable' },
      { tone: 'tone-terracotta', kicker: 'Intro', title: 'First visit' },
      { tone: 'tone-cream', kicker: 'Practice', title: 'Slow Saturday' },
      { tone: 'tone-sage', kicker: 'Reset', title: 'Three breaths' },
      { tone: 'tone-espresso', kicker: 'Studio', title: 'Bring a friend' },
      { tone: 'tone-cream', kicker: 'Notes', title: 'This week' },
      { tone: 'tone-sage', kicker: 'Tip', title: 'Reformer ease' },
      { tone: 'tone-cream', kicker: 'Welcome', title: 'New here?' },
    ],
  },
  botanical: {
    handle: 'demo.studio',
    highlights: ['Begin', 'Flow', 'Garden', 'Teachers'],
    posts: [
      { tone: 'tone-leaf', kicker: 'Begin', title: 'Soft opening' },
      { tone: 'tone-moss', kicker: 'This week', title: 'Garden flow' },
      { tone: 'tone-clay', kicker: 'Intro', title: 'First class' },
      { tone: 'tone-linen', kicker: 'Breath', title: 'Slow morning' },
      { tone: 'tone-leaf', kicker: 'Reset', title: 'Long exhales' },
      { tone: 'tone-ink', kicker: 'Studio', title: 'Bring a friend' },
      { tone: 'tone-linen', kicker: 'Notes', title: 'This week' },
      { tone: 'tone-moss', kicker: 'Tip', title: 'Barefoot ease' },
      { tone: 'tone-linen', kicker: 'Welcome', title: 'New here?' },
    ],
  },
  loft: {
    handle: 'demo.studio',
    highlights: ['Start', 'Hours', 'Visit', 'Team'],
    posts: [
      { tone: 'tone-paper', kicker: 'Start', title: 'First visit' },
      { tone: 'tone-stone', kicker: 'Hours', title: 'Timetable' },
      { tone: 'tone-ink', kicker: 'Intro', title: 'Book a class' },
      { tone: 'tone-paper', kicker: 'Form', title: 'Quiet focus' },
      { tone: 'tone-stone', kicker: 'Reset', title: 'After class' },
      { tone: 'tone-ink', kicker: 'Studio', title: 'Open mats' },
      { tone: 'tone-paper', kicker: 'Notes', title: 'This week' },
      { tone: 'tone-stone', kicker: 'Tip', title: 'Arrive early' },
      { tone: 'tone-paper', kicker: 'Welcome', title: 'New here?' },
    ],
  },
}

type PhonePreviewProps = {
  theme: StudioTheme
}

export function PhonePreview({ theme }: PhonePreviewProps) {
  const current = THEMES[theme]

  return (
    <div className={`phone theme-${theme}`} aria-hidden="true">
      <div className="phone-screen">
        <div className="phone-status">
          <span>9:41</span>
          <span>demo</span>
        </div>
        <div className="ig-head">
          <div className="ig-avatar">D</div>
          <div>
            <div className="ig-name">{current.handle}</div>
            <div className="ig-sub">Illustrative demo profile</div>
          </div>
        </div>
        <div className="ig-highlights">
          {current.highlights.map((item) => (
            <div className="ig-highlight" key={item}>
              <div className="ig-ring" />
              <span>{item}</span>
            </div>
          ))}
        </div>
        <div className="ig-grid">
          {current.posts.map((post) => (
            <div className={`mini-post ${post.tone}`} key={`${theme}-${post.title}`}>
              <span>{post.kicker}</span>
              <strong>{post.title}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

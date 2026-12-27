import type { StudioPost } from '../../data/studioDemo'

export function PostArt({ post, compact = false }: { post: StudioPost; compact?: boolean }) {
  return (
    <div className={`post-art art-${post.art} ${compact ? 'is-compact' : ''} ${post.reel ? 'is-reel' : ''}`}>
      {post.pinned ? <span className="pin-mark">Pinned</span> : null}
      {post.reel ? <span className="reel-mark">Reel</span> : null}
      <span className="post-art-kicker">{post.kicker}</span>
      <strong>{post.title}</strong>
      {post.art === 'timetable' ? (
        <div className="art-days" aria-hidden="true">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
        </div>
      ) : null}
      {post.art === 'guide' ? (
        <ol className="art-steps">
          <li>Arrive</li>
          <li>Ask</li>
          <li>Slow</li>
        </ol>
      ) : null}
      {post.art === 'reel' ? <span className="reel-glow" aria-hidden="true" /> : null}
      {post.art === 'experience' ? <span className="art-note">Example layout · not a client review</span> : null}
    </div>
  )
}

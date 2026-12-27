import { useEffect, useState } from 'react'
import type { StudioPost } from '../../data/studioDemo'
import { PostArt } from './PostArt'

type PostInspectorProps = {
  post: StudioPost
  onClose: () => void
}

export function PostInspector({ post, onClose }: PostInspectorProps) {
  const [slide, setSlide] = useState(0)
  const [showNote, setShowNote] = useState(false)
  const current = post.slides[slide] ?? post.slides[0]

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') setSlide((value) => Math.min(post.slides.length - 1, value + 1))
      if (event.key === 'ArrowLeft') setSlide((value) => Math.max(0, value - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, post.slides.length])

  return (
    <div className="studio-overlay" role="dialog" aria-modal="true" aria-labelledby="post-inspector-title">
      <button className="overlay-backdrop" type="button" aria-label="Close post" onClick={onClose} />
      <div className="inspector-panel">
        <div className="inspector-visual">
          <PostArt
            post={{
              ...post,
              kicker: current.kicker,
              title: current.title,
            }}
          />
          <p className="inspector-slide-body">{current.body}</p>
          {post.slides.length > 1 ? (
            <div className="inspector-carousel">
              <button type="button" onClick={() => setSlide((value) => Math.max(0, value - 1))} disabled={slide === 0}>
                Previous slide
              </button>
              <span>
                {slide + 1} / {post.slides.length}
              </span>
              <button
                type="button"
                onClick={() => setSlide((value) => Math.min(post.slides.length - 1, value + 1))}
                disabled={slide === post.slides.length - 1}
              >
                Next slide
              </button>
            </div>
          ) : null}
        </div>
        <div className="inspector-copy">
          <p className="eyebrow">{post.kind}</p>
          <h3 id="post-inspector-title">{post.title}</h3>
          <p>{post.caption}</p>
          {post.hashtags.length ? <p className="inspector-tags">{post.hashtags.join(' ')}</p> : null}
          <button
            className={`annotate-toggle ${showNote ? 'is-open' : ''}`}
            type="button"
            aria-expanded={showNote}
            onClick={() => setShowNote((value) => !value)}
          >
            What Elvant includes here
          </button>
          {showNote ? <p className="annotate-note">{post.annotation}</p> : null}
          <p className="demo-label">Example studio demo · fictional layout, not a client.</p>
          <button className="btn btn-secondary" type="button" onClick={onClose}>
            Close post
          </button>
        </div>
      </div>
    </div>
  )
}

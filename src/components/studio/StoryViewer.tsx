import { useCallback, useEffect, useState } from 'react'
import type { StudioStory } from '../../data/studioDemo'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

type StoryViewerProps = {
  stories: StudioStory[]
  startIndex: number
  onClose: () => void
}

export function StoryViewer({ stories, startIndex, onClose }: StoryViewerProps) {
  const reduced = usePrefersReducedMotion()
  const [storyIndex, setStoryIndex] = useState(startIndex)
  const [slideIndex, setSlideIndex] = useState(0)
  const story = stories[storyIndex]
  const slide = story?.slides[slideIndex]

  const go = useCallback(
    (direction: number) => {
      if (!story) return
      const nextSlide = slideIndex + direction
      if (nextSlide >= 0 && nextSlide < story.slides.length) {
        setSlideIndex(nextSlide)
        return
      }
      const nextStory = storyIndex + direction
      if (nextStory >= 0 && nextStory < stories.length) {
        setStoryIndex(nextStory)
        setSlideIndex(direction > 0 ? 0 : stories[nextStory].slides.length - 1)
        return
      }
      if (direction > 0) onClose()
    },
    [onClose, slideIndex, stories, story, storyIndex],
  )

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') go(1)
      if (event.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, onClose])

  useEffect(() => {
    if (reduced || !story) return
    const timer = window.setTimeout(() => go(1), 4200)
    return () => window.clearTimeout(timer)
  }, [go, reduced, story])

  if (!story || !slide) return null

  return (
    <div className="studio-overlay" role="dialog" aria-modal="true" aria-label={`${story.label} story`}>
      <button className="overlay-backdrop" type="button" aria-label="Close story" onClick={onClose} />
      <div className="story-stage">
        <div className="story-progress">
          {story.slides.map((item, index) => (
            <span
              key={`${story.id}-${item.title}-${index === slideIndex ? slideIndex : 'idle'}`}
              className={index < slideIndex ? 'is-done' : index === slideIndex ? 'is-active' : ''}
            />
          ))}
        </div>
        <p className="story-label">{story.label}</p>
        <div className="story-card">
          <p className="post-art-kicker">{slide.kicker}</p>
          <h3>{slide.title}</h3>
          <p>{slide.body}</p>
        </div>
        <div className="story-nav">
          <button type="button" onClick={() => go(-1)}>
            Previous
          </button>
          <button type="button" onClick={onClose}>
            Close
          </button>
          <button type="button" onClick={() => go(1)}>
            Next
          </button>
        </div>
      </div>
    </div>
  )
}

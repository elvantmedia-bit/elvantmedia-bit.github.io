import { lazy, Suspense, useEffect, useMemo, useState, type PointerEvent } from 'react'
import { LINKS } from '../../content'
import {
  getStudioPosts,
  getStudioStories,
  STUDIO_THEME_PACKS,
  type FeedMode,
} from '../../data/studioDemo'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import type { StudioTheme } from '../PhonePreview'
import { PostArt } from './PostArt'
import { PostInspector } from './PostInspector'
import { StoryViewer } from './StoryViewer'
import '../../studio-demo.css'

const StudioScene = lazy(() =>
  import('./StudioScene').then((module) => ({ default: module.StudioScene })),
)

const THEMES = Object.values(STUDIO_THEME_PACKS)

export function StudioDemoPage() {
  const reduced = usePrefersReducedMotion()
  const [theme, setTheme] = useState<StudioTheme>('reformer')
  const [mode, setMode] = useState<FeedMode>('after')
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [storyIndex, setStoryIndex] = useState<number | null>(null)
  const [openPostId, setOpenPostId] = useState<string | null>(null)

  const pack = STUDIO_THEME_PACKS[theme]
  const posts = useMemo(() => getStudioPosts(theme, mode), [theme, mode])
  const stories = useMemo(() => getStudioStories(theme, mode), [theme, mode])
  const openPost = posts.find((post) => post.id === openPostId) ?? null

  useEffect(() => {
    document.title = 'Example studio demo · Elvant Media'
    window.scrollTo(0, 0)
    return () => {
      document.title = 'Elvant Media · Instagram & studio websites for Pilates & yoga studios'
    }
  }, [])

  useEffect(() => {
    const locked = storyIndex !== null || openPostId !== null
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [storyIndex, openPostId])

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    setTilt({
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    })
  }

  const stageTransform = reduced
    ? undefined
    : `rotateY(${tilt.x * 8}deg) rotateX(${-tilt.y * 6}deg)`

  return (
    <div className={`studio-demo theme-${theme} mode-${mode}`}>
      <header className="studio-top">
        <div className="wrap studio-top-inner">
          <a className="btn btn-secondary studio-back" href="#top">
            ← Back to Elvant Media
          </a>
          <span className="demo-pill">EXAMPLE STUDIO DEMO</span>
          <div className="theme-switcher studio-themes" role="group" aria-label="Studio aesthetic">
            {THEMES.map((item) => (
              <button
                key={item.id}
                className={`theme-pill ${theme === item.id ? 'is-active' : ''}`}
                type="button"
                aria-pressed={theme === item.id}
                onClick={() => setTheme(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="studio-main" id="main" tabIndex={-1}>
        <Suspense fallback={null}>
          <StudioScene theme={theme} mode={mode} />
        </Suspense>

        <div className="wrap studio-layout">
          <div className="studio-intro">
            <p className="eyebrow">Fictional London studio · not a client</p>
            <h1>
              A live example of the
              <span className="italic-accent"> studio page</span> Elvant builds.
            </h1>
            <p className="lede">
              Solis Reformer & Yoga is a fictional demo studio. Switch the aesthetic, compare a
              disjointed feed with a managed one, open Stories, and inspect each post.
            </p>
            <div className="mode-toggle" role="group" aria-label="Before or after Elvant">
              <button
                className={`tab-pill ${mode === 'before' ? 'is-active' : ''}`}
                type="button"
                aria-pressed={mode === 'before'}
                onClick={() => setMode('before')}
              >
                Before Elvant
              </button>
              <button
                className={`tab-pill ${mode === 'after' ? 'is-active' : ''}`}
                type="button"
                aria-pressed={mode === 'after'}
                onClick={() => setMode('after')}
              >
                After Elvant
              </button>
            </div>
          </div>

          <div
            className="studio-stage"
            onPointerMove={handleMove}
            onPointerLeave={() => setTilt({ x: 0, y: 0 })}
          >
            <div className="studio-glass" />
            <article
              className="ig-page"
              style={{ transform: stageTransform }}
              aria-label="Example Instagram studio page"
            >
              <div className="ig-page-head">
                <div className="ig-page-avatar">{pack.studioName.slice(0, 1)}</div>
                <div>
                  <p className="ig-page-handle">{pack.handle}</p>
                  <h2>{pack.studioName}</h2>
                  <p className="ig-page-loc">{pack.location} · Example studio demo</p>
                </div>
              </div>
              <p className="ig-page-bio">{mode === 'after' ? pack.bioAfter : pack.bioBefore}</p>
              {mode === 'after' ? (
                <span className="ig-page-link">{pack.linkLabel}</span>
              ) : (
                <span className="ig-page-link is-muted">link maybe in bio</span>
              )}

              <div className="ig-page-highlights">
                {stories.map((story, index) => (
                  <button
                    key={story.id}
                    className="ig-page-highlight"
                    type="button"
                    onClick={() => setStoryIndex(index)}
                  >
                    <span className="ig-page-ring" />
                    <span>{story.label}</span>
                  </button>
                ))}
              </div>

              <div className="ig-page-grid">
                {posts.map((post) => (
                  <button
                    key={post.id}
                    className="ig-page-post"
                    type="button"
                    onClick={() => setOpenPostId(post.id)}
                  >
                    <PostArt post={post} compact />
                  </button>
                ))}
              </div>
              <p className="ig-page-foot">
                Example layout · fictional demo studio, not a client. No real results or reviews.
              </p>
            </article>
          </div>
        </div>
      </main>

      <div className="studio-cta">
        <div className="wrap studio-cta-inner">
          <p>Want a feed like this for your studio?</p>
          <a className="btn btn-primary" href={LINKS.enquiry} target="_blank" rel="noreferrer">
            Start a conversation
          </a>
        </div>
      </div>

      {storyIndex !== null ? (
        <StoryViewer stories={stories} startIndex={storyIndex} onClose={() => setStoryIndex(null)} />
      ) : null}
      {openPost ? <PostInspector post={openPost} onClose={() => setOpenPostId(null)} /> : null}
    </div>
  )
}

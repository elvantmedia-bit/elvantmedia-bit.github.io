import { useEffect, useState } from 'react'
import { LINKS } from '../content'
import { INSTAGRAM_FALLBACK, type InstagramFeed as Feed } from '../data/instagram'
import { loadJson } from '../lib/loadJson'
import { Reveal } from './Reveal'

function isFeed(value: unknown): value is Feed {
  return Boolean(value && typeof value === 'object' && Array.isArray((value as Feed).posts))
}

function formatPostDate(date: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${date}T00:00:00Z`))
}

export function InstagramFeed() {
  const [feed, setFeed] = useState<Feed>(INSTAGRAM_FALLBACK)

  useEffect(() => {
    let active = true
    loadJson<unknown>('data/instagram-feed.json', INSTAGRAM_FALLBACK).then((data) => {
      if (active && isFeed(data)) setFeed(data)
    })
    return () => {
      active = false
    }
  }, [])

  return (
    <section className="section" id="latest">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">From the studio desk</p>
          <div className="feed-head">
            <div>
              <h2>
                Latest from <span className="italic-accent">{LINKS.instagramLabel}</span>
              </h2>
              <p className="lede">
                Recent posts from the Elvant Media Instagram. Open any card to read it on Instagram.
              </p>
            </div>
            <div className="feed-actions">
              <a className="btn btn-primary" href="#studio-demo">
                See a 3D Studio Page
              </a>
              <a className="btn btn-secondary" href={LINKS.instagram} target="_blank" rel="noreferrer">
                Follow {LINKS.instagramLabel}
              </a>
            </div>
          </div>
        </Reveal>
        <div className="feed-grid">
          {feed.posts.map((post) => (
            <Reveal key={post.url}>
              <a className="feed-card" href={post.url} target="_blank" rel="noreferrer">
                <span className="feed-date">{formatPostDate(post.date)}</span>
                <strong>{post.headline}</strong>
                <p>{post.caption}</p>
                <span className="feed-link">View on Instagram</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

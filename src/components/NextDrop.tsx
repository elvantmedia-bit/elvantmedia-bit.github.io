import { useEffect, useMemo, useState } from 'react'
import { RELEASES_FALLBACK, type ReleaseItem } from '../data/releases'
import { formatReleaseDate, getCountdown } from '../lib/countdown'
import { loadJson } from '../lib/loadJson'

function isReleaseList(value: unknown): value is ReleaseItem[] {
  return Array.isArray(value) && value.every((item) => item && typeof item.releaseAt === 'string')
}

export function NextDrop() {
  const [releases, setReleases] = useState<ReleaseItem[]>(RELEASES_FALLBACK)
  const [now, setNow] = useState(() => Date.now())
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let active = true
    loadJson<unknown>('data/releases.json', RELEASES_FALLBACK).then((data) => {
      if (active && isReleaseList(data)) setReleases(data)
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const sorted = useMemo(
    () => [...releases].sort((a, b) => new Date(a.releaseAt).getTime() - new Date(b.releaseAt).getTime()),
    [releases],
  )
  const next = sorted.find((item) => new Date(item.releaseAt).getTime() > now)
  const countdown = next ? getCountdown(next.releaseAt, now) : null

  if (!next || !countdown) return null

  const badge = next.type === 'offer' ? 'Upcoming Offer' : 'Next Feature Dropping'

  return (
    <section className="drop-shell" id="updates" aria-live="polite">
      <div className="wrap drop-bar">
        <div className="drop-copy">
          <span className="drop-badge">{badge}</span>
          <strong>{next.title}</strong>
          <p>{next.tagline}</p>
        </div>
        <div className="drop-timer" aria-label={`Countdown to ${next.title}`}>
          {[
            ['DD', countdown.days],
            ['HH', countdown.hours],
            ['MM', countdown.minutes],
            ['SS', countdown.seconds],
          ].map(([label, value], index) => (
            <div className="drop-unit-wrap" key={label}>
              {index > 0 ? <span className="drop-colon" aria-hidden="true">:</span> : null}
              <div className="drop-unit">
                <span>{value}</span>
                <small>{label}</small>
              </div>
            </div>
          ))}
        </div>
        <button
          className="drop-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="release-timeline"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Hide timeline' : 'Upcoming & new features'}
        </button>
      </div>
      {open ? (
        <div className="wrap drop-drawer" id="release-timeline">
          <ol className="drop-timeline">
            {sorted.map((item) => {
              const released = new Date(item.releaseAt).getTime() <= now
              return (
                <li key={item.releaseAt} className={released ? 'is-live' : ''}>
                  <span className="drop-status">{released ? 'Now included' : 'Upcoming'}</span>
                  <strong>{item.title}</strong>
                  <p>{item.tagline}</p>
                  <time dateTime={item.releaseAt}>{formatReleaseDate(item.releaseAt)}</time>
                </li>
              )
            })}
          </ol>
        </div>
      ) : null}
    </section>
  )
}

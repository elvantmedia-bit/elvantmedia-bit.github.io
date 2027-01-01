import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { CONCEPTS } from '../data/concepts'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { StudioPhoto } from './StudioPhoto'

const MIRA = CONCEPTS.reformer

const MIN = 0
const MAX = 100
const MID = 50

function clamp(value: number) {
  return Math.min(MAX, Math.max(MIN, value))
}

export function BeforeAfterSlider() {
  const reduced = usePrefersReducedMotion()
  const frameRef = useRef<HTMLDivElement>(null)
  const target = useRef(MID)
  const current = useRef(MID)
  const dragging = useRef(false)
  const hovering = useRef(false)
  const keyboardHold = useRef(false)
  const frame = useRef(0)
  const [value, setValue] = useState(MID)
  const [follow, setFollow] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setFollow(fine.matches && !reduced)
    update()
    fine.addEventListener('change', update)
    return () => fine.removeEventListener('change', update)
  }, [reduced])

  useEffect(() => {
    const tick = () => {
      const ease = reduced || dragging.current ? 1 : 0.16
      current.current += (target.current - current.current) * ease
      if (Math.abs(target.current - current.current) < 0.05) current.current = target.current
      const next = Math.round(current.current)
      setValue((prev) => (prev === next ? prev : next))
      frame.current = window.requestAnimationFrame(tick)
    }
    frame.current = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame.current)
  }, [reduced])

  function positionFromEvent(clientX: number) {
    const rect = frameRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0) return MID
    return clamp(((clientX - rect.left) / rect.width) * 100)
  }

  function setTarget(next: number) {
    target.current = clamp(next)
    if (reduced || dragging.current) {
      current.current = target.current
      setValue(Math.round(target.current))
    }
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (dragging.current) {
      setTarget(positionFromEvent(event.clientX))
      return
    }
    if (!follow || event.pointerType === 'touch') return
    if (!hovering.current) return
    keyboardHold.current = false
    setTarget(positionFromEvent(event.clientX))
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    dragging.current = true
    hovering.current = true
    keyboardHold.current = false
    event.currentTarget.setPointerCapture(event.pointerId)
    setTarget(positionFromEvent(event.clientX))
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    dragging.current = false
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.shiftKey ? 10 : 2
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault()
      keyboardHold.current = true
      setTarget(target.current - step)
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault()
      keyboardHold.current = true
      setTarget(target.current + step)
    } else if (event.key === 'Home') {
      event.preventDefault()
      keyboardHold.current = true
      setTarget(MIN)
    } else if (event.key === 'End') {
      event.preventDefault()
      keyboardHold.current = true
      setTarget(MAX)
    }
  }

  return (
    <div className="ba-slider">
      <div className="ba-labels" aria-hidden="true">
        <span>Before</span>
        <span>After</span>
      </div>
      <div
        ref={frameRef}
        className="ba-frame"
        role="slider"
        tabIndex={0}
        aria-label="Compare a cluttered studio homepage with a clearer Elvant concept homepage"
        aria-orientation="horizontal"
        aria-valuemin={MIN}
        aria-valuemax={MAX}
        aria-valuenow={value}
        aria-valuetext={`${value} percent before`}
        onPointerEnter={() => {
          hovering.current = true
        }}
        onPointerLeave={() => {
          hovering.current = false
        }}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
      >
        <div className="ba-layer ba-after" aria-hidden="true">
          <AfterHome />
        </div>
        <div className="ba-layer ba-before" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }} aria-hidden="true">
          <BeforeHome />
        </div>
        <div className="ba-divider" style={{ left: `${value}%` }} aria-hidden="true">
          <span className="ba-handle" />
        </div>
      </div>
      <p className="ba-note">Fictional concept studio</p>
    </div>
  )
}

function BeforeHome() {
  return (
    <div className="compare-site is-before">
      <div className="compare-nav">
        <strong>Mira Reformer</strong>
        <span>Home · About · Classes · Prices · Gallery · Blog · Contact</span>
      </div>
      <div className="compare-body">
        <p className="compare-kicker">Welcome to Mira Reformer Studio, Bristol</p>
        <p>
          We are a friendly reformer studio and we have been teaching for several years. Please read
          this page carefully because class times, prices, parking, and first-visit notes are written
          out in full below. The latest times are kept in a file rather than on this homepage.
        </p>
        <p>
          New students sometimes ask about a first class. Details are not listed here. Ask at
          reception or check a recent Instagram post.
        </p>
        <p className="compare-file">Timetable_this_week.pdf · opens in a new tab</p>
        <p className="compare-file">Intro offer: see Instagram highlights, if still current.</p>
      </div>
    </div>
  )
}

function AfterHome() {
  return (
    <div className="compare-site is-after">
      <div className="compare-nav">
        <strong>Mira Reformer</strong>
        <span>Classes · Timetable · Visit</span>
      </div>
      <div className="compare-after">
        <div className="compare-media">
          <StudioPhoto
            name="reformers-warm"
            alt="Warm reformer studio with a row of reformers in soft daylight"
            sizes="(max-width: 900px) 100vw, 28vw"
          />
        </div>
        <div>
          <p className="compare-place">Fictional studio · Bristol</p>
          <h3>A quieter kind of strength.</h3>
          <p>Reformer classes in a warm, considered room, with the week’s timetable and a clear way into booking.</p>
          <span className="compare-cta">Book a class</span>
        </div>
        <div className="compare-offer">
          <strong>New here?</strong>
          <p>
            {MIRA.offerTitle} for {MIRA.offerPrice}. Concept offer only.
          </p>
        </div>
        <ul className="compare-classes">
          {MIRA.classes.slice(0, 3).map((item) => (
            <li key={`${item.day}-${item.time}`}>
              <span>{item.time}</span>
              <span>{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

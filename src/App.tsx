import { lazy, Suspense, useEffect } from 'react'
import { Closing } from './components/Closing'
import { Experience } from './components/Experience'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { MobileCta } from './components/MobileCta'
import { Nav } from './components/Nav'
import { Pricing } from './components/Pricing'
import { Problem } from './components/Problem'
import { Services } from './components/Services'
import { WhyElvant } from './components/WhyElvant'
import { isStudioDemoHash, isTermsHash, useHashRoute } from './hooks/useHashRoute'

const StudioDemoPage = lazy(() =>
  import('./components/studio/StudioDemoPage').then((module) => ({ default: module.StudioDemoPage })),
)

const TermsPage = lazy(() =>
  import('./components/TermsPage').then((module) => ({ default: module.TermsPage })),
)

export default function App() {
  const hash = useHashRoute()
  const demo = isStudioDemoHash(hash)
  const terms = isTermsHash(hash)

  useEffect(() => {
    if (demo || terms) return
    const id = hash.replace('#', '')
    if (!id) {
      window.scrollTo(0, 0)
      return
    }
    const frame = window.requestAnimationFrame(() => {
      document.body.style.overflow = ''
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' })
      window.dispatchEvent(new Event('scroll'))
    })
    return () => window.cancelAnimationFrame(frame)
  }, [demo, hash, terms])

  if (demo) {
    return (
      <>
        <a
          className="skip-link"
          href="#studio-demo"
          onClick={(event) => {
            event.preventDefault()
            document.getElementById('main')?.focus()
          }}
        >
          Skip to content
        </a>
        <div className="grain" aria-hidden="true" />
        <Suspense
          fallback={
            <div className="studio-demo">
              <p className="wrap" style={{ padding: '4rem 0' }}>
                Opening the example studio…
              </p>
            </div>
          }
        >
          <StudioDemoPage />
        </Suspense>
      </>
    )
  }

  if (terms) {
    return (
      <>
        <a
          className="skip-link"
          href="#terms"
          onClick={(event) => {
            event.preventDefault()
            document.getElementById('main')?.focus()
          }}
        >
          Skip to content
        </a>
        <div className="grain" aria-hidden="true" />
        <Suspense fallback={<p className="wrap" style={{ padding: '4rem 0' }}>Opening draft terms…</p>}>
          <TermsPage />
        </Suspense>
      </>
    )
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main id="main">
        <Hero />
        <Problem />
        <Services />
        <Experience />
        <HowItWorks />
        <Pricing />
        <WhyElvant />
        <FAQ />
        <Closing />
      </main>
      <Footer />
      <MobileCta />
    </>
  )
}

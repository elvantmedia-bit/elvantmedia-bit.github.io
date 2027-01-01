import { lazy, Suspense, useEffect } from 'react'
import { Closing } from './components/Closing'
import { ConceptWork } from './components/ConceptWork'
import { CustomCursor } from './components/CustomCursor'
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
import { StudioDetails } from './components/StudioDetails'
import { WhyElvant } from './components/WhyElvant'
import { isStudioDemoHash, parseConceptHash, useHashRoute } from './hooks/useHashRoute'

const ConceptSitePage = lazy(() =>
  import('./components/concept/ConceptSitePage').then((module) => ({ default: module.ConceptSitePage })),
)

export default function App() {
  const hash = useHashRoute()
  const concept = parseConceptHash(hash)
  const legacyDemo = isStudioDemoHash(hash)

  useEffect(() => {
    if (!legacyDemo) return
    window.location.replace('#concept-reformer')
  }, [legacyDemo])

  useEffect(() => {
    if (concept || legacyDemo) return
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
  }, [concept, hash, legacyDemo])

  if (concept || legacyDemo) {
    return (
      <>
        <a
          className="skip-link"
          href="#main"
          onClick={(event) => {
            event.preventDefault()
            document.getElementById('main')?.focus()
          }}
        >
          Skip to content
        </a>
        <div className="grain" aria-hidden="true" />
        <CustomCursor />
        <Suspense
          fallback={
            <div className="concept-site theme-reformer">
              <p className="concept-wrap" style={{ padding: '4rem 0' }}>
                Opening the concept studio…
              </p>
            </div>
          }
        >
          {concept ? <ConceptSitePage id={concept.id} page={concept.page} /> : null}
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
      <CustomCursor />
      <Nav />
      <main id="main">
        <Hero />
        <Problem />
        <StudioDetails />
        <Services />
        <ConceptWork />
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

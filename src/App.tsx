import { lazy, Suspense, useEffect } from 'react'
import { Closing } from './components/Closing'
import { ConceptWork } from './components/ConceptWork'
import { Experience } from './components/Experience'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Nav } from './components/Nav'
import { Pricing } from './components/Pricing'
import { PrivacyPage } from './components/PrivacyPage'
import { Services } from './components/Services'
import { WhyElvant } from './components/WhyElvant'
import { isStudioDemoHash, parseConceptHash, useHashRoute } from './hooks/useHashRoute'

const ConceptSitePage = lazy(() =>
  import('./components/concept/ConceptSitePage').then((module) => ({ default: module.ConceptSitePage })),
)

export default function App() {
  const hash = useHashRoute()
  const concept = parseConceptHash(hash)
  const legacyDemo = isStudioDemoHash(hash)
  const privacy = hash === '#privacy'

  useEffect(() => {
    if (!legacyDemo) return
    window.location.replace('#concept-reformer')
  }, [legacyDemo])

  useEffect(() => {
    if (concept || legacyDemo || privacy) return
    const id = hash.replace('#', '')
    if (!id) {
      window.scrollTo(0, 0)
      return
    }
    const apply = () => {
      document.body.style.overflow = ''
      const node = document.getElementById(id)
      if (node) {
        const navHeight = document.querySelector('.site-nav')?.getBoundingClientRect().height ?? 0
        const top = node.getBoundingClientRect().top + window.scrollY - navHeight
        window.scrollTo({ top: Math.max(top, 0), behavior: 'instant' })
      }
      window.dispatchEvent(new Event('scroll'))
    }
    const frame = window.requestAnimationFrame(apply)
    const retry = window.setTimeout(apply, 480)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(retry)
    }
  }, [concept, hash, legacyDemo, privacy])

  if (privacy) {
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
        <PrivacyPage />
      </>
    )
  }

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
        <Suspense
          fallback={
            <div className="concept-site theme-reformer">
              <p className="concept-wrap" style={{ padding: '4rem 0' }}>
                Opening the concept studio…
              </p>
            </div>
          }
        >
          {concept ? <ConceptSitePage key={concept.id} id={concept.id} page={concept.page} /> : null}
        </Suspense>
      </>
    )
  }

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
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <ConceptWork />
        <Experience />
        <Services />
        <Pricing />
        <HowItWorks />
        <WhyElvant />
        <FAQ />
        <Closing />
      </main>
      <Footer />
    </>
  )
}

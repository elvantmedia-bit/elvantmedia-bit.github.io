import { lazy, Suspense, useEffect } from 'react'
import { Closing } from './components/Closing'
import { Different } from './components/Different'
import { ExampleWork } from './components/ExampleWork'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { InstagramFeed } from './components/InstagramFeed'
import { MonthRhythm } from './components/MonthRhythm'
import { Nav } from './components/Nav'
import { NextDrop } from './components/NextDrop'
import { Pricing } from './components/Pricing'
import { ProblemSolution } from './components/ProblemSolution'
import { StudioWebsites } from './components/StudioWebsites'
import { isStudioDemoHash, useHashRoute } from './hooks/useHashRoute'

const StudioDemoPage = lazy(() =>
  import('./components/studio/StudioDemoPage').then((module) => ({ default: module.StudioDemoPage })),
)

export default function App() {
  const hash = useHashRoute()
  const demo = isStudioDemoHash(hash)

  useEffect(() => {
    if (demo) return
    const id = hash.replace('#', '')
    if (!id) {
      window.scrollTo(0, 0)
      return
    }
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView()
    })
    return () => window.cancelAnimationFrame(frame)
  }, [demo, hash])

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

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="grain" aria-hidden="true" />
      <Nav />
      <NextDrop />
      <main id="main">
        <Hero />
        <ProblemSolution />
        <StudioWebsites />
        <HowItWorks />
        <MonthRhythm />
        <ExampleWork />
        <InstagramFeed />
        <Different />
        <Pricing />
        <FAQ />
        <Closing />
      </main>
      <Footer />
    </>
  )
}

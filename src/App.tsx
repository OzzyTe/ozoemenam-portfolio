import { useEffect, useState } from 'react'
import { Contact } from './components/Contact'
import { CookieBanner } from './components/CookieBanner'
import { EvmCalculator } from './components/EvmCalculator'
import { GanttSimulator } from './components/GanttSimulator'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { NotFound } from './components/NotFound'
import { Privacy } from './components/Privacy'
import { Profile } from './components/Profile'
import { Proof } from './components/Proof'
import { Reveal } from './components/Reveal'
import { RiskCurveTracker } from './components/RiskCurveTracker'
import { SiteFooter } from './components/SiteFooter'
import { Terms } from './components/Terms'
import { applyStoredConsent, readConsent, trackPageClick } from './lib/consent'
import { applyPageMeta, resolvePage, type PageId } from './lib/seo'

function skipTarget(page: PageId) {
  if (page === 'privacy') return '#privacy-main'
  if (page === 'terms') return '#terms-main'
  if (page === 'notfound') return '#notfound-main'
  return '#profile'
}

export default function App() {
  const [page, setPage] = useState<PageId>(() => resolvePage(window.location.pathname))
  const [bannerOpen, setBannerOpen] = useState(() => readConsent() === null)

  useEffect(() => {
    applyStoredConsent()
    applyPageMeta(resolvePage(window.location.pathname))
    const onPop = () => {
      const next = resolvePage(window.location.pathname)
      setPage(next)
      applyPageMeta(next)
    }
    const onClick = (event: MouseEvent) => trackPageClick(event.target)
    window.addEventListener('popstate', onPop)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('popstate', onPop)
      document.removeEventListener('click', onClick)
    }
  }, [])

  function openCookieSettings() {
    setBannerOpen(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-svh bg-canvas">
      <a
        href={skipTarget(page)}
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-fill focus:px-4 focus:py-2 focus:text-on-fill"
      >
        Skip to content
      </a>
      <Nav />
      <CookieBanner open={bannerOpen} onClose={() => setBannerOpen(false)} />
      {page === 'privacy' ? (
        <main id="privacy-main">
          <Privacy onOpenCookieSettings={openCookieSettings} />
          <SiteFooter onOpenCookieSettings={openCookieSettings} />
        </main>
      ) : page === 'terms' ? (
        <main id="terms-main">
          <Terms />
          <SiteFooter onOpenCookieSettings={openCookieSettings} />
        </main>
      ) : page === 'notfound' ? (
        <main id="notfound-main">
          <NotFound />
          <SiteFooter onOpenCookieSettings={openCookieSettings} />
        </main>
      ) : (
        <main>
          <Hero />
          <Profile />
          <section id="controls" className="bg-wash">
            <div className="mx-auto max-w-6xl space-y-8 px-5 py-20 sm:py-28">
              <Reveal>
                <p className="text-sm font-semibold tracking-wide text-navy">Controls lab</p>
                <h2 className="display mt-4 max-w-3xl text-4xl text-charcoal sm:text-5xl lg:text-6xl">
                  Working project controls tools
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate">
                  Three live models: a critical-path schedule, an earned value cost-control
                  calculator, and a risk register with contingency and an S-curve. Change the
                  inputs and the results update in place.
                </p>
              </Reveal>
              <Reveal>
                <GanttSimulator />
              </Reveal>
              <Reveal>
                <EvmCalculator />
              </Reveal>
              <Reveal>
                <RiskCurveTracker />
              </Reveal>
            </div>
          </section>
          <Proof />
          <Contact onOpenCookieSettings={openCookieSettings} />
        </main>
      )}
    </div>
  )
}

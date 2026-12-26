import { useEffect, useState } from 'react'
import { Contact } from './components/Contact'
import { CookieBanner } from './components/CookieBanner'
import { EvmCalculator } from './components/EvmCalculator'
import { GanttSimulator } from './components/GanttSimulator'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Privacy } from './components/Privacy'
import { Profile } from './components/Profile'
import { Proof } from './components/Proof'
import { Reveal } from './components/Reveal'
import { RiskCurveTracker } from './components/RiskCurveTracker'
import { applyStoredConsent, readConsent, trackPageClick } from './lib/consent'

function isPrivacyPath(pathname: string) {
  return pathname === '/privacy' || pathname === '/privacy/'
}

export default function App() {
  const [privacy, setPrivacy] = useState(() => isPrivacyPath(window.location.pathname))
  const [bannerOpen, setBannerOpen] = useState(() => readConsent() === null)

  useEffect(() => {
    applyStoredConsent()
    const onPop = () => setPrivacy(isPrivacyPath(window.location.pathname))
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
        href={privacy ? '#privacy-main' : '#profile'}
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-fill focus:px-4 focus:py-2 focus:text-on-fill"
      >
        Skip to content
      </a>
      <Nav />
      <CookieBanner open={bannerOpen} onClose={() => setBannerOpen(false)} />
      {privacy ? (
        <main id="privacy-main">
          <Privacy onOpenCookieSettings={openCookieSettings} />
          <footer className="border-t border-line px-5 py-8 text-center text-sm text-slate">
            <p>
              {profileFooter()}
            </p>
            <p className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <a href="/privacy" className="font-semibold text-navy underline underline-offset-2">
                Cookie & Privacy
              </a>
              <button
                type="button"
                className="font-semibold text-navy underline underline-offset-2"
                onClick={openCookieSettings}
              >
                Cookie settings
              </button>
            </p>
          </footer>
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

function profileFooter() {
  return 'Ozoemenam Endurance Nwaduhu, PMP® · nwaduhuozoemenam.com'
}

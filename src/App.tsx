import { Contact } from './components/Contact'
import { EvmCalculator } from './components/EvmCalculator'
import { GanttSimulator } from './components/GanttSimulator'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Profile } from './components/Profile'
import { Proof } from './components/Proof'
import { Reveal } from './components/Reveal'
import { RiskCurveTracker } from './components/RiskCurveTracker'

export default function App() {
  return (
    <div className="min-h-svh bg-canvas">
      <a
        href="#profile"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-fill focus:px-4 focus:py-2 focus:text-on-fill"
      >
        Skip to content
      </a>
      <Nav />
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
        <Contact />
      </main>
    </div>
  )
}

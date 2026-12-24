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
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-fill focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Profile />
        <section id="controls" className="border-t border-stone bg-canvas">
          <div className="mx-auto max-w-6xl space-y-8 px-5 py-16">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.2em] text-navy uppercase">
                Controls lab
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal">
                Working project controls tools
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate">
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

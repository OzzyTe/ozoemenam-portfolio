import { metrics, profile, testimonials } from '../data/profile'

const cvHref = '/Ozoemenam-Nwaduhu-PMP-CV.pdf'
const cvName = 'Ozoemenam-Nwaduhu-PMP-CV.pdf'

const lucas = testimonials[0]
const lucasExcerpt =
  'The frameworks he built, the discipline he instilled, and the quality of output he demanded are things we still reference today. He understood product, he understood people, and he understood how to move things forward when the pressure was on.'

const highlightMetrics = [
  { value: '5+ Years', label: 'Leadership' },
  { value: '$50M+', label: 'Portfolio' },
  { value: '$10M+', label: 'Revenue Unlocked' },
  { value: '45%', label: 'Uplift' },
] as const

export function Hero() {
  return (
    <section id="top">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-12 sm:pt-12 sm:pb-16 lg:grid-cols-[minmax(0,1.12fr)_minmax(20rem,0.88fr)] lg:gap-12 lg:pt-14 lg:pb-16">
        <div>
          <p className="hero-enter text-sm font-semibold text-navy">
            PMP® Certified · First attempt · Above Target
          </p>
          <h1 className="hero-enter hero-enter-2 display mt-4 max-w-xl text-[2.35rem] text-charcoal sm:text-5xl lg:text-[3.35rem]">
            {profile.name}
          </h1>
          <p className="hero-enter hero-enter-3 mt-4 text-base font-semibold text-charcoal sm:text-lg">
            Project Planner & Project Controls · {profile.status}
          </p>
          <p className="hero-enter hero-enter-3 mt-5 max-w-xl text-base leading-7 text-slate sm:text-lg sm:leading-8">
            I build and maintain Primavera P6 schedules and use Earned Value so schedule, cost, and
            risk stay visible on construction, engineering, pharma, and data centre projects. I flag
            variances early and put a practical recovery plan in front of the team before a slip
            becomes a surprise.
          </p>
          <div className="hero-enter hero-enter-4 mt-7 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              Start a conversation
            </a>
            <a href={cvHref} download={cvName} className="btn btn-secondary">
              View CV
            </a>
          </div>
          <p className="hero-enter hero-enter-5 mt-6 text-sm leading-6 text-slate">
            {metrics[0].value} on the PMP® exam · {metrics[1].value} leadership · {metrics[3].value}{' '}
            portfolio · {metrics[2].value} revenue unlocked · {metrics[4].value} uplift
          </p>
        </div>

        <aside className="hero-enter hero-enter-4">
          <article className="card-raised p-6 sm:p-7">
            <p className="inline-flex rounded-full bg-wash px-3 py-1 text-xs font-semibold tracking-wide text-navy">
              PMP® Above Target · All 3 Domains
            </p>
            <blockquote className="mt-5">
              <p className="text-lg leading-8 text-charcoal sm:text-[1.2rem] sm:leading-8">
                “{lucasExcerpt}”
              </p>
              <footer className="mt-5">
                <p className="font-semibold text-charcoal">{lucas.name}</p>
                <p className="mt-1 text-sm text-navy">{lucas.role}</p>
              </footer>
            </blockquote>
            <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {highlightMetrics.map((metric) => (
                <div key={metric.label} className="rounded-2xl bg-wash px-3 py-3">
                  <dt className="sr-only">{metric.label}</dt>
                  <dd>
                    <p className="display text-xl text-navy sm:text-2xl">{metric.value}</p>
                    <p className="mt-1 text-xs leading-5 text-slate">{metric.label}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </aside>
      </div>
    </section>
  )
}

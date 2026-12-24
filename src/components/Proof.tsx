import { caseStudies, programmeCaseStudy, testimonials } from '../data/profile'
import { Reveal } from './Reveal'

export function Proof() {
  return (
    <>
      <section id="cases" className="border-t border-stone">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.2em] text-navy uppercase">
              Case studies
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal">
              Programme delivery and commercial outcomes
            </h2>
          </Reveal>

          <Reveal className="mt-8">
            <article className="rounded-3xl border border-stone bg-card p-6 sm:p-8">
              <p className="font-mono text-xs text-navy">{programmeCaseStudy.org}</p>
              <h3 className="mt-2 font-display text-2xl text-charcoal sm:text-3xl">
                {programmeCaseStudy.title}
              </h3>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {programmeCaseStudy.sections.map((section) => (
                  <section key={section.heading}>
                    <h4 className="font-display text-lg text-navy">{section.heading}</h4>
                    <p className="mt-2 text-sm leading-7 text-slate">{section.body}</p>
                  </section>
                ))}
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {programmeCaseStudy.outcomes.map((outcome) => (
                  <div key={outcome.label} className="rounded-xl bg-canvas p-3">
                    <p className="font-mono text-xl text-navy">{outcome.value}</p>
                    <p className="mt-1 text-xs leading-5 text-slate">{outcome.label}</p>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {caseStudies.map((study, index) => (
              <Reveal key={study.id} className="h-full" delay={index * 40}>
                <article className="h-full rounded-3xl border border-stone bg-card p-6">
                  <p className="font-mono text-xs text-navy">{study.org}</p>
                  <h3 className="mt-2 font-display text-2xl text-charcoal">{study.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate">{study.summary}</p>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {study.outcomes.map((outcome) => (
                      <div key={outcome.label} className="rounded-xl bg-canvas p-3">
                        <p className="font-mono text-xl text-navy">{outcome.value}</p>
                        <p className="mt-1 text-xs leading-5 text-slate">{outcome.label}</p>
                      </div>
                    ))}
                  </div>
                  <ul className="mt-5 space-y-2 text-sm leading-6 text-slate">
                    {study.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="border-t border-stone bg-card">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.2em] text-navy uppercase">
              Testimonials
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal">
              What colleagues and leaders said
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {testimonials.map((item, index) => (
              <Reveal key={item.name} className="h-full" delay={(index % 2) * 40}>
                <blockquote className="h-full rounded-3xl border border-stone bg-canvas p-6">
                  <p className="text-sm leading-7 text-charcoal">“{item.quote}”</p>
                  <footer className="mt-5">
                    <p className="font-medium text-charcoal">{item.name}</p>
                    <p className="text-sm text-navy">{item.role}</p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

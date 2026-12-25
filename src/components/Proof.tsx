import { caseStudies, programmeCaseStudy, testimonials } from '../data/profile'
import { BrandText } from './BrandText'
import { Reveal } from './Reveal'

export function Proof() {
  return (
    <>
      <section id="cases" className="bg-canvas">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-navy">Case studies</p>
            <h2 className="display mt-4 max-w-3xl text-4xl text-charcoal sm:text-5xl lg:text-6xl">
              Programme delivery and commercial outcomes
            </h2>
          </Reveal>

          <Reveal className="mt-12">
            <article className="card p-7 sm:p-10">
              <p className="text-sm font-semibold text-navy">
                <BrandText text={programmeCaseStudy.org} />
              </p>
              <h3 className="display mt-4 text-3xl text-charcoal sm:text-4xl">
                {programmeCaseStudy.title}
              </h3>
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                {programmeCaseStudy.sections.map((section) => (
                  <section key={section.heading}>
                    <h4 className="text-lg font-bold tracking-tight text-navy">{section.heading}</h4>
                    <p className="mt-3 text-base leading-7 text-slate">
                      <BrandText text={section.body} />
                    </p>
                  </section>
                ))}
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {programmeCaseStudy.outcomes.map((outcome) => (
                  <div key={outcome.label} className="rounded-2xl bg-wash p-4">
                    <p className="display text-3xl text-navy">{outcome.value}</p>
                    <p className="mt-2 text-sm leading-6 text-slate">{outcome.label}</p>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {caseStudies.map((study, index) => (
              <Reveal key={study.id} className="h-full" delay={index * 40}>
                <article className="card h-full p-7">
                  <p className="text-sm font-semibold text-navy">
                    <BrandText text={study.org} />
                  </p>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-charcoal">
                    {study.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-slate">
                    <BrandText text={study.summary} />
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {study.outcomes.map((outcome) => (
                      <div key={outcome.label} className="rounded-2xl bg-wash p-4">
                        <p className="display text-2xl text-navy">{outcome.value}</p>
                        <p className="mt-2 text-sm leading-6 text-slate">{outcome.label}</p>
                      </div>
                    ))}
                  </div>
                  <ul className="mt-6 space-y-3 text-base leading-7 text-slate">
                    {study.points.map((point) => (
                      <li key={point}>
                        <BrandText text={point} />
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="bg-wash">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-navy">Testimonials</p>
            <h2 className="display mt-4 max-w-3xl text-4xl text-charcoal sm:text-5xl lg:text-6xl">
              What colleagues and leaders said
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {testimonials.map((item, index) => (
              <Reveal key={item.name} className="h-full" delay={(index % 2) * 40}>
                <blockquote className="card h-full p-7">
                  <p className="text-base leading-8 text-charcoal">“{item.quote}”</p>
                  <footer className="mt-6">
                    <p className="font-semibold text-charcoal">{item.name}</p>
                    <p className="mt-1 text-sm text-navy">{item.role}</p>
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

import { certifications, education, experience, keyProjects } from '../data/profile'
import { Reveal } from './Reveal'

export function Profile() {
  return (
    <>
      <section id="profile" className="border-t border-stone">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.2em] text-navy uppercase">Positioning</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal">
              Delivery control with a commercial edge
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <Reveal className="h-full">
              <article className="h-full rounded-2xl border border-stone bg-card p-6">
                <h3 className="font-display text-lg text-charcoal">Plan and control</h3>
                <p className="mt-3 text-sm leading-7 text-slate">
                  I use Primavera P6 Professional for scheduling, baseline management, Critical
                  Path Method, resource loading, and progress tracking. I also apply earned
                  value and risk replan practice from Politecnico di Milano.
                </p>
              </article>
            </Reveal>
            <Reveal className="h-full" delay={40}>
              <article className="h-full rounded-2xl border border-stone bg-card p-6">
                <h3 className="font-display text-lg text-charcoal">Cost and value</h3>
                <p className="mt-3 text-sm leading-7 text-slate">
                  My portfolio work covers DCF/LBO valuation, risk-adjusted forecasting, and
                  management reporting.
                </p>
              </article>
            </Reveal>
            <Reveal className="h-full" delay={80}>
              <article className="h-full rounded-2xl border border-stone bg-card p-6">
                <h3 className="font-display text-lg text-charcoal">Commercial delivery</h3>
                <p className="mt-3 text-sm leading-7 text-slate">
                  I unlocked $10M+ in revenue, managed a $50M+ portfolio, and delivered a 45%
                  revenue uplift, using AI and data pipelines to support those results.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="credentials" className="border-t border-stone bg-card">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.2em] text-navy uppercase">
              Credentials
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal">
              Certifications and memberships
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {certifications.map((item, index) => (
              <Reveal key={item.title} className="h-full" delay={(index % 2) * 40}>
                <article className="h-full rounded-2xl border border-stone bg-canvas p-5">
                  <h3 className="font-display text-lg text-charcoal">{item.title}</h3>
                  <p className="mt-1 text-sm text-navy">{item.issuer}</p>
                  <p className="mt-2 font-mono text-xs leading-5 text-slate">{item.meta}</p>
                  <p className="mt-3 text-sm leading-6 text-slate">{item.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="border-t border-stone">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.2em] text-navy uppercase">
              Experience
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal">
              Roles, in reverse chronological order
            </h2>
          </Reveal>
          <div className="mt-10 space-y-6">
            {experience.map((job) => (
              <Reveal key={`${job.org}-${job.role}`}>
                <article className="grid gap-4 rounded-2xl border border-stone bg-card p-6 lg:grid-cols-[240px_1fr]">
                  <div>
                    <h3 className="font-display text-lg text-charcoal">{job.role}</h3>
                    <p className="mt-1 text-sm text-navy">{job.org}</p>
                    <p className="mt-2 font-mono text-xs leading-5 text-slate">{job.meta}</p>
                  </div>
                  <ul className="space-y-2 text-sm leading-7 text-slate">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-14">
            <Reveal>
              <h3 className="font-display text-2xl text-charcoal">Key Projects Delivered</h3>
            </Reveal>
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {keyProjects.map((project, index) => (
                <Reveal key={project.title} className="h-full" delay={(index % 2) * 40}>
                  <article className="h-full rounded-2xl border border-stone bg-card p-5">
                    <p className="font-mono text-xs text-navy">{project.org}</p>
                    <h4 className="mt-2 font-display text-lg text-charcoal">{project.title}</h4>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-slate">
                      {project.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <Reveal>
              <h3 className="font-display text-2xl text-charcoal">Education</h3>
            </Reveal>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {education.map((item, index) => (
                <Reveal key={item.school} className="h-full" delay={(index % 2) * 40}>
                  <article className="h-full rounded-2xl border border-stone bg-card p-5">
                    <h4 className="font-medium text-charcoal">{item.school}</h4>
                    <p className="mt-1 text-sm text-navy">{item.credential}</p>
                    <p className="mt-3 text-sm leading-6 text-slate">{item.detail}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

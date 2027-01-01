import { certifications, education, experience, keyProjects, pmpCredential } from '../data/profile'
import { BrandText } from './BrandText'
import { PmpBadgeImage, PmpVerifyLink } from './PmpCredential'
import { Reveal } from './Reveal'
import { Testimonials } from './Testimonials'

export function Profile() {
  return (
    <>
      <section id="profile" className="bg-canvas">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-navy">About</p>
            <h2 className="display mt-4 max-w-3xl text-4xl text-charcoal sm:text-5xl lg:text-6xl">
              Planning and controls from kickoff to handover
            </h2>
            <div className="mt-6 max-w-3xl space-y-4 text-lg leading-8 text-slate">
              <p>
                Before I moved into planning, I led cross-functional product and delivery teams,
                managed budgets and roadmaps, and built reporting that leadership used to make
                decisions. That background shapes how I plan today: I work closely with the people
                doing the work, keep stakeholders aligned, and make sure the numbers behind every
                update can be trusted.
              </p>
              <p>
                <BrandText text="I also founded GlobalMoveHub, an education and relocation platform, where I plan and track client application timelines, budgets and deadlines across multiple countries." />
              </p>
              <p>
                I focus on planning and project controls for construction, engineering, pharma and
                data centre projects.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            <Reveal className="h-full">
              <article className="card h-full p-7">
                <h3 className="text-xl font-bold tracking-tight text-charcoal">Plan and control</h3>
                <p className="mt-4 text-base leading-7 text-slate">
                  I use Primavera P6 Professional and Microsoft Project for scheduling, baseline
                  management, Critical Path Method, resource loading, and progress tracking. I
                  report progress in Power BI and Excel, including S-curves and Earned Value. I
                  also apply earned value and risk replan practice from Politecnico di Milano.
                </p>
              </article>
            </Reveal>
            <Reveal className="h-full" delay={40}>
              <article className="card h-full p-7">
                <h3 className="text-xl font-bold tracking-tight text-charcoal">Cost and risk</h3>
                <p className="mt-4 text-base leading-7 text-slate">
                  I track cost and risk across the portfolio. I use Power BI and Excel for
                  S-curve and Earned Value reporting so variances are visible early.
                </p>
              </article>
            </Reveal>
            <Reveal className="h-full" delay={80}>
              <article className="h-full rounded-3xl bg-forest p-7 text-on-forest">
                <h3 className="text-xl font-bold tracking-tight text-on-forest">
                  Commercial delivery
                </h3>
                <p className="mt-4 text-base leading-7 text-forest-muted">
                  I unlocked $10M+ in revenue, managed a $50M+ portfolio, and delivered a 45%
                  revenue uplift, using AI and data pipelines to support those results.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <Testimonials />

      <section id="credentials" className="bg-canvas">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <Reveal>
            <h2 className="display max-w-3xl text-4xl text-charcoal sm:text-5xl lg:text-6xl">
              Certifications and memberships
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {certifications.map((item, index) => {
              const isPmp = item.title === pmpCredential.title
              return (
                <Reveal key={item.title} className="h-full" delay={(index % 2) * 40}>
                  <article className="card h-full p-7">
                    {isPmp ? (
                      <div className="mb-5">
                        <PmpBadgeImage className="h-24 w-24" />
                      </div>
                    ) : null}
                    <h3 className="text-xl font-bold tracking-tight text-charcoal">{item.title}</h3>
                    <p className="mt-2 text-base font-medium text-navy">{item.issuer}</p>
                    <p className="mt-3 text-sm leading-6 text-slate">{item.meta}</p>
                    <p className="mt-4 text-base leading-7 text-slate">{item.detail}</p>
                    {isPmp ? <PmpVerifyLink className="mt-5" /> : null}
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section id="experience" className="bg-wash">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <Reveal>
            <h2 className="display max-w-3xl text-4xl text-charcoal sm:text-5xl lg:text-6xl">
              Work experience
            </h2>
          </Reveal>
          <div className="mt-12 space-y-5">
            {experience.map((job) => (
              <Reveal key={`${job.org}-${job.role}`}>
                <article className="card grid gap-6 p-7 lg:grid-cols-[260px_1fr]">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-charcoal">{job.role}</h3>
                    <p className="mt-2 text-base font-medium text-navy">
                      <BrandText text={job.org} />
                    </p>
                    <p className="mt-3 text-sm leading-6 text-slate">{job.meta}</p>
                  </div>
                  <ul className="space-y-3 text-base leading-7 text-slate">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>
                          <BrandText text={point} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-20">
            <Reveal>
              <h3 className="display text-3xl text-charcoal sm:text-4xl">Key projects</h3>
            </Reveal>
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              {keyProjects.map((project, index) => (
                <Reveal key={project.title} className="h-full" delay={(index % 2) * 40}>
                  <article className="card h-full p-7">
                    <p className="text-sm font-semibold text-navy">
                      <BrandText text={project.org} />
                    </p>
                    <h4 className="mt-3 text-xl font-bold tracking-tight text-charcoal">
                      {project.title}
                    </h4>
                    <ul className="mt-4 space-y-3 text-base leading-7 text-slate">
                      {project.points.map((point) => (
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

          <div className="mt-20">
            <Reveal>
              <h3 className="display text-3xl text-charcoal sm:text-4xl">Education</h3>
            </Reveal>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {education.map((item, index) => (
                <Reveal key={item.school} className="h-full" delay={(index % 2) * 40}>
                  <article className="card h-full p-7">
                    <h4 className="text-lg font-bold tracking-tight text-charcoal">{item.school}</h4>
                    <p className="mt-2 text-base font-medium text-navy">{item.credential}</p>
                    {'meta' in item ? (
                      <p className="mt-2 text-sm font-medium text-slate">{item.meta}</p>
                    ) : null}
                    <p className="mt-4 text-base leading-7 text-slate">{item.detail}</p>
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

import { metrics, profile } from '../data/profile'
import { BrandText } from './BrandText'

const cvHref = '/Ozoemenam-Nwaduhu-PMP-CV.pdf'
const cvName = 'Ozoemenam-Nwaduhu-PMP-CV.pdf'

export function Hero() {
  return (
    <section id="top">
      <div className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <p className="hero-enter text-sm font-semibold text-navy">
          PMP® Certified · First attempt · Above Target
        </p>
        <h1 className="hero-enter hero-enter-2 display mt-5 max-w-5xl text-[2.7rem] text-charcoal sm:text-6xl lg:text-[5.15rem]">
          Ozoemenam Endurance Nwaduhu, PMP®
        </h1>
        <p className="hero-enter hero-enter-3 mt-6 max-w-3xl text-xl font-semibold leading-8 text-charcoal sm:text-2xl sm:leading-9">
          {profile.headline}
        </p>
        <p className="hero-enter hero-enter-3 mt-4 text-base text-slate">{profile.status}</p>
        <div className="hero-enter hero-enter-4 mt-6 max-w-3xl space-y-4 text-lg leading-8 text-slate">
          <p>I plan and control projects so that the schedule, the cost and the risks stay visible from kickoff to handover.</p>
          <p>
            I am a PMP®-certified Project Planner with more than five years of project, product and
            delivery leadership. My core work is building and maintaining Primavera P6 schedules:
            logic-driven programmes, resource loading, baselines, weekly progress updates and
            critical path analysis. I use Earned Value to track cost and schedule performance, and I
            report variances early, with a recovery plan rather than a surprise.
          </p>
          <p>
            Before moving into planning, I led cross-functional product and delivery teams, managed
            budgets and roadmaps, and built reporting that leadership used to make decisions. That
            background shapes how I plan today: I work closely with the people doing the work, keep
            stakeholders aligned, and make sure the numbers behind every update can be trusted.
          </p>
          <p>
            <BrandText text="I also founded GlobalMoveHub, an education and relocation platform, where I plan and track client application timelines, budgets and deadlines across multiple countries." />
          </p>
          <p>
            I am interested in Project Planner, Project Controls and Project Manager roles in
            construction, engineering, pharma and data centre projects in Ireland and internationally.
          </p>
        </div>
        <div className="hero-enter hero-enter-5 mt-9 flex flex-wrap gap-3">
          <a href="#controls" className="btn btn-primary">
            Open the controls lab
          </a>
          <a href={cvHref} download={cvName} className="btn btn-secondary">
            Download CV (PDF)
          </a>
          <a href="#contact" className="btn btn-secondary">
            Contact
          </a>
        </div>
      </div>

      <div className="bg-forest text-on-forest">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 sm:py-14 lg:grid-cols-5 lg:gap-6">
          {metrics.map((metric, index) => (
            <article
              key={metric.label}
              className={`hero-enter ${index === 0 ? 'hero-enter-3' : index < 3 ? 'hero-enter-4' : 'hero-enter-5'}`}
            >
              <p
                className={`display leading-none text-accent ${
                  metric.value.length > 8
                    ? 'whitespace-nowrap text-[1.35rem] sm:text-[1.5rem] lg:text-[1.55rem]'
                    : 'text-3xl sm:text-4xl'
                }`}
              >
                {metric.value}
              </p>
              <p className="mt-3 text-base font-semibold text-on-forest">{metric.label}</p>
              <p className="mt-1 text-sm leading-6 text-forest-muted">{metric.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

import { ArrowDownRight, Download, MapPin } from 'lucide-react'
import { metrics, profile } from '../data/profile'

const cvHref = '/Ozoemenam-Nwaduhu-PMP-CV.pdf'
const cvName = 'Ozoemenam-Nwaduhu-PMP-CV.pdf'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div>
          <p className="hero-enter mb-5 inline-flex items-center gap-2 rounded-full border border-navy/20 bg-navy/6 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-navy uppercase">
            PMP® Certified · First attempt · Above Target
          </p>
          <h1 className="hero-enter hero-enter-2 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-charcoal sm:text-5xl lg:text-[3.35rem]">
            <span className="block">Ozoemenam Endurance</span>
            <span className="block">
              Nwaduhu, <span className="text-navy">PMP®</span>
            </span>
          </h1>
          <p className="hero-enter hero-enter-3 mt-5 max-w-2xl text-lg leading-8 text-navy">{profile.headline}</p>
          <p className="hero-enter hero-enter-3 mt-4 flex items-start gap-2 text-sm leading-6 text-slate">
            <MapPin size={16} className="mt-0.5 shrink-0 text-navy" />
            {profile.status}
          </p>
          <p className="hero-enter hero-enter-4 mt-6 max-w-2xl text-base leading-7 text-slate">
            I am a project manager, project planner, and project controls specialist. I work
            in Primavera P6 scheduling, earned value, and cost control, with more than five
            years of product leadership, AI and data pipelines, and financial modelling.
          </p>
          <div className="hero-enter hero-enter-5 mt-8 flex flex-wrap gap-3">
            <a
              href="#controls"
              className="inline-flex items-center gap-2 rounded-full bg-fill px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-fill/90"
            >
              Open the controls lab
              <ArrowDownRight size={16} />
            </a>
            <a
              href={cvHref}
              download={cvName}
              className="inline-flex items-center gap-2 rounded-full border border-navy/30 bg-navy/8 px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-navy/10"
            >
              <Download size={16} />
              Download CV (PDF)
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-stone px-5 py-2.5 text-sm font-medium text-charcoal transition hover:border-navy/30"
            >
              Contact
            </a>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {metrics.map((metric, index) => (
            <article
              key={metric.label}
              className={`hero-enter rounded-2xl border border-stone bg-card px-5 py-4 ${
                index === 0 ? 'hero-enter-3' : index < 3 ? 'hero-enter-4' : 'hero-enter-5'
              }`}
            >
              <p className="font-mono text-2xl font-semibold tracking-tight text-navy">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-medium text-charcoal">{metric.label}</p>
              <p className="text-sm text-slate">{metric.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

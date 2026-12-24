import { Download, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { Reveal } from './Reveal'

const cvHref = '/Ozoemenam-Nwaduhu-PMP-CV.pdf'
const cvName = 'Ozoemenam-Nwaduhu-PMP-CV.pdf'

export function Contact() {
  return (
    <section id="contact" className="border-t border-stone">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.2em] text-navy uppercase">Contact</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal">
            Based in Dublin, Ireland
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate">
            I am based in Dublin, Ireland. For project management, planning, project controls,
            or advisory conversations across Ireland, the EU, and global remote teams, reach
            out by email or LinkedIn.
          </p>
          <div className="mt-8">
            <a
              href={cvHref}
              download={cvName}
              className="inline-flex items-center gap-2 rounded-full bg-fill px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-fill/90"
            >
              <Download size={16} />
              Download CV (PDF)
            </a>
          </div>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Reveal className="h-full">
            <a
              href={`mailto:${profile.email}`}
              className="flex h-full items-center gap-3 rounded-2xl border border-stone bg-card p-5 transition hover:border-navy/30"
            >
              <Mail className="text-navy" size={18} />
              <span>
                <span className="block text-sm text-slate">Email</span>
                <span className="text-charcoal">{profile.email}</span>
              </span>
            </a>
          </Reveal>
          <Reveal className="h-full" delay={40}>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex h-full items-center gap-3 rounded-2xl border border-stone bg-card p-5 transition hover:border-navy/30"
            >
              <Linkedin className="text-navy" size={18} />
              <span>
                <span className="block text-sm text-slate">LinkedIn</span>
                <span className="text-charcoal">ozoemenam-nwaduhu</span>
              </span>
            </a>
          </Reveal>
          <Reveal className="h-full">
            <a
              href={profile.x}
              target="_blank"
              rel="noreferrer"
              className="flex h-full items-center gap-3 rounded-2xl border border-stone bg-card p-5 transition hover:border-navy/30"
            >
              <span className="font-mono text-navy">X</span>
              <span>
                <span className="block text-sm text-slate">Global Relocation Guide</span>
                <span className="text-charcoal">@GlobalMoveHub</span>
              </span>
            </a>
          </Reveal>
          <Reveal className="h-full" delay={40}>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex h-full items-center gap-3 rounded-2xl border border-stone bg-card p-5 transition hover:border-navy/30"
            >
              <Github className="text-navy" size={18} />
              <span>
                <span className="block text-sm text-slate">GitHub</span>
                <span className="text-charcoal">OzzyTe</span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
      <Reveal>
        <footer className="border-t border-stone px-5 py-8 text-center text-sm text-slate">
          <p>
            {profile.name} · {profile.domain}
          </p>
          <p className="mt-1">Dublin, Ireland</p>
        </footer>
      </Reveal>
    </section>
  )
}

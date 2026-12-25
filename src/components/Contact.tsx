import { profile } from '../data/profile'
import { Reveal } from './Reveal'

const cvHref = '/Ozoemenam-Nwaduhu-PMP-CV.pdf'
const cvName = 'Ozoemenam-Nwaduhu-PMP-CV.pdf'

export function Contact({ onOpenCookieSettings }: { onOpenCookieSettings: () => void }) {
  return (
    <section id="contact" className="bg-forest text-on-forest">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-accent">Contact</p>
          <h2 className="display mt-4 max-w-3xl text-4xl text-on-forest sm:text-5xl lg:text-6xl">
            Based in Dublin, Ireland
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-forest-muted">
            I am based in Dublin, Ireland. For project management, planning, project controls,
            or advisory conversations across Ireland, the EU, and global remote teams, reach
            out by email or LinkedIn.
          </p>
          <div className="mt-9">
            <a href={cvHref} download={cvName} className="btn btn-on-forest">
              Download CV (PDF)
            </a>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Reveal className="h-full">
            <a
              href={`mailto:${profile.email}`}
              className="flex h-full flex-col rounded-3xl border border-white/15 bg-white/5 p-6 transition hover:border-accent"
            >
              <span className="text-sm text-forest-muted">Email</span>
              <span className="mt-2 text-lg font-semibold text-on-forest">{profile.email}</span>
            </a>
          </Reveal>
          <Reveal className="h-full" delay={40}>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener"
              className="flex h-full flex-col rounded-3xl border border-white/15 bg-white/5 p-6 transition hover:border-accent"
            >
              <span className="text-sm text-forest-muted">LinkedIn</span>
              <span className="mt-2 text-lg font-semibold text-on-forest">ozoemenam-nwaduhu</span>
            </a>
          </Reveal>
          <Reveal className="h-full">
            <a
              href={profile.globalMoveHub}
              target="_blank"
              rel="noopener"
              className="flex h-full flex-col rounded-3xl border border-white/15 bg-white/5 p-6 transition hover:border-accent"
            >
              <span className="text-sm text-forest-muted">Global Relocation Guide</span>
              <span className="mt-2 text-lg font-semibold text-on-forest underline decoration-accent/70 underline-offset-4">
                globalmovehub.org
              </span>
            </a>
          </Reveal>
          <Reveal className="h-full" delay={40}>
            <a
              href={profile.x}
              target="_blank"
              rel="noopener"
              className="flex h-full flex-col rounded-3xl border border-white/15 bg-white/5 p-6 transition hover:border-accent"
            >
              <span className="text-sm text-forest-muted">X</span>
              <span className="mt-2 text-lg font-semibold text-on-forest">@GlobalMoveHub</span>
            </a>
          </Reveal>
          <Reveal className="h-full">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener"
              className="flex h-full flex-col rounded-3xl border border-white/15 bg-white/5 p-6 transition hover:border-accent"
            >
              <span className="text-sm text-forest-muted">GitHub</span>
              <span className="mt-2 text-lg font-semibold text-on-forest">OzzyTe</span>
            </a>
          </Reveal>
        </div>
      </div>
      <Reveal>
        <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-forest-muted">
          <p>
            {profile.name} · {profile.domain}
          </p>
          <p className="mt-1">Dublin, Ireland</p>
          <p className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <a href="/privacy" className="font-semibold text-on-forest underline underline-offset-2">
              Cookie & Privacy
            </a>
            <button
              type="button"
              className="font-semibold text-on-forest underline underline-offset-2"
              onClick={onOpenCookieSettings}
            >
              Cookie settings
            </button>
          </p>
        </footer>
      </Reveal>
    </section>
  )
}

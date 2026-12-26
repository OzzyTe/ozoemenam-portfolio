import { profile } from '../data/profile'

export function Privacy({ onOpenCookieSettings }: { onOpenCookieSettings: () => void }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
      <p className="text-sm font-semibold text-navy">Cookie & Privacy</p>
      <h1 className="display mt-4 text-4xl text-charcoal sm:text-5xl">How I use cookies and data</h1>
      <p className="mt-4 text-base text-slate">Last updated: 25 December 2026</p>

      <div className="mt-10 space-y-8 text-base leading-8 text-slate">
        <section>
          <h2 className="text-xl font-bold tracking-tight text-charcoal">What this site stores</h2>
          <p className="mt-3">
            I store your light or dark theme preference locally in your browser. That choice stays
            on your device so the site can remember how you like to read it. I also store your
            cookie choice locally, so I do not ask again on every visit.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-charcoal">Tracking and analytics</h2>
          <p className="mt-3">
            The optional analytics on this site is Google Analytics. It loads on every visit.
            Before you accept, Google Consent Mode keeps analytics cookies off and sends only
            cookieless measurement pings. If you choose Accept all, I allow analytics cookies
            and Google Analytics can then remember the visit. If you choose Reject non-essential,
            measurement stays cookieless. After measurement starts, I record page views plus CV
            download, contact, and GlobalMoveHub link clicks.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-charcoal">Your choice</h2>
          <p className="mt-3">
            You can change your mind at any time with Cookie settings in the footer. Accept all
            and Reject non-essential are offered with equal prominence.
          </p>
          <button type="button" className="btn btn-secondary mt-5" onClick={onOpenCookieSettings}>
            Cookie settings
          </button>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-charcoal">Contact</h2>
          <p className="mt-3">
            If you have a question about this notice, email me at{' '}
            <a href={`mailto:${profile.email}`} className="font-semibold text-navy underline underline-offset-2">
              {profile.email}
            </a>
            .
          </p>
        </section>
      </div>

      <p className="mt-12">
        <a href="/" className="font-semibold text-navy underline underline-offset-2">
          Back to the portfolio
        </a>
      </p>
    </article>
  )
}

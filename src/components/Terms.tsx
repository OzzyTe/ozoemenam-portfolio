import { profile } from '../data/profile'

export function Terms() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
      <p className="text-sm font-semibold text-navy">Terms & Conditions</p>
      <h1 className="display mt-4 text-4xl text-charcoal sm:text-5xl">How I share this site</h1>
      <p className="mt-4 text-base text-slate">Last updated: 27 December 2026</p>

      <div className="mt-10 space-y-8 text-base leading-8 text-slate">
        <section>
          <h2 className="text-xl font-bold tracking-tight text-charcoal">About this site</h2>
          <p className="mt-3">
            This website is my personal portfolio. I use it to describe my project planning and
            project controls work, my credentials, and how to contact me. The pages are
            informational.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-charcoal">Controls lab</h2>
          <p className="mt-3">
            The interactive controls lab on the homepage is for illustration only. The schedule,
            earned value calculator, and risk register are demonstration models. They are not live
            project records, client deliverables, or professional advice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-charcoal">Intellectual property</h2>
          <p className="mt-3">
            The text, layout, graphics, and demonstration tools on this site belong to me unless I
            say otherwise. You may view the site and download my CV for personal use. Please do not
            copy, republish, or present the content as your own without my permission.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-charcoal">Accuracy</h2>
          <p className="mt-3">
            I keep this site current, but details can change. If you need a snapshot of my
            experience, use the CV download.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight text-charcoal">Contact</h2>
          <p className="mt-3">
            If you have a question about these terms, email me at{' '}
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

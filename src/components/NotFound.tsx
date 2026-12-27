export function NotFound() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
      <p className="text-sm font-semibold text-navy">404</p>
      <h1 className="display mt-4 text-4xl text-charcoal sm:text-5xl">This page is not here</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate">
        I could not find that address on this site. The portfolio, privacy notice, and terms are
        still available from the homepage.
      </p>
      <p className="mt-10">
        <a href="/" className="btn btn-primary">
          Back to the portfolio
        </a>
      </p>
    </article>
  )
}

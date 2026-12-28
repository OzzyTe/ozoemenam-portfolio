import { readConsent, writeConsent, type ConsentChoice } from '../lib/consent'

export function CookieBanner({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const choice = readConsent()

  if (!open) return null

  function choose(next: ConsentChoice) {
    writeConsent(next)
    onClose()
  }

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center p-4 sm:justify-end sm:p-5"
      role="dialog"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-copy"
    >
      <div className="card-raised pointer-events-auto w-full max-w-md p-4 sm:p-5">
        <p id="cookie-banner-title" className="text-sm font-semibold text-charcoal">
          Cookies and privacy
        </p>
        <p id="cookie-banner-copy" className="mt-2 text-sm leading-6 text-slate">
          I store your theme preference on this device. Google Analytics loads on every visit
          with cookieless measurement until you choose Accept all.{' '}
          <a href="/privacy" className="font-semibold text-navy underline underline-offset-2">
            Cookie & Privacy
          </a>
          {choice
            ? ` Current choice: ${choice === 'accepted' ? 'Accept all' : 'Reject non-essential'}.`
            : ''}
        </p>
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button type="button" className="btn btn-secondary min-h-11 w-full px-3 text-sm" onClick={() => choose('rejected')}>
            Reject non-essential
          </button>
          <button type="button" className="btn btn-primary min-h-11 w-full px-3 text-sm" onClick={() => choose('accepted')}>
            Accept all
          </button>
        </div>
      </div>
    </div>
  )
}

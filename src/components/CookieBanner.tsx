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
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center p-3 sm:justify-end sm:p-5"
      role="dialog"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-copy"
    >
      <div className="card-raised pointer-events-auto w-full max-w-md p-3.5 sm:p-4">
        <p id="cookie-banner-title" className="text-sm font-semibold text-charcoal">
          Cookies and privacy
        </p>
        <p id="cookie-banner-copy" className="mt-1.5 text-xs leading-5 text-slate sm:text-sm sm:leading-6">
          I store your theme preference on this device. Google Analytics loads on every visit
          with cookieless measurement until you choose Accept all.{' '}
          <a href="/privacy" className="font-semibold text-navy underline underline-offset-2">
            Cookie & Privacy
          </a>
          {choice
            ? ` Current choice: ${choice === 'accepted' ? 'Accept all' : 'Reject non-essential'}.`
            : ''}
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            className="btn btn-secondary min-h-10 w-full px-2 text-xs sm:min-h-11 sm:px-3 sm:text-sm"
            onClick={() => choose('rejected')}
          >
            Reject non-essential
          </button>
          <button
            type="button"
            className="btn btn-primary min-h-10 w-full px-2 text-xs sm:min-h-11 sm:px-3 sm:text-sm"
            onClick={() => choose('accepted')}
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  )
}

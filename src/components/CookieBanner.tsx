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
      className="border-b border-line bg-wash"
      role="dialog"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-copy"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:py-5">
        <div className="max-w-3xl">
          <p id="cookie-banner-title" className="text-base font-semibold text-charcoal">
            Cookies and privacy
          </p>
          <p id="cookie-banner-copy" className="mt-2 text-sm leading-6 text-slate">
            I store your theme preference on this device. I do not use tracking unless you
            accept. Google Analytics loads only after you choose Accept all.{' '}
            <a href="/privacy" className="font-semibold text-navy underline underline-offset-2">
              Cookie & Privacy
            </a>
            {choice
              ? ` Current choice: ${choice === 'accepted' ? 'Accept all' : 'Reject non-essential'}.`
              : ''}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
          <button type="button" className="btn btn-secondary w-full sm:min-w-44" onClick={() => choose('rejected')}>
            Reject non-essential
          </button>
          <button type="button" className="btn btn-primary w-full sm:min-w-44" onClick={() => choose('accepted')}>
            Accept all
          </button>
        </div>
      </div>
    </div>
  )
}

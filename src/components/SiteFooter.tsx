import { profile } from '../data/profile'

export function SiteFooter({
  onOpenCookieSettings,
  tone = 'light',
}: {
  onOpenCookieSettings: () => void
  tone?: 'light' | 'forest'
}) {
  const forest = tone === 'forest'
  const linkClass = forest
    ? 'font-semibold text-on-forest underline underline-offset-2'
    : 'font-semibold text-navy underline underline-offset-2'

  return (
    <footer
      className={
        forest
          ? 'border-t border-white/10 px-5 py-8 text-center text-sm text-forest-muted'
          : 'border-t border-line px-5 py-8 text-center text-sm text-slate'
      }
    >
      {forest ? (
        <>
          <p>
            {profile.name} · {profile.domain}
          </p>
          <p className="mt-1">Dublin, Ireland</p>
        </>
      ) : (
        <p>Ozoemenam Endurance Nwaduhu, PMP® · nwaduhuozoemenam.com</p>
      )}
      <p className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <a href="/privacy" className={linkClass}>
          Cookie & Privacy
        </a>
        <a href="/terms" className={linkClass}>
          Terms & Conditions
        </a>
        <button type="button" className={linkClass} onClick={onOpenCookieSettings}>
          Cookie settings
        </button>
      </p>
    </footer>
  )
}

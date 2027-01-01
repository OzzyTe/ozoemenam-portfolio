import { pmpCredential } from '../data/profile'

export function PmpBadgeImage({
  className = 'h-28 w-28 sm:h-32 sm:w-32',
}: {
  className?: string
}) {
  return (
    <img
      src={pmpCredential.badgeSrc}
      alt={pmpCredential.badgeAlt}
      width={1700}
      height={1700}
      className={`shrink-0 rounded-full object-cover ${className}`}
    />
  )
}

export function PmpVerifyLink({ className = '' }: { className?: string }) {
  return (
    <a
      href={pmpCredential.verifyUrl}
      target="_blank"
      rel="noopener"
      className={`btn btn-secondary ${className}`.trim()}
    >
      Verify on Credly
    </a>
  )
}

export function PmpCredential() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-12 sm:pb-16">
      <article className="card-raised flex flex-col items-start gap-6 p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-8">
        <PmpBadgeImage className="h-32 w-32 sm:h-36 sm:w-36" />
        <div className="min-w-0">
          <p className="text-sm font-semibold tracking-wide text-navy">Verified credential</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            {pmpCredential.title}
          </h2>
          <p className="mt-2 text-base leading-7 text-slate">{pmpCredential.issuerLine}</p>
          <PmpVerifyLink className="mt-5" />
        </div>
      </article>
    </div>
  )
}

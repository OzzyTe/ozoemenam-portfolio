import { profile } from '../data/profile'

const BRAND_PATTERN = /(@GlobalMoveHub|GlobalMoveHub|Global Relocation Guide)/g

function isBrandMention(value: string) {
  return (
    value === '@GlobalMoveHub' ||
    value === 'GlobalMoveHub' ||
    value === 'Global Relocation Guide'
  )
}

export function BrandText({
  text,
  className,
}: {
  text: string
  className?: string
}) {
  const parts = text.split(BRAND_PATTERN)

  return (
    <>
      {parts.map((part, index) =>
        isBrandMention(part) ? (
          <a
            key={`${part}-${index}`}
            href={profile.globalMoveHub}
            target="_blank"
            rel="noopener"
            className={className ?? 'brand-link'}
          >
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </>
  )
}

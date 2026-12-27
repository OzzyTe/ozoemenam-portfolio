export const SITE_URL = 'https://nwaduhuozoemenam.com'
export const OG_IMAGE_URL = `${SITE_URL}/og.jpg`

export const HOME_TITLE = 'Ozoemenam Nwaduhu, PMP — Project Planning & Controls'
export const PRIVACY_TITLE = 'Cookie & Privacy | Ozoemenam Nwaduhu'
export const TERMS_TITLE = 'Terms & Conditions | Ozoemenam Nwaduhu'
export const NOT_FOUND_TITLE = 'Page not found | Ozoemenam Nwaduhu'

export type PageId = 'home' | 'privacy' | 'terms' | 'notfound'

export type PageMeta = {
  title: string
  canonical: string | null
  robots: string | null
}

export const PAGE_META: Record<PageId, PageMeta> = {
  home: {
    title: HOME_TITLE,
    canonical: `${SITE_URL}/`,
    robots: null,
  },
  privacy: {
    title: PRIVACY_TITLE,
    canonical: `${SITE_URL}/privacy`,
    robots: null,
  },
  terms: {
    title: TERMS_TITLE,
    canonical: `${SITE_URL}/terms`,
    robots: null,
  },
  notfound: {
    title: NOT_FOUND_TITLE,
    canonical: null,
    robots: 'noindex',
  },
}

function upsertMeta(selector: string, create: () => HTMLMetaElement, content: string | null) {
  const existing = document.head.querySelector(selector)
  if (!content) {
    existing?.remove()
    return
  }
  const node = existing instanceof HTMLMetaElement ? existing : create()
  node.setAttribute('content', content)
  if (!existing) document.head.appendChild(node)
}

function upsertCanonical(href: string | null) {
  const existing = document.head.querySelector('link[rel="canonical"]')
  if (!href) {
    existing?.remove()
    return
  }
  const node = existing instanceof HTMLLinkElement ? existing : document.createElement('link')
  node.setAttribute('rel', 'canonical')
  node.setAttribute('href', href)
  if (!existing) document.head.appendChild(node)
}

export function applyPageMeta(page: PageId) {
  const meta = PAGE_META[page]
  document.title = meta.title

  upsertCanonical(meta.canonical)

  upsertMeta(
    'meta[property="og:title"]',
    () => {
      const node = document.createElement('meta')
      node.setAttribute('property', 'og:title')
      return node
    },
    meta.title,
  )

  upsertMeta(
    'meta[property="og:url"]',
    () => {
      const node = document.createElement('meta')
      node.setAttribute('property', 'og:url')
      return node
    },
    meta.canonical,
  )

  upsertMeta(
    'meta[name="robots"]',
    () => {
      const node = document.createElement('meta')
      node.setAttribute('name', 'robots')
      return node
    },
    meta.robots,
  )
}

export function resolvePage(pathname: string): PageId {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return 'home'
  if (path === '/privacy') return 'privacy'
  if (path === '/terms') return 'terms'
  return 'notfound'
}

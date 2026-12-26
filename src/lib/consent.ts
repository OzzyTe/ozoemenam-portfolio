export type ConsentChoice = 'accepted' | 'rejected'

const KEY = 'portfolio-cookie-consent'
const GA_ID = 'G-W967NNFT55'
let memoryChoice: ConsentChoice | null = null

const CONSENT_DENIED = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
} as const

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    __portfolioGaLoaded?: boolean
    __portfolioConsentDefaulted?: boolean
  }
}

function ensureGtag() {
  window.dataLayer = window.dataLayer || []
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args)
    }
  }
}

export function initConsentDefaults() {
  if (typeof window === 'undefined' || window.__portfolioConsentDefaulted) return
  ensureGtag()
  window.gtag?.('consent', 'default', CONSENT_DENIED)
  window.__portfolioConsentDefaulted = true
}

export function readConsent(): ConsentChoice | null {
  try {
    const stored = localStorage.getItem(KEY)
    if (stored === 'accepted' || stored === 'rejected') return stored
  } catch {
    // Private browsing can block storage; the banner can still record a choice for this visit.
  }
  return memoryChoice
}

export function writeConsent(choice: ConsentChoice) {
  memoryChoice = choice
  try {
    localStorage.setItem(KEY, choice)
  } catch {
    // Keep the in-memory choice even if storage is blocked.
  }
  if (choice === 'accepted') {
    grantAnalyticsConsent()
    return
  }
  denyAnalyticsConsent()
}

function grantAnalyticsConsent() {
  initConsentDefaults()
  window.gtag?.('consent', 'update', { analytics_storage: 'granted' })
}

function denyAnalyticsConsent() {
  initConsentDefaults()
  window.gtag?.('consent', 'update', CONSENT_DENIED)
}

export function loadAnalytics() {
  if (typeof window === 'undefined' || window.__portfolioGaLoaded) return
  initConsentDefaults()
  window.__portfolioGaLoaded = true
  window.gtag?.('js', new Date())
  window.gtag?.('config', GA_ID)

  if (document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${GA_ID}"]`)) return

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(script)
}

export function applyStoredConsent() {
  initConsentDefaults()
  loadAnalytics()
  if (readConsent() === 'accepted') {
    grantAnalyticsConsent()
    return
  }
  denyAnalyticsConsent()
}

export function trackEvent(name: string, params?: Record<string, string>) {
  if (!window.__portfolioGaLoaded) return
  window.gtag?.('event', name, params)
}

export function trackPageClick(target: EventTarget | null) {
  const link = target instanceof Element ? target.closest('a') : null
  if (!link) return

  const href = link.getAttribute('href') || ''
  const text = (link.textContent || '').replace(/\s+/g, ' ').trim()

  if (href.includes('Ozoemenam-Nwaduhu-PMP-CV.pdf') || link.hasAttribute('download')) {
    trackEvent('cv_download')
    return
  }
  if (href.includes('globalmovehub.org')) {
    trackEvent('globalmovehub_click')
    return
  }
  if (text === 'Start a conversation' || text === 'Contact' || href === '#contact' || href === '/#contact') {
    trackEvent('contact_click')
  }
}

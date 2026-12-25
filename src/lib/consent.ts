export type ConsentChoice = 'accepted' | 'rejected'

const KEY = 'portfolio-cookie-consent'
const GA_ID = 'G-W967NNFT55'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    __portfolioGaLoaded?: boolean
  }
}

export function readConsent(): ConsentChoice | null {
  try {
    const stored = localStorage.getItem(KEY)
    if (stored === 'accepted' || stored === 'rejected') return stored
  } catch {
    // Private browsing can block storage; the banner can still record a choice for this visit.
  }
  return null
}

export function writeConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(KEY, choice)
  } catch {
    // Keep the in-memory choice even if storage is blocked.
  }
  if (choice === 'accepted') loadAnalytics()
}

export function loadAnalytics() {
  if (typeof window === 'undefined' || window.__portfolioGaLoaded) return
  window.__portfolioGaLoaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(script)
}

export function applyStoredConsent() {
  if (readConsent() === 'accepted') loadAnalytics()
}

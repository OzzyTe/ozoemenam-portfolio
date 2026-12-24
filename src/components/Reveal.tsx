import { useLayoutEffect, useRef, type ReactNode } from 'react'

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return

    const reveal = () => {
      el.classList.add('is-revealed')
    }

    const rect = el.getBoundingClientRect()
    const alreadyVisible = rect.top < window.innerHeight * 0.94 && rect.bottom > 48
    if (alreadyVisible) {
      reveal()
      return
    }

    el.classList.add('reveal')
    if (delay > 0) el.style.transitionDelay = `${delay}ms`

    const revealIfSeen = () => {
      const box = el.getBoundingClientRect()
      if (box.bottom < 0 || (box.top < window.innerHeight * 0.94 && box.bottom > 0)) {
        reveal()
        observer.disconnect()
        window.removeEventListener('scroll', revealIfSeen)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting || entry.boundingClientRect.bottom < 0)) {
          revealIfSeen()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    )
    observer.observe(el)
    window.addEventListener('scroll', revealIfSeen, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', revealIfSeen)
      el.classList.remove('reveal', 'is-revealed')
      el.style.transitionDelay = ''
    }
  }, [delay])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

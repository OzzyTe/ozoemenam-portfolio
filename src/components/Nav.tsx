import { Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { profile } from '../data/profile'
import { applyTheme, readTheme, type Theme } from '../lib/theme'

const links = [
  { href: '#profile', label: 'Profile' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#experience', label: 'Experience' },
  { href: '#controls', label: 'Controls Lab' },
  { href: '#cases', label: 'Case Studies' },
  { href: '#contact', label: 'Contact' },
]

function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const next = theme === 'dark' ? 'light' : 'dark'
  const label = next === 'dark' ? 'Dark' : 'Light'
  return (
    <button
      type="button"
      className="inline-flex items-center gap-1.5 rounded-md border border-stone bg-card px-2.5 py-1.5 text-sm font-medium text-charcoal transition hover:border-navy/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
      aria-label={next === 'dark' ? 'Switch to dark theme' : 'Switch to light theme'}
      aria-pressed={theme === 'dark'}
      onClick={onToggle}
    >
      {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState<Theme>(() => readTheme())

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    setTheme(next)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-stone bg-canvas/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <a href="#top" className="min-w-0">
          <p className="font-display text-sm font-semibold tracking-wide text-charcoal">
            {profile.shortName}
          </p>
          <p className="font-mono text-[11px] tracking-[0.16em] text-navy uppercase">
            PMP® · Project Controls
          </p>
        </a>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate transition hover:text-navy"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/Ozoemenam-Nwaduhu-PMP-CV.pdf"
            download="Ozoemenam-Nwaduhu-PMP-CV.pdf"
            className="text-sm font-medium text-navy transition hover:text-navy/80"
          >
            CV
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full border border-navy/30 bg-navy/8 px-4 py-1.5 text-sm font-medium text-navy transition hover:bg-navy/10"
          >
            Start a conversation
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
            type="button"
            className="rounded-md border border-stone p-2 text-charcoal lg:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-stone px-5 py-4 lg:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/Ozoemenam-Nwaduhu-PMP-CV.pdf"
              download="Ozoemenam-Nwaduhu-PMP-CV.pdf"
              className="pt-1 text-sm font-medium text-navy"
              onClick={() => setOpen(false)}
            >
              CV
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="text-sm font-medium text-navy"
              onClick={() => setOpen(false)}
            >
              {profile.email}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  )
}

import { Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { profile } from '../data/profile'
import { applyTheme, readTheme, type Theme } from '../lib/theme'

const links = [
  { href: '/#profile', label: 'Profile' },
  { href: '/#credentials', label: 'Credentials' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#controls', label: 'Controls Lab' },
  { href: '/#cases', label: 'Case Studies' },
  { href: '/#contact', label: 'Contact' },
]

function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const next = theme === 'dark' ? 'light' : 'dark'
  const label = next === 'dark' ? 'Dark' : 'Light'
  return (
    <button
      type="button"
      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-stone bg-card px-3 py-2 text-sm font-semibold text-charcoal transition hover:border-navy"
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
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/94 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <a href="/" className="min-w-0">
          <p className="text-[15px] font-bold tracking-tight text-charcoal">{profile.shortName}</p>
          <p className="text-sm text-slate">PMP® · Project Manager</p>
        </a>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate transition hover:text-charcoal"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/Ozoemenam-Nwaduhu-PMP-CV.pdf"
            download="Ozoemenam-Nwaduhu-PMP-CV.pdf"
            className="text-sm font-semibold text-navy transition hover:opacity-80"
          >
            CV
          </a>
          <a href={`mailto:${profile.email}`} className="btn btn-primary min-h-10 px-4 py-2 text-sm">
            Start a conversation
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
            type="button"
            className="rounded-full border border-stone p-2 text-charcoal lg:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-line px-5 py-5 lg:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base font-medium text-charcoal"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/Ozoemenam-Nwaduhu-PMP-CV.pdf"
              download="Ozoemenam-Nwaduhu-PMP-CV.pdf"
              className="text-base font-semibold text-navy"
              onClick={() => setOpen(false)}
            >
              Download CV
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="btn btn-primary w-full"
              onClick={() => setOpen(false)}
            >
              Start a conversation
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  )
}

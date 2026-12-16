'use client'

import { useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { NAV_LINKS } from '../data/landingData'
import { TectonicLogo } from './TectonicLogo'

type NavbarProps = {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  onLaunchStudio: () => void
}

export function Navbar({ theme, onToggleTheme, onLaunchStudio }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--tectonic-border)] bg-[var(--tectonic-nav-bg)] backdrop-blur-[16px] transition-colors duration-300">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-10">
        {/* Left: Glowing Cube/Hexagon Logo + Wordmark */}
        <a
          href="#top"
          aria-label="Tectonic Agent Studio Home"
          className="inline-flex items-center gap-2.5 focus-visible:rounded-lg"
        >
          <TectonicLogo size="sm" />
        </a>

        {/* Center Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 text-[13px] font-medium text-[var(--tectonic-text-secondary)] lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-[var(--tectonic-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Theme Toggle Pill + Gradient CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            aria-pressed={theme === 'dark'}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface)] px-3 py-1.5 font-mono text-[11px] font-semibold text-[var(--tectonic-text)] shadow-2xs transition-all hover:border-[var(--tectonic-highlight-border)]"
          >
            {theme === 'light' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[var(--tectonic-primary)]" />
                <span className="hidden sm:inline">Light</span>
                <span className="inline-flex h-4 w-7 items-center rounded-full bg-[var(--tectonic-bg-alt)] p-0.5 ring-1 ring-[var(--tectonic-border-strong)]">
                  <span className="h-3 w-3 rounded-full bg-[var(--tectonic-primary)] transition-transform" />
                </span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[var(--tectonic-primary)]" />
                <span className="hidden sm:inline">Dark</span>
                <span className="inline-flex h-4 w-7 items-center justify-end rounded-full bg-[var(--tectonic-bg)] p-0.5 ring-1 ring-[var(--tectonic-highlight-border)]">
                  <span className="h-3 w-3 rounded-full bg-[var(--tectonic-primary)] transition-transform" />
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onLaunchStudio}
            className="tectonic-btn-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold tracking-tight"
          >
            <span>Launch Studio</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile navigation"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-solid)] text-[var(--tectonic-text)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div className="border-t border-[var(--tectonic-border)] bg-[var(--tectonic-surface-solid)] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2 text-sm font-medium text-[var(--tectonic-text-secondary)]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 transition-colors hover:bg-[var(--tectonic-highlight-tint)] hover:text-[var(--tectonic-text)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}

'use client'

import { useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { NAV_LINKS } from '../data/landingData'
import { TectonicLogo } from './TectonicLogo'

type NavbarProps = {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  onLaunchStudio: () => void
}

export function Navbar({ theme, onToggleTheme, onLaunchStudio }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--tectonic-border)] bg-[var(--tectonic-nav-bg)] backdrop-blur-xl transition-colors duration-200">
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
          className="hidden items-center gap-7 text-[13px] font-medium text-[var(--tectonic-text-muted)] lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-[var(--tectonic-text)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Theme Toggle Pill + Glowing Gradient CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-elevated)] px-3 py-1.5 font-mono text-[11px] font-semibold text-[var(--tectonic-text-secondary)] transition-all hover:border-cyan-400/50 hover:text-[var(--tectonic-text)]"
          >
            {theme === 'dark' ? (
              <>
                <Moon className="h-3.5 w-3.5 text-indigo-400" />
                <span className="hidden sm:inline">Obsidian</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-500" />
                <span className="hidden sm:inline">Daylight</span>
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface)] text-[var(--tectonic-text)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div className="border-t border-[var(--tectonic-border)] bg-[var(--tectonic-surface)] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2 text-sm font-medium text-[var(--tectonic-text-secondary)]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 transition-colors hover:bg-indigo-500/10 hover:text-[var(--tectonic-text)]"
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

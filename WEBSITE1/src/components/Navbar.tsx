import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, BookOpen, Menu, X } from 'lucide-react'
import { API_DOCS_URL, DEPLOYED_PRODUCT_URL, NAV_LINKS } from '../config/siteConfig'
import type { StudioTheme } from '../hooks/useStudioTheme'
import { cn } from '../utils/classNames'
import { TectonicLogo } from './TectonicLogo'
import { ThemeToggle } from './ThemeToggle'

type NavbarProps = {
  theme: StudioTheme
  onChangeTheme: (next: StudioTheme) => void
}

export function Navbar({ theme, onChangeTheme }: NavbarProps) {
  const [hidden, setHidden] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setIsScrolled(y > 24)

      const delta = y - lastY.current
      if (y > 90 && delta > 6) {
        setHidden(true)
      } else if (delta < -5 || y <= 90) {
        setHidden(false)
      }
      lastY.current = y
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [mobileOpen])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        hidden ? '-translate-y-full' : 'translate-y-0',
        isScrolled
          ? 'border-b border-zinc-200 bg-white/90 py-3 shadow-sm backdrop-blur-lg dark:border-zinc-800 dark:bg-[#09090B]/90'
          : 'border-b border-zinc-200/70 bg-white/75 py-4 backdrop-blur-md dark:border-zinc-800/70 dark:bg-[#09090B]/70',
      )}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#top" aria-label="Tectonic Studio Home" className="rounded-lg">
          <TectonicLogo size="sm" />
        </a>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold tracking-[0.03em] text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle theme={theme} onChangeTheme={onChangeTheme} />

          <a
            href={API_DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-transparent px-4 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:border-zinc-900 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-400"
          >
            <BookOpen className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
            <span>View Docs</span>
          </a>

          <a
            href={DEPLOYED_PRODUCT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2 text-xs font-semibold text-zinc-50 transition-all hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <span>Launch Tectonic Studio</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-campus-nav"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-campus-nav"
          className="border-t border-zinc-200 bg-white px-5 pb-6 pt-4 shadow-2xl dark:border-zinc-800 dark:bg-[#09090B] lg:hidden"
        >
          <div className="mb-3 flex justify-start">
            <ThemeToggle theme={theme} onChangeTheme={onChangeTheme} />
          </div>
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-zinc-900 hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-900"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <a
              href={API_DOCS_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full border border-zinc-300 px-5 py-2.5 text-xs font-semibold text-zinc-900 dark:border-zinc-700 dark:text-zinc-100"
            >
              <span>View Docs</span>
            </a>
            <a
              href={DEPLOYED_PRODUCT_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-zinc-950 px-5 py-3 text-xs font-semibold text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
            >
              <span>Launch Tectonic Studio</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : null}
    </header>
  )
}

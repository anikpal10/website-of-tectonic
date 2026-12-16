'use client'

import { useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { TectonicMark } from './TectonicMark'

type NavbarProps = {
  onOpenSignIn: () => void
  onOpenStudio: () => void
  onSelectPlatformSlide: (idx: number) => void
}

export function Navbar({
  onOpenSignIn,
  onOpenStudio,
  onSelectPlatformSlide,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
        <div className="flex items-center gap-2.5">
          <a href="#launchpad" aria-label="Tectonic Agent Builder Studio Home">
            <TectonicMark size="sm" />
          </a>
          <span className="hidden rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-tight text-slate-600 sm:inline-flex">
            Agent Builder Studio
          </span>
        </div>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-5 text-xs font-medium text-slate-600 xl:flex"
        >
          <a href="#launchpad" className="transition-colors hover:text-[#0B1120]">
            Launchpad
          </a>
          <a href="#living-office" className="transition-colors hover:text-[#0B1120]">
            Living 3D Office
          </a>
          <button
            type="button"
            onClick={() => onSelectPlatformSlide(1)}
            className="transition-colors hover:text-[#0B1120]"
          >
            Human-in-the-Loop
          </button>
          <button
            type="button"
            onClick={() => onSelectPlatformSlide(2)}
            className="transition-colors hover:text-[#0B1120]"
          >
            Tri-Route Models
          </button>
          <button
            type="button"
            onClick={() => onSelectPlatformSlide(3)}
            className="transition-colors hover:text-[#0B1120]"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => onSelectPlatformSlide(4)}
            className="transition-colors hover:text-[#0B1120]"
          >
            Pricing
          </button>
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#ECFDF5] px-3 py-1 font-mono text-[10px] font-semibold text-emerald-700 md:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981]" />
            Tri-Route 3D Sync
          </span>

          <button
            type="button"
            onClick={onOpenSignIn}
            className="hidden rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:inline-flex"
          >
            Sign In
          </button>

          <button
            type="button"
            onClick={onOpenStudio}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#06B6D4] px-3.5 py-1.5 text-xs font-bold text-[#0B1120] shadow-xs transition-all hover:bg-[#0891B2] hover:text-white"
          >
            <span>Open Studio</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="rounded-lg border border-[#E2E8F0] p-1.5 text-slate-700 xl:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div className="border-t border-[#E2E8F0] bg-white px-4 py-4 xl:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium text-slate-700">
            <a
              href="#launchpad"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-2 py-1 hover:bg-slate-50"
            >
              Launchpad
            </a>
            <a
              href="#living-office"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-2 py-1 hover:bg-slate-50"
            >
              Living 3D Office
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                onSelectPlatformSlide(1)
              }}
              className="rounded-lg px-2 py-1 text-left hover:bg-slate-50"
            >
              Human-in-the-Loop
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                onSelectPlatformSlide(2)
              }}
              className="rounded-lg px-2 py-1 text-left hover:bg-slate-50"
            >
              Tri-Route Models
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                onSelectPlatformSlide(3)
              }}
              className="rounded-lg px-2 py-1 text-left hover:bg-slate-50"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                onSelectPlatformSlide(4)
              }}
              className="rounded-lg px-2 py-1 text-left hover:bg-slate-50"
            >
              Pricing
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenSignIn()
              }}
              className="mt-1 rounded-lg border border-[#E2E8F0] px-3 py-2 text-left text-xs font-semibold text-slate-800"
            >
              Sign In
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  )
}

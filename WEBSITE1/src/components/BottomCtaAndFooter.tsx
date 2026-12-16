'use client'

import { NAV_LINKS } from '../data/landingData'
import { TectonicLogo } from './TectonicLogo'

type BottomCtaAndFooterProps = {
  onLaunchStudio: () => void
}

export function BottomCtaAndFooter({ onLaunchStudio }: BottomCtaAndFooterProps) {
  return (
    <>
      {/* Bottom CTA Banner */}
      <section className="py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div
            className="relative overflow-hidden rounded-[2rem] p-[1.5px]"
            style={{
              background: 'var(--tectonic-banner-border)',
              boxShadow: 'var(--tectonic-highlight-shadow)',
            }}
          >
            <div className="relative overflow-hidden rounded-[calc(2rem-1.5px)] bg-[var(--tectonic-surface-solid)] px-6 py-14 text-center sm:px-12 lg:py-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[620px] -translate-x-1/2 rounded-full blur-[110px]"
                style={{
                  background:
                    'radial-gradient(ellipse at center, var(--tectonic-radial-1) 0%, var(--tectonic-radial-2) 55%, transparent 80%)',
                }}
              />

              <div className="relative z-10 mx-auto max-w-3xl">
                <h2 className="font-sans text-3xl font-extrabold tracking-tight text-[var(--tectonic-text)] sm:text-5xl">
                  Build an AI Solution before your coffee gets cold
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[var(--tectonic-text-secondary)] sm:text-lg">
                  Transform your natural language ideas into enterprise-grade multi-agent systems.
                </p>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={onLaunchStudio}
                    className="tectonic-btn-gradient inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-extrabold"
                  >
                    <span>Launch Tectonic Studio Free →</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Footer */}
      <footer className="border-t border-[var(--tectonic-border)] py-12">
        <div className="mx-auto flex max-w-[1380px] flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-10">
          <div>
            <TectonicLogo size="sm" />
            <p className="mt-3 font-mono text-xs text-[var(--tectonic-text-muted)]">
              Tectonic Agent Studio • Verified Google ADK Multi-Agent Orchestration &amp; Live 3D
              Workspace
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-mono text-xs text-[var(--tectonic-text-muted)] transition-colors hover:text-[var(--tectonic-primary)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="font-mono text-xs text-[var(--tectonic-text-muted)]">
            © 2026 TECTONIC. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  )
}

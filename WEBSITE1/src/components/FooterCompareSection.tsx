'use client'

import { Plus } from 'lucide-react'
import { FOOTER_FAQ } from '../data/tectonicData'
import { TectonicMark } from './TectonicMark'

type FooterCompareSectionProps = {
  onSelectPlatformSlide: (idx: number) => void
}

export function FooterCompareSection({ onSelectPlatformSlide }: FooterCompareSectionProps) {
  return (
    <>
      {/* Compact FAQ Section over Light Tectonic 3D Office Background */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
        >
          <img
            src="/images/tectonic-office-clean-light.webp"
            alt=""
            className="h-full w-full scale-[1.02] object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-[#F8FAFC]/36 backdrop-blur-[1px]" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-[1360px] gap-8 lg:grid-cols-12">
          <div className="self-start rounded-2xl border border-white/80 bg-white/82 p-5 shadow-sm backdrop-blur-md lg:col-span-4">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0891B2]">
              FREQUENT QUESTIONS
            </span>
            <h2 className="mt-2 font-serif text-4xl text-[#020617]">Architect clarity.</h2>
          </div>

          <div className="divide-y divide-[#E2E8F0] rounded-2xl border border-white/85 bg-white/88 px-6 py-2 shadow-sm backdrop-blur-xl lg:col-span-8">
            {FOOTER_FAQ.map((item, idx) => (
              <details key={item.q} className="group py-4" open={idx === 0}>
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-sans text-sm font-bold text-[#0B1120] sm:text-base">
                  <span>{item.q}</span>
                  <Plus className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Giant Editorial TECTONIC Footer over Dark Tectonic 3D Office Background */}
      <footer className="relative overflow-hidden bg-[#0B1120] px-4 pt-16 pb-6 text-white sm:px-6 lg:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
        >
          <img
            src="/images/tectonic-office-clean-dark.webp"
            alt=""
            className="h-full w-full scale-[1.03] object-cover object-center opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/70 via-[#0B1120]/48 to-[#0B1120]/82" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px]">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/10 pb-10">
            <div>
              <TectonicMark size="md" inverted />
              <p className="mt-3 font-mono text-xs text-slate-400">
                Autonomous Multi-Agent Synthesis · Living 3D Office · Deterministic AST Guardrails
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-slate-300">
              <a href="#launchpad" className="hover:text-[#06B6D4]">
                Launchpad
              </a>
              <a href="#living-office" className="hover:text-[#06B6D4]">
                Living 3D Office
              </a>
              <button
                type="button"
                onClick={() => onSelectPlatformSlide(1)}
                className="hover:text-[#06B6D4]"
              >
                Human-in-the-Loop
              </button>
              <button
                type="button"
                onClick={() => onSelectPlatformSlide(2)}
                className="hover:text-[#06B6D4]"
              >
                Tri-Route Models
              </button>
              <button
                type="button"
                onClick={() => onSelectPlatformSlide(3)}
                className="hover:text-[#06B6D4]"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => onSelectPlatformSlide(4)}
                className="hover:text-[#06B6D4]"
              >
                Pricing
              </button>
            </div>
          </div>

          <div className="pt-8 text-center select-none">
            <div className="font-sans text-[17vw] leading-[0.82] font-extrabold tracking-[-0.05em] text-white/95">
              TECTONIC
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

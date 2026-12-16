'use client'

import { Check, X } from 'lucide-react'
import { COMPARISON_TABLE_ROWS } from '../data/landingData'

export function ComparisonTableSection() {
  return (
    <section
      aria-label="Ordinary AI Tools versus Tectonic Agent Studio"
      className="border-b border-[var(--tectonic-border)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--tectonic-primary)]">
            SIDE-BY-SIDE BENCHMARK
          </span>
          <h2 className="mt-3 font-sans text-3xl font-extrabold tracking-tight text-[var(--tectonic-text)] sm:text-4xl lg:text-[2.65rem]">
            Ordinary AI Tools vs. Tectonic Agent Studio
          </h2>
        </div>

        <div className="tectonic-glass-card mt-12 overflow-hidden rounded-3xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-elevated)]">
                  <th className="w-[22%] px-6 py-4 font-mono text-xs font-bold uppercase tracking-wider text-[var(--tectonic-text-muted)]">
                    Capability
                  </th>
                  <th
                    className="w-[39%] px-6 py-4 font-mono text-xs font-bold uppercase tracking-wider"
                    style={{ color: 'var(--tectonic-status-fail)' }}
                  >
                    The Hard Way
                  </th>
                  <th
                    className="w-[39%] px-6 py-4 font-mono text-xs font-bold uppercase tracking-wider"
                    style={{ color: 'var(--tectonic-status-pass)' }}
                  >
                    The Tectonic Way
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--tectonic-border)]">
                {COMPARISON_TABLE_ROWS.map((row) => (
                  <tr
                    key={row.capability}
                    className="transition-colors hover:bg-[var(--tectonic-highlight-tint)]"
                  >
                    <td className="px-6 py-4.5 font-sans text-sm font-bold text-[var(--tectonic-text)]">
                      {row.capability}
                    </td>

                    <td className="px-6 py-4.5">
                      <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--tectonic-text-secondary)] sm:text-[13px]">
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                          style={{
                            backgroundColor: 'var(--tectonic-status-fail-bg)',
                            color: 'var(--tectonic-status-fail)',
                          }}
                        >
                          <X className="h-3.5 w-3.5" />
                        </span>
                        <span>{row.hardWay}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4.5">
                      <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--tectonic-text)] sm:text-[13px]">
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                          style={{
                            backgroundColor: 'var(--tectonic-status-pass-bg)',
                            color: 'var(--tectonic-status-pass)',
                          }}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{row.tectonicWay}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'

import { useState } from 'react'
import { Check, ShieldCheck, Sparkles } from 'lucide-react'
import { PRICING_PLANS, PRICING_TRUST_ITEMS } from '../data/landingData'

type PricingSectionProps = {
  onSelectPlan: () => void
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [annual, setAnnual] = useState(true)

  return (
    <section
      id="pricing"
      className="scroll-mt-20 border-b border-[var(--tectonic-border)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-center text-center">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--tectonic-primary)]">
            PREDICTABLE FINOPS PRICING
          </span>
          <h2 className="mt-3 font-sans text-3xl font-extrabold tracking-tight text-[var(--tectonic-text)] sm:text-4xl lg:text-[2.65rem]">
            Simple, Predictable Plans for Every Business Stage
          </h2>

          {/* Monthly / Annual (Save 20%) Billing Toggle */}
          <div
            role="group"
            aria-label="Billing Interval Toggle"
            className="mt-8 inline-flex items-center gap-1 rounded-full border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface)] p-1.5 backdrop-blur-[16px]"
          >
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-full px-4 py-1.5 font-mono text-xs font-bold transition-all ${
                !annual
                  ? 'tectonic-btn-gradient'
                  : 'text-[var(--tectonic-text-secondary)] hover:text-[var(--tectonic-text)]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs font-bold transition-all ${
                annual
                  ? 'tectonic-btn-gradient'
                  : 'text-[var(--tectonic-text-secondary)] hover:text-[var(--tectonic-text)]'
              }`}
            >
              <span>Annual</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] ${
                  annual
                    ? 'bg-black/15'
                    : 'bg-[var(--tectonic-status-pass-bg)] text-[var(--tectonic-status-pass)]'
                }`}
              >
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* 4 Pricing Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {PRICING_PLANS.map((plan) => {
            const isPopular = Boolean(plan.highlighted)
            const displayPrice = annual ? plan.annualPrice : plan.monthlyPrice
            const billingNote = annual ? plan.billingNoteAnnual : plan.billingNoteMonthly

            return (
              <article
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl p-6 transition-all ${
                  isPopular ? 'tectonic-highlighted-card' : 'tectonic-glass-card'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-sans text-lg font-bold text-[var(--tectonic-text)]">
                      {plan.name}
                    </h3>
                    {plan.badge ? (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                          isPopular
                            ? 'tectonic-btn-gradient'
                            : 'border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-elevated)] text-[var(--tectonic-primary)]'
                        }`}
                      >
                        {isPopular ? <Sparkles className="h-2.5 w-2.5" /> : null}
                        {plan.badge}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-5 flex flex-wrap items-baseline gap-2">
                    {annual && plan.crossedOutMonthly ? (
                      <span className="font-mono text-lg text-[var(--tectonic-text-muted)] line-through">
                        {plan.crossedOutMonthly}
                      </span>
                    ) : null}
                    <span
                      className={`font-sans text-4xl font-extrabold tracking-tight ${
                        isPopular ? 'tectonic-gradient-text' : 'text-[var(--tectonic-text)]'
                      }`}
                    >
                      {displayPrice}
                    </span>
                    <span
                      className={`font-mono text-xs ${
                        isPopular ? 'text-[var(--tectonic-primary)]' : 'text-[var(--tectonic-text-muted)]'
                      }`}
                    >
                      {billingNote}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[var(--tectonic-text-secondary)]">
                    {plan.subtitle}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[var(--tectonic-border)] pt-5 text-xs">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tectonic-status-pass)]" />
                        <span className="text-[var(--tectonic-text-secondary)]">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={onSelectPlan}
                  className={`mt-7 w-full rounded-xl py-3 font-sans text-xs font-bold transition-all ${
                    isPopular
                      ? 'tectonic-btn-gradient'
                      : 'border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-elevated)] text-[var(--tectonic-text)] hover:border-[var(--tectonic-highlight-border)]'
                  }`}
                >
                  {plan.ctaLabel}
                </button>
              </article>
            )
          })}
        </div>

        {/* Trust Bar */}
        <div className="tectonic-glass-card mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl px-6 py-4 text-center font-mono text-xs text-[var(--tectonic-text-secondary)]">
          <ShieldCheck className="h-4 w-4 text-[var(--tectonic-status-pass)]" />
          {PRICING_TRUST_ITEMS.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-6">
              <span>{item}</span>
              {idx < PRICING_TRUST_ITEMS.length - 1 ? (
                <span aria-hidden="true" className="hidden text-[var(--tectonic-primary)] sm:inline">
                  •
                </span>
              ) : null}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import { KEY_METRICS } from '../data/landingData'

export function MetricsStrip() {
  return (
    <section
      aria-label="Key Platform Metrics"
      className="border-b border-[var(--tectonic-border)] bg-[var(--tectonic-bg-alt)] py-10"
    >
      <div className="mx-auto grid max-w-[1380px] gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10">
        {KEY_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="tectonic-glass-card flex flex-col justify-between rounded-2xl p-6"
          >
            <div className="tectonic-gradient-text font-sans text-4xl font-extrabold tracking-tight sm:text-5xl">
              {metric.value}
            </div>
            <div className="mt-2 text-sm font-medium text-[var(--tectonic-text-secondary)]">
              {metric.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

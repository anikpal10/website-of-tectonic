'use client'

type TectonicLogoProps = {
  size?: 'sm' | 'md'
  showWordmark?: boolean
}

export function TectonicLogo({ size = 'md', showWordmark = true }: TectonicLogoProps) {
  const dim = size === 'sm' ? 30 : 34

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="relative flex items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-xl opacity-65 blur-md"
          style={{
            background:
              'linear-gradient(135deg, var(--tectonic-primary) 0%, var(--tectonic-secondary) 100%)',
          }}
        />
        <svg
          width={dim}
          height={dim}
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="relative shrink-0"
        >
          <rect
            x="1.5"
            y="1.5"
            width="37"
            height="37"
            rx="10"
            style={{ fill: 'var(--tectonic-terminal-bg)', stroke: 'var(--tectonic-primary)' }}
            strokeOpacity="0.65"
            strokeWidth="1.4"
          />
          <path
            d="M20 7.5L31 13.8L20 20L9 13.8L20 7.5Z"
            style={{ fill: 'var(--tectonic-primary-soft)' }}
          />
          <path d="M9 15.8L20 22V32.5L9 26.2V15.8Z" fill="#CBD5E1" fillOpacity="0.9" />
          <path
            d="M31 15.8L20 22V32.5L31 26.2V15.8Z"
            style={{ fill: 'var(--tectonic-secondary)' }}
            fillOpacity="0.92"
          />
          <path
            d="M20 7.5L31 13.8V26.2L20 32.5L9 26.2V13.8L20 7.5Z"
            stroke="#F8FAFC"
            strokeOpacity="0.4"
            strokeWidth="0.9"
          />
        </svg>
      </span>

      {showWordmark ? (
        <span className="font-sans text-[15px] font-extrabold tracking-[0.18em] text-[var(--tectonic-text)]">
          TECTONIC
        </span>
      ) : null}
    </span>
  )
}

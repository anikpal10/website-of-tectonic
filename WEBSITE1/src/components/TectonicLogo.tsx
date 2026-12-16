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
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#6366F1]/50 to-[#06B6D4]/50 blur-md opacity-75"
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
          <defs>
            <linearGradient id="tectonicLogoGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#818CF8" />
              <stop offset="50%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
            <linearGradient id="tectonicCubeTop" x1="10" y1="7" x2="30" y2="18" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>
          <rect
            x="1.5"
            y="1.5"
            width="37"
            height="37"
            rx="10"
            fill="#0B1021"
            stroke="url(#tectonicLogoGrad)"
            strokeWidth="1.4"
          />
          {/* Isometric Hexagon / Cube Geometry */}
          <path d="M20 7.5L31 13.8L20 20L9 13.8L20 7.5Z" fill="url(#tectonicCubeTop)" />
          <path d="M9 15.8L20 22V32.5L9 26.2V15.8Z" fill="#A5B4FC" fillOpacity="0.9" />
          <path d="M31 15.8L20 22V32.5L31 26.2V15.8Z" fill="#06B6D4" fillOpacity="0.88" />
          <path
            d="M20 7.5L31 13.8V26.2L20 32.5L9 26.2V13.8L20 7.5Z"
            stroke="#E0F2FE"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
        </svg>
      </span>

      {showWordmark ? (
        <span className="font-sans text-[15px] font-extrabold tracking-[0.16em] text-[var(--tectonic-text)]">
          TECTONIC
        </span>
      ) : null}
    </span>
  )
}

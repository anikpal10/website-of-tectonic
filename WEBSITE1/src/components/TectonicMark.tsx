type TectonicMarkProps = {
  size?: 'sm' | 'md' | 'lg'
  inverted?: boolean
  showWordmark?: boolean
}

export function TectonicMark({
  size = 'md',
  inverted = false,
  showWordmark = true,
}: TectonicMarkProps) {
  const px = size === 'sm' ? 28 : size === 'lg' ? 38 : 32

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={px}
        height={px}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="10"
          fill={inverted ? '#0F172A' : '#0B1120'}
          stroke={inverted ? '#334155' : '#1E293B'}
          strokeWidth="1.2"
        />
        {/* Top Isometric Cube Facet */}
        <path d="M20 7L32 13.5L20 20L8 13.5L20 7Z" fill="#06B6D4" />
        {/* Left & Right Lower Plates */}
        <path d="M8 16.5L20 23V33.5L8 27V16.5Z" fill="#E2E8F0" fillOpacity="0.92" />
        <path d="M32 16.5L20 23V33.5L32 27V16.5Z" fill="#10B981" fillOpacity="0.9" />
      </svg>

      {showWordmark ? (
        <span
          className={`font-sans text-[15px] font-bold tracking-[-0.02em] ${
            inverted ? 'text-white' : 'text-[#0B1120]'
          }`}
        >
          Tectonic
        </span>
      ) : null}
    </span>
  )
}

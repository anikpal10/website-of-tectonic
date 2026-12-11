import { useId } from 'react'

type TectonicLogoProps = {
  iconOnly?: boolean
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

/**
 * Monochrome architectural Tectonic emblem adapting cleanly across Light and Dark themes.
 */
export function TectonicLogo({
  iconOnly = false,
  size = 'md',
  className = '',
}: TectonicLogoProps) {
  const uid = useId().replace(/:/g, '')
  const iconSize = size === 'sm' ? 30 : size === 'lg' ? 40 : 34

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        id={`tectonic-emblem-${uid}`}
        aria-hidden={iconOnly ? undefined : true}
        aria-label={iconOnly ? 'TECTONIC' : undefined}
        role={iconOnly ? 'img' : undefined}
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="13"
          className="fill-zinc-900 stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
          strokeWidth="1.5"
        />
        <path d="M12 20L32 10L52 20L32 30L12 20Z" fill="#FAFAFA" />
        <path d="M18 31L32 24L46 31L32 38L18 31Z" fill="#A1A1AA" />
        <path d="M25 40L32 36L39 40V52L32 56L25 52V40Z" fill="#E4E4E7" />
      </svg>

      {!iconOnly ? (
        <span className="font-sans text-[15px] font-bold uppercase tracking-[0.2em] text-zinc-950 dark:text-zinc-50">
          TECTONIC
        </span>
      ) : null}
    </span>
  )
}

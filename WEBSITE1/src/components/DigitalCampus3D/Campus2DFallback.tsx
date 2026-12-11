import type { CampusZoneId } from '../../data/campusTourData'
import { TOUR_MODULES } from '../../data/campusTourData'
import { cn } from '../../utils/classNames'

type Campus2DFallbackProps = {
  activeZone: CampusZoneId
  onSelectZone: (zone: CampusZoneId) => void
}

export function Campus2DFallback({ activeZone, onSelectZone }: Campus2DFallbackProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-zinc-50 dark:bg-[#09090B]">
      {/* Real 3D Office Isometric Backdrop */}
      <img
        src="/images/tectonic-3d-office.jpg"
        alt="Tectonic Studio 3D isometric office showing central workstations, meeting room, Memory Infrastructure, Process Studio, and Tool Orchestration platforms"
        className="h-full w-full object-cover opacity-90 dark:opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-50/90 via-transparent to-zinc-50/40 dark:from-[#09090B]/90 dark:via-transparent dark:to-[#09090B]/40"
      />

      {/* Interactive Hotspot Selector Strip */}
      <div className="relative z-10 mt-auto p-5 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectZone('center')}
            className={cn(
              'rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] backdrop-blur-md transition-colors',
              activeZone === 'center'
                ? 'border-zinc-950 bg-zinc-950 text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950'
                : 'border-zinc-300 bg-white/90 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-100',
            )}
          >
            Core Office
          </button>

          {TOUR_MODULES.map((mod) => {
            const selected = activeZone === mod.id
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectZone(mod.id)}
                className={cn(
                  'rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] backdrop-blur-md transition-colors',
                  selected
                    ? 'border-zinc-950 bg-zinc-950 text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950'
                    : 'border-zinc-300 bg-white/90 text-zinc-800 hover:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-200',
                )}
              >
                {mod.pillLabel.replace('● ', '')}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

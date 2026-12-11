import { useProgress } from '@react-three/drei'

export function CampusLoadingOverlay({ ready }: { ready: boolean }) {
  const { progress } = useProgress()
  if (ready && progress >= 100) return null

  const pct = Math.max(Math.round(progress), ready ? 100 : 35)

  return (
    <div
      className={
        ready
          ? 'pointer-events-none opacity-0 transition-opacity duration-500'
          : 'pointer-events-auto absolute inset-0 z-30 flex flex-col items-center justify-center bg-zinc-50/95 px-6 text-zinc-950 dark:bg-[#09090B]/95 dark:text-zinc-50'
      }
    >
      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
        TECTONIC DIGITAL CAMPUS
      </span>
      <p className="mt-2 font-serif text-2xl">Initializing Multi-Agent Workspace</p>
      <div className="mt-5 h-1.5 w-60 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className="h-full bg-zinc-950 transition-[width] duration-300 dark:bg-zinc-50"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

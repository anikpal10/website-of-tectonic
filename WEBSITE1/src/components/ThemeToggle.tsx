import { Moon, Sun } from 'lucide-react'
import type { StudioTheme } from '../hooks/useStudioTheme'
import { cn } from '../utils/classNames'

type ThemeToggleProps = {
  theme: StudioTheme
  onChangeTheme: (next: StudioTheme) => void
  className?: string
}

export function ThemeToggle({ theme, onChangeTheme, className }: ThemeToggleProps) {
  return (
    <div
      role="group"
      aria-label="Theme switcher"
      className={cn(
        'inline-flex items-center rounded-full border border-zinc-200 bg-zinc-100 p-0.5 dark:border-zinc-800 dark:bg-zinc-900',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onChangeTheme('light')}
        aria-pressed={theme === 'light'}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors',
          theme === 'light'
            ? 'bg-white text-zinc-950 shadow-xs'
            : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100',
        )}
      >
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Light</span>
      </button>

      <button
        type="button"
        onClick={() => onChangeTheme('dark')}
        aria-pressed={theme === 'dark'}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors',
          theme === 'dark'
            ? 'bg-zinc-800 text-zinc-50 shadow-xs'
            : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100',
        )}
      >
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Dark</span>
      </button>
    </div>
  )
}

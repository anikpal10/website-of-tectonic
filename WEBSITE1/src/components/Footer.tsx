import { API_DOCS_URL, DEPLOYED_PRODUCT_URL } from '../config/siteConfig'
import type { StudioTheme } from '../hooks/useStudioTheme'
import { TectonicLogo } from './TectonicLogo'
import { ThemeToggle } from './ThemeToggle'

type FooterProps = {
  theme: StudioTheme
  onChangeTheme: (next: StudioTheme) => void
}

export function Footer({ theme, onChangeTheme }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200 bg-white text-zinc-950 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-50">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div>
          <a href="#top" aria-label="Back to top">
            <TectonicLogo size="md" />
          </a>
          <p className="mt-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            From Natural Language to Governed Multi-Agent Systems — In One Turn.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <nav
            aria-label="Footer Links"
            className="flex flex-wrap gap-6 font-mono text-xs text-zinc-600 dark:text-zinc-400"
          >
            <a
              href={API_DOCS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-950 dark:hover:text-zinc-50"
            >
              Docs
            </a>
            <a href="#explore-ending" className="hover:text-zinc-950 dark:hover:text-zinc-50">
              Blueprint Library
            </a>
            <a href="#features-benefits" className="hover:text-zinc-950 dark:hover:text-zinc-50">
              Security &amp; Audit
            </a>
            <a
              href={DEPLOYED_PRODUCT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-zinc-950 hover:underline dark:text-zinc-50"
            >
              Studio
            </a>
          </nav>

          <ThemeToggle theme={theme} onChangeTheme={onChangeTheme} />
        </div>
      </div>
    </footer>
  )
}

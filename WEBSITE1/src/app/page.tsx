'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { BentoPlatformSection } from '../components/BentoPlatformSection'
import { BottomCtaAndFooter } from '../components/BottomCtaAndFooter'
import { ComparisonTableSection } from '../components/ComparisonTableSection'
import { DeploymentSection } from '../components/DeploymentSection'
import { FaqSection } from '../components/FaqSection'
import { HeroShowcase, type StudioTabId } from '../components/HeroShowcase'
import { Navbar } from '../components/Navbar'
import { PricingSection } from '../components/PricingSection'
import { StudioModal, type StudioModalMode } from '../components/StudioModal'
import { WorkflowStepsSection } from '../components/WorkflowStepsSection'
import { Workspace3DSection } from '../components/Workspace3DSection'

const THEME_STORAGE_KEY = 'tectonic-theme'
const THEME_EVENT = 'tectonic-theme-change'

function readStoredTheme(): 'light' | 'dark' {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    return saved === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

function subscribeTheme(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_STORAGE_KEY) callback()
  }
  window.addEventListener('storage', onStorage)
  window.addEventListener(THEME_EVENT, callback)
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(THEME_EVENT, callback)
  }
}

export default function TectonicLandingPage() {
  const theme = useSyncExternalStore(subscribeTheme, readStoredTheme, () => 'light' as const)
  const [activeStudioTab, setActiveStudioTab] = useState<StudioTabId>('office')
  const [modalMode, setModalMode] = useState<StudioModalMode>(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', next)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Ignore storage restrictions
    }
    window.dispatchEvent(new Event(THEME_EVENT))
  }

  const jumpToStudioTab = (tab: StudioTabId) => {
    setActiveStudioTab(tab)
    const el = document.getElementById('platform')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <div className="min-h-screen text-[var(--tectonic-text)]">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onLaunchStudio={() => setModalMode('studio')}
      />

      <main>
        <HeroShowcase
          theme={theme}
          activeStudioTab={activeStudioTab}
          onChangeStudioTab={setActiveStudioTab}
          onStartBuilding={() => setModalMode('studio')}
          onLaunchSandbox={() => jumpToStudioTab('sandbox')}
        />

        <Workspace3DSection
          theme={theme}
          onOpenBlueprintModal={() => setModalMode('blueprint')}
        />

        <WorkflowStepsSection />

        <BentoPlatformSection />

        <DeploymentSection />

        <ComparisonTableSection />

        <PricingSection onSelectPlan={() => setModalMode('studio')} />

        <FaqSection />

        <BottomCtaAndFooter onLaunchStudio={() => setModalMode('studio')} />
      </main>

      <StudioModal
        theme={theme}
        mode={modalMode}
        onClose={() => setModalMode(null)}
        onJumpToSandbox={() => jumpToStudioTab('sandbox')}
      />
    </div>
  )
}

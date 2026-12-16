'use client'

import { useEffect, useState } from 'react'
import { BentoPlatformSection } from '../components/BentoPlatformSection'
import { BottomCtaAndFooter } from '../components/BottomCtaAndFooter'
import { ComparisonTableSection } from '../components/ComparisonTableSection'
import { DeploymentSection } from '../components/DeploymentSection'
import { FaqSection } from '../components/FaqSection'
import { HeroShowcase, type StudioTabId } from '../components/HeroShowcase'
import { MetricsStrip } from '../components/MetricsStrip'
import { Navbar } from '../components/Navbar'
import { PricingSection } from '../components/PricingSection'
import { StudioModal, type StudioModalMode } from '../components/StudioModal'
import { WorkflowStepsSection } from '../components/WorkflowStepsSection'
import { Workspace3DSection } from '../components/Workspace3DSection'

export default function TectonicLandingPage() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [activeStudioTab, setActiveStudioTab] = useState<StudioTabId>('office')
  const [modalMode, setModalMode] = useState<StudioModalMode>(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const jumpToStudioTab = (tab: StudioTabId) => {
    setActiveStudioTab(tab)
    const el = document.getElementById('platform')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <div className="min-h-screen bg-[var(--tectonic-bg)] text-[var(--tectonic-text)]">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onLaunchStudio={() => setModalMode('studio')}
      />

      <main>
        <HeroShowcase
          activeStudioTab={activeStudioTab}
          onChangeStudioTab={setActiveStudioTab}
          onStartBuilding={() => setModalMode('studio')}
          onLaunchSandbox={() => jumpToStudioTab('sandbox')}
        />

        <MetricsStrip />

        <Workspace3DSection onOpenBlueprintModal={() => setModalMode('blueprint')} />

        <WorkflowStepsSection />

        <BentoPlatformSection />

        <DeploymentSection />

        <ComparisonTableSection />

        <PricingSection onSelectPlan={() => setModalMode('studio')} />

        <FaqSection />

        <BottomCtaAndFooter onLaunchStudio={() => setModalMode('studio')} />
      </main>

      <StudioModal
        mode={modalMode}
        onClose={() => setModalMode(null)}
        onJumpToSandbox={() => jumpToStudioTab('sandbox')}
      />
    </div>
  )
}

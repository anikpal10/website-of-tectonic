'use client'

import { useRef, useState } from 'react'
import { AuthStudioModal } from '../components/AuthStudioModal'
import { FooterCompareSection } from '../components/FooterCompareSection'
import { HeroLaunchpad } from '../components/HeroLaunchpad'
import {
  LivingOfficeTour,
  type LivingOfficeTourHandle,
} from '../components/LivingOfficeTour'
import { Navbar } from '../components/Navbar'
import {
  PlatformHorizontalDeck,
  type PlatformDeckHandle,
  type RouteModeChoice,
} from '../components/PlatformHorizontalDeck'
import { SpecialistAgentsSection } from '../components/SpecialistAgentsSection'
import { MODEL_CATALOG } from '../data/tectonicData'
import { useLenisGsapSync } from '../hooks/useLenisGsapSync'

export default function TectonicShowcasePage() {
  useLenisGsapSync()

  const [autopilot, setAutopilot] = useState(true)
  const [routeMode, setRouteMode] = useState<RouteModeChoice>('tectonic-chosen')
  const [selectedModelId, setSelectedModelId] = useState('gemini-4-argon')
  const [autoTourActive, setAutoTourActive] = useState(false)
  const [inspectedSlug, setInspectedSlug] = useState<string | null>(null)
  const [modalMode, setModalMode] = useState<'signin' | 'studio' | null>(null)

  const platformDeckRef = useRef<PlatformDeckHandle | null>(null)
  const livingOfficeRef = useRef<LivingOfficeTourHandle | null>(null)

  const selectedModel = MODEL_CATALOG.find((m) => m.id === selectedModelId) ?? MODEL_CATALOG[1]
  const activeRouteLabel =
    routeMode === 'tectonic-chosen'
      ? 'Auto-route'
      : routeMode === 'tectonic-default'
        ? 'Gemini 4 Hydrogen'
        : selectedModel.name

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="relative min-h-screen bg-[#ECEAE4] text-[#0B1120]">
      {/* Persistent Fixed Viewport Tectonic 3D Office Background Across All Sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      >
        <img
          src="/images/tectonic-office-clean-light.webp"
          alt=""
          className="h-full w-full scale-[1.03] object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-[#F8FAFC]/45 backdrop-blur-[1px]" />
      </div>

      <Navbar
        onOpenSignIn={() => setModalMode('signin')}
        onOpenStudio={() => setModalMode('studio')}
        onSelectPlatformSlide={(idx) => platformDeckRef.current?.scrollToSlide(idx)}
      />

      <main className="relative z-10">
        <HeroLaunchpad
          autopilot={autopilot}
          activeRouteLabel={activeRouteLabel}
          onToggleAutopilot={setAutopilot}
          onOpenModelSelector={() => platformDeckRef.current?.scrollToSlide(2)}
        />

        <LivingOfficeTour
          tourRef={livingOfficeRef}
          autoTourActive={autoTourActive}
          onSetAutoTour={setAutoTourActive}
        />

        {/* Pinned Horizontal Side-by-Side Platform Deck: Topology + Human Loop + Model Choosing + Projects + Pricing */}
        <PlatformHorizontalDeck
          deckRef={platformDeckRef}
          routeMode={routeMode}
          selectedModelId={selectedModelId}
          inspectedSlug={inspectedSlug}
          onChangeRouteMode={setRouteMode}
          onSelectModel={setSelectedModelId}
          onInspectSlug={setInspectedSlug}
          onOpenStudio={() => setModalMode('studio')}
        />

        {/* Seven Specialist Autonomous Agents After Side-by-Side Scrolling */}
        <SpecialistAgentsSection
          onSelectAgentChapter={(idx) => livingOfficeRef.current?.jumpToChapter(idx)}
          onInspectStudio={() => scrollToSection('living-office')}
        />

        <FooterCompareSection
          onSelectPlatformSlide={(idx) => platformDeckRef.current?.scrollToSlide(idx)}
        />
      </main>

      <AuthStudioModal
        mode={modalMode}
        onClose={() => setModalMode(null)}
        onJumpToLaunchpad={() => scrollToSection('launchpad')}
      />
    </div>
  )
}

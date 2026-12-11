import { useCallback, useEffect, useState } from 'react'
import { MotionConfig, useReducedMotion } from 'framer-motion'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { SCENARIO_SEQUENCE } from './data/campusTourData'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useStudioTheme } from './hooks/useStudioTheme'
import { EndingSection } from './sections/EndingSection'
import { FeaturesBenefitsSection } from './sections/FeaturesBenefitsSection'
import { HeroSection } from './sections/HeroSection'
import { InsideTectonicSection } from './sections/InsideTectonicSection'
import { PinnedTourSection } from './sections/PinnedTourSection'
import { VerticalStorySection } from './sections/VerticalStorySection'

export function App() {
  useSmoothScroll()
  const { theme, setTheme } = useStudioTheme()
  const prefersReducedMotion = Boolean(useReducedMotion())

  const [isMobile, setIsMobile] = useState(false)
  const [scenarioStepIndex, setScenarioStepIndex] = useState<number | null>(null)
  const [isScenarioPlaying, setIsScenarioPlaying] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    if (!isScenarioPlaying) return
    const current = scenarioStepIndex ?? -1
    if (current >= SCENARIO_SEQUENCE.length - 1) {
      const stopTimer = window.setTimeout(() => setIsScenarioPlaying(false), 0)
      return () => window.clearTimeout(stopTimer)
    }
    const stepTimer = window.setTimeout(() => {
      setScenarioStepIndex(current + 1)
    }, 1350)
    return () => window.clearTimeout(stepTimer)
  }, [isScenarioPlaying, scenarioStepIndex])

  const startScenario = useCallback(() => {
    setScenarioStepIndex(0)
    setIsScenarioPlaying(true)
  }, [])

  const stopScenario = useCallback(() => {
    setIsScenarioPlaying(false)
    setScenarioStepIndex(null)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-zinc-50 text-zinc-950 transition-colors duration-200 dark:bg-[#09090B] dark:text-zinc-50">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar theme={theme} onChangeTheme={setTheme} />

        <main id="main-content">
          <HeroSection
            theme={theme}
            reducedMotion={prefersReducedMotion}
            isMobile={isMobile}
            onStartScenario={startScenario}
          />

          <PinnedTourSection
            theme={theme}
            scenarioStepIndex={scenarioStepIndex}
            isScenarioPlaying={isScenarioPlaying}
            onPlayScenario={startScenario}
            onStopScenario={stopScenario}
            reducedMotion={prefersReducedMotion}
            isMobile={isMobile}
          />

          <InsideTectonicSection reducedMotion={prefersReducedMotion} />

          <VerticalStorySection
            scenarioStepIndex={scenarioStepIndex}
            onTriggerScenario={startScenario}
          />

          <FeaturesBenefitsSection reducedMotion={prefersReducedMotion} />

          <EndingSection />
        </main>

        <Footer theme={theme} onChangeTheme={setTheme} />
      </div>
    </MotionConfig>
  )
}

export default App

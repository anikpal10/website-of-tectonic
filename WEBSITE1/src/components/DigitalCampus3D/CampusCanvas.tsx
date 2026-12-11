import { type ComponentRef, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import * as THREE from 'three'
import { TOUR_MODULES, type CampusZoneId } from '../../data/campusTourData'
import type { StudioTheme } from '../../hooks/useStudioTheme'
import { CourierTraffic } from './CourierTraffic'
import { FloatingPlatforms } from './FloatingPlatforms'
import { GlassCenterOffice } from './GlassCenterOffice'

export type CampusCameraRequest = {
  nonce: number
  zone: CampusZoneId
}

type CampusCanvasProps = {
  theme: StudioTheme
  activeZone: CampusZoneId
  hoveredZone: CampusZoneId | null
  cameraRequest: CampusCameraRequest
  scenarioCourierMode: 'delegation' | 'module' | null
  hasErrorState: boolean
  showLabels: boolean
  reducedMotion: boolean
  isMobile: boolean
  onHover: (id: CampusZoneId | null) => void
  onSelect: (id: CampusZoneId) => void
  onReady: () => void
}

const OVERVIEW_CAMERA = new THREE.Vector3(15.2, 12.2, 15.8)
const OVERVIEW_TARGET = new THREE.Vector3(0, 0.5, 0)

function CampusCameraController({
  cameraRequest,
  reducedMotion,
}: {
  cameraRequest: CampusCameraRequest
  reducedMotion: boolean
}) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls> | null>(null)
  const { camera } = useThree()
  const desiredPos = useRef(OVERVIEW_CAMERA.clone())
  const desiredTarget = useRef(OVERVIEW_TARGET.clone())
  const animating = useRef(false)
  const lastNonce = useRef(-1)

  const zoneMap = useMemo(() => new Map(TOUR_MODULES.map((m) => [m.id, m])), [])

  useEffect(() => {
    if (cameraRequest.nonce === lastNonce.current) return
    lastNonce.current = cameraRequest.nonce

    if (cameraRequest.zone === 'center') {
      desiredPos.current.copy(OVERVIEW_CAMERA)
      desiredTarget.current.copy(OVERVIEW_TARGET)
      animating.current = true
      return
    }

    const found = zoneMap.get(cameraRequest.zone)
    if (found) {
      desiredPos.current.set(...found.cameraPos)
      desiredTarget.current.set(...found.cameraTarget)
      animating.current = true
    }
  }, [cameraRequest, zoneMap])

  useFrame((_, delta) => {
    const controls = controlsRef.current
    if (!controls) return

    if (animating.current) {
      const rate = reducedMotion ? 1 : 4.2
      camera.position.lerp(desiredPos.current, 1 - Math.exp(-rate * delta))
      controls.target.lerp(desiredTarget.current, 1 - Math.exp(-rate * delta))

      if (
        camera.position.distanceTo(desiredPos.current) < 0.08 &&
        controls.target.distanceTo(desiredTarget.current) < 0.08
      ) {
        animating.current = false
      }
    }

    controls.update()
  })

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      enablePan
      panSpeed={0.6}
      minDistance={7}
      maxDistance={28}
      minPolarAngle={0.32}
      maxPolarAngle={Math.PI / 2.25}
      onStart={() => {
        animating.current = false
      }}
    />
  )
}

export default function CampusCanvas({
  theme,
  activeZone,
  hoveredZone,
  cameraRequest,
  scenarioCourierMode,
  hasErrorState,
  showLabels,
  reducedMotion,
  isMobile,
  onHover,
  onSelect,
  onReady,
}: CampusCanvasProps) {
  const [mounted, setMounted] = useState(false)
  const isDark = theme === 'dark'
  const bgHex = isDark ? '#09090B' : '#FAFAFA'
  const gridMainHex = isDark ? '#3F3F46' : '#D4D4D8'
  const gridSubHex = isDark ? '#18181B' : '#E4E4E7'

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setMounted(true)
      onReady()
    }, 220)
    return () => window.clearTimeout(timer)
  }, [onReady])

  return (
    <Canvas
      shadows
      dpr={isMobile ? [1, 1.35] : [1, 1.75]}
      camera={{ position: [15.2, 12.2, 15.8], fov: 32, near: 0.1, far: 100 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <color attach="background" args={[bgHex]} />
      <fog attach="fog" args={[bgHex, 24, 48]} />

      <ambientLight intensity={isDark ? 0.55 : 0.9} color="#FFFFFF" />
      <directionalLight
        position={[11, 16, 9]}
        intensity={isDark ? 1.45 : 1.7}
        color="#FFFFFF"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
      />

      {/* Floor plane & subtle monochrome grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, 0]} receiveShadow>
        <planeGeometry args={[64, 64]} />
        <meshStandardMaterial color={bgHex} roughness={0.95} />
      </mesh>
      <gridHelper args={[38, 38, gridMainHex, gridSubHex]} position={[0, -0.3, 0]} />

      <GlassCenterOffice
        theme={theme}
        isActive={activeZone === 'center'}
        isHovered={hoveredZone === 'center'}
        showLabels={showLabels}
        reducedMotion={reducedMotion}
        onHover={onHover}
        onSelect={onSelect}
      />

      <FloatingPlatforms
        theme={theme}
        activeZone={activeZone}
        hoveredZone={hoveredZone}
        hasErrorState={hasErrorState}
        showLabels={showLabels}
        reducedMotion={reducedMotion}
        onHover={onHover}
        onSelect={(id) => onSelect(id)}
      />

      <CourierTraffic
        theme={theme}
        activeZone={activeZone}
        scenarioCourierMode={scenarioCourierMode}
        hasErrorState={hasErrorState}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
      />

      <CampusCameraController cameraRequest={cameraRequest} reducedMotion={reducedMotion} />

      {mounted && isDark ? (
        <EffectComposer multisampling={0}>
          <Bloom
            mipmapBlur
            luminanceThreshold={0.85}
            luminanceSmoothing={0.25}
            intensity={0.35}
          />
        </EffectComposer>
      ) : null}
    </Canvas>
  )
}

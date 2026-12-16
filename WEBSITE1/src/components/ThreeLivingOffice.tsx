'use client'

import { Component, type ReactNode, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { LIVING_OFFICE_CHAPTERS } from '../data/tectonicData'

type ThreeLivingOfficeProps = {
  activeIdx: number
  scrollProgressRef: React.RefObject<number>
  orbit360: boolean
  labelsMode: 'active' | 'all'
  hasErrorPulse: boolean
  darkMode?: boolean
  onSelectStation: (idx: number) => void
  fallback2D: ReactNode
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

function CourierPacket({
  from,
  to,
  color,
  speed = 0.65,
  offset = 0,
}: {
  from: readonly [number, number, number]
  to: readonly [number, number, number]
  color: string
  speed?: number
  offset?: number
}) {
  const ref = useRef<THREE.Mesh>(null)
  const startVec = useMemo(() => new THREE.Vector3(from[0], 0.28, from[2]), [from])
  const endVec = useMemo(() => new THREE.Vector3(to[0], 0.28, to[2]), [to])

  useFrame(({ clock }) => {
    const mesh = ref.current
    if (!mesh) return
    const t = (clock.getElapsedTime() * speed + offset) % 1
    mesh.position.lerpVectors(startVec, endVec, t)
    mesh.rotation.y += 0.05
  })

  return (
    <mesh ref={ref}>
      <boxGeometry args={[0.22, 0.22, 0.22]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.1} />
    </mesh>
  )
}

function ActiveBlinkBeacon({
  color,
  innerRadius = 0.65,
  outerRadius = 0.85,
  height = 1.65,
}: {
  color: string
  innerRadius?: number
  outerRadius?: number
  height?: number
}) {
  const ringRef = useRef<THREE.Mesh>(null)
  const ringMatRef = useRef<THREE.MeshBasicMaterial>(null)
  const orbRef = useRef<THREE.Mesh>(null)
  const orbMatRef = useRef<THREE.MeshStandardMaterial>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    // Snappy double-beat blink so active station stands out immediately on scroll
    const pulse = 0.5 + 0.5 * Math.sin(t * 7.2)
    const scale = 1 + pulse * 0.24

    if (ringRef.current) {
      ringRef.current.scale.set(scale, scale, 1)
    }
    if (ringMatRef.current) {
      ringMatRef.current.opacity = 0.28 + pulse * 0.72
    }
    if (orbRef.current) {
      orbRef.current.position.y = height + pulse * 0.22
      const s = 0.82 + pulse * 0.48
      orbRef.current.scale.set(s, s, s)
    }
    if (orbMatRef.current) {
      orbMatRef.current.emissiveIntensity = 0.45 + pulse * 1.75
    }
  })

  return (
    <group>
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[innerRadius, outerRadius, 40]} />
        <meshBasicMaterial
          ref={ringMatRef}
          color={color}
          transparent
          opacity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={orbRef} position={[0, height, 0]}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          ref={orbMatRef}
          color={color}
          emissive={color}
          emissiveIntensity={1.5}
        />
      </mesh>
      <pointLight position={[0, height, 0]} color={color} intensity={2.2} distance={4.5} />
    </group>
  )
}

function SkyBridge({
  from,
  to,
  active,
}: {
  from: readonly [number, number, number]
  to: readonly [number, number, number]
  active: boolean
}) {
  const { mid, length, rotY } = useMemo(() => {
    const dx = to[0] - from[0]
    const dz = to[2] - from[2]
    return {
      mid: [(from[0] + to[0]) / 2, 0.08, (from[2] + to[2]) / 2] as [number, number, number],
      length: Math.sqrt(dx * dx + dz * dz),
      rotY: -Math.atan2(dz, dx),
    }
  }, [from, to])

  return (
    <group position={mid} rotation={[0, rotY, 0]}>
      <mesh receiveShadow>
        <boxGeometry args={[length, 0.08, 0.68]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <mesh position={[0, 0.14, 0.32]}>
        <boxGeometry args={[length, 0.18, 0.04]} />
        <meshPhysicalMaterial
          color={active ? '#34D399' : '#64748B'}
          transparent
          opacity={active ? 0.78 : 0.4}
        />
      </mesh>
      <mesh position={[0, 0.14, -0.32]}>
        <boxGeometry args={[length, 0.18, 0.04]} />
        <meshPhysicalMaterial
          color={active ? '#34D399' : '#64748B'}
          transparent
          opacity={active ? 0.78 : 0.4}
        />
      </mesh>
    </group>
  )
}

function CentralOpenOffice({
  activeIdx,
  labelsMode,
  onSelectStation,
}: {
  activeIdx: number
  labelsMode: 'active' | 'all'
  onSelectStation: (idx: number) => void
}) {
  const isRouterActive = activeIdx === 0
  const isReqActive = activeIdx === 1

  const routerScreenMat = useRef<THREE.MeshStandardMaterial>(null)
  const reqScreenMat = useRef<THREE.MeshStandardMaterial>(null)

  useFrame(({ clock }) => {
    const pulse = 0.5 + 0.5 * Math.sin(clock.getElapsedTime() * 7.2)
    if (routerScreenMat.current) {
      routerScreenMat.current.emissiveIntensity = isRouterActive ? 0.5 + pulse * 1.5 : 0.22
    }
    if (reqScreenMat.current) {
      reqScreenMat.current.emissiveIntensity = isReqActive ? 0.5 + pulse * 1.5 : 0.18
    }
  })

  return (
    <group>
      {/* Main Warm Stone/Beige Central Office Floor */}
      <mesh receiveShadow position={[-0.2, 0.06, 0.3]}>
        <boxGeometry args={[6.4, 0.12, 4.8]} />
        <meshStandardMaterial color="#E7DFD3" roughness={0.65} />
      </mesh>

      {/* Architectural Walls + Slate Portals */}
      <mesh castShadow receiveShadow position={[-0.2, 0.72, -2.05]}>
        <boxGeometry args={[6.4, 1.25, 0.12]} />
        <meshStandardMaterial color="#CBD5E1" />
      </mesh>
      <mesh castShadow receiveShadow position={[-3.35, 0.72, 0.3]}>
        <boxGeometry args={[0.12, 1.25, 4.8]} />
        <meshStandardMaterial color="#CBD5E1" />
      </mesh>
      {/* Doorway Portal to Guardrails */}
      <mesh position={[-0.8, 0.68, -2.02]}>
        <boxGeometry args={[0.85, 1.05, 0.18]} />
        <meshStandardMaterial color="#151B20" />
      </mesh>
      {/* Doorway Portal to Process Studio */}
      <mesh position={[2.95, 0.68, -0.4]}>
        <boxGeometry args={[0.18, 1.05, 0.85]} />
        <meshStandardMaterial color="#151B20" />
      </mesh>

      {/* Glass-Walled Conference Room (Right Half Inside Office) */}
      <mesh position={[1.4, 0.62, 0.85]}>
        <boxGeometry args={[2.1, 1.1, 0.05]} />
        <meshPhysicalMaterial color="#94A3B8" transparent opacity={0.22} />
      </mesh>
      <mesh castShadow position={[1.45, 0.32, 0.25]}>
        <boxGeometry args={[1.15, 0.08, 0.7]} />
        <meshStandardMaterial color="#64748B" />
      </mesh>

      {/* Sage Lounge Sofa & Plants */}
      <mesh castShadow position={[-2.25, 0.28, 1.45]}>
        <boxGeometry args={[1.1, 0.38, 0.5]} />
        <meshStandardMaterial color="#1B2229" />
      </mesh>
      {[
        [-2.8, 2.2],
        [-2.7, -1.5],
        [2.4, 2.1],
      ].map(([px, pz], idx) => (
        <mesh key={idx} castShadow position={[px, 0.34, pz]}>
          <cylinderGeometry args={[0.14, 0.1, 0.35, 10]} />
          <meshStandardMaterial color="#10B981" />
        </mesh>
      ))}

      {/* Desk 1: Smart Router / Alex (Center-Bottom) */}
      <group
        position={[0.4, 0.12, 1.3]}
        onClick={(e) => {
          e.stopPropagation()
          onSelectStation(0)
        }}
      >
        <mesh castShadow position={[0, 0.22, 0]}>
          <boxGeometry args={[0.95, 0.06, 0.55]} />
          <meshStandardMaterial color="#C8A986" />
        </mesh>
        <mesh position={[0, 0.42, -0.1]}>
          <boxGeometry args={[0.48, 0.28, 0.04]} />
          <meshStandardMaterial
            ref={routerScreenMat}
            color="#34D399"
            emissive="#34D399"
            emissiveIntensity={isRouterActive ? 1.0 : 0.22}
          />
        </mesh>
        {isRouterActive ? (
          <ActiveBlinkBeacon color="#34D399" innerRadius={0.6} outerRadius={0.82} height={1.2} />
        ) : null}
        {labelsMode === 'all' || isRouterActive ? (
          <Html position={[0, 1.05, 0]} center style={{ pointerEvents: 'none' }}>
            <div
              className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold shadow-md transition-all ${
                isRouterActive
                  ? 'animate-tectonic-beacon border-[#34D399] bg-[#151B20] text-[#F1F5F9]'
                  : 'border-[#E2E8F0] bg-white/95 text-[#0F172A]'
              }`}
            >
              <span
                className={`mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#34D399] ${
                  isRouterActive ? 'animate-ping' : ''
                }`}
              />
              Alex · Smart Router
            </div>
          </Html>
        ) : null}
      </group>

      {/* Desk 2: Requirements / Liam (Mid-Left Inside Office) */}
      <group
        position={[-1.4, 0.12, -0.4]}
        onClick={(e) => {
          e.stopPropagation()
          onSelectStation(1)
        }}
      >
        <mesh castShadow position={[0, 0.22, 0]}>
          <boxGeometry args={[0.95, 0.06, 0.55]} />
          <meshStandardMaterial color="#C8A986" />
        </mesh>
        <mesh position={[0, 0.42, -0.1]}>
          <boxGeometry args={[0.48, 0.28, 0.04]} />
          <meshStandardMaterial
            ref={reqScreenMat}
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={isReqActive ? 1.0 : 0.2}
          />
        </mesh>
        {isReqActive ? (
          <ActiveBlinkBeacon color="#38BDF8" innerRadius={0.6} outerRadius={0.82} height={1.2} />
        ) : null}
        {labelsMode === 'all' || isReqActive ? (
          <Html position={[0, 1.05, 0]} center style={{ pointerEvents: 'none' }}>
            <div
              className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold shadow-md transition-all ${
                isReqActive
                  ? 'animate-tectonic-beacon border-[#38BDF8] bg-[#151B20] text-[#F1F5F9]'
                  : 'border-[#E2E8F0] bg-white/95 text-[#0F172A]'
              }`}
            >
              <span
                className={`mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#38BDF8] ${
                  isReqActive ? 'animate-ping' : ''
                }`}
              />
              Requirements
            </div>
          </Html>
        ) : null}
      </group>
    </group>
  )
}

function ExternalWing({
  position,
  label,
  accentHex,
  isActive,
  hasErrorPulse,
  labelsMode,
  variant,
  onSelect,
}: {
  position: readonly [number, number, number]
  label: string
  accentHex: string
  isActive: boolean
  hasErrorPulse: boolean
  labelsMode: 'active' | 'all'
  variant: 'content' | 'guardrails' | 'memory' | 'process' | 'tools'
  onSelect: () => void
}) {
  const effColor = isActive && hasErrorPulse ? '#F87171' : accentHex
  const cylRef = useRef<THREE.Mesh>(null)
  const trimMatRef = useRef<THREE.MeshStandardMaterial>(null)
  const wallScreenMatRef = useRef<THREE.MeshStandardMaterial>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (cylRef.current) {
      cylRef.current.rotation.y = t * 0.75
    }
    const pulse = 0.5 + 0.5 * Math.sin(t * 7.2)
    if (trimMatRef.current) {
      trimMatRef.current.emissiveIntensity = isActive ? 0.45 + pulse * 1.4 : 0
    }
    if (wallScreenMatRef.current) {
      wallScreenMatRef.current.emissiveIntensity = isActive ? 0.5 + pulse * 1.5 : 0.22
    }
  })

  return (
    <group
      position={[position[0], 0, position[2]]}
      onClick={(e) => {
        e.stopPropagation()
        onSelect()
      }}
    >
      {/* Wing Slate Platform */}
      <mesh receiveShadow castShadow position={[0, 0.14, 0]}>
        <boxGeometry args={[3.2, 0.28, 2.5]} />
        <meshStandardMaterial color={isActive ? '#F1F5F9' : '#CBD5E1'} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.29, 0]}>
        <boxGeometry args={[3.26, 0.05, 2.56]} />
        <meshStandardMaterial
          ref={trimMatRef}
          color={isActive ? effColor : '#64748B'}
          emissive={isActive ? effColor : '#000000'}
          emissiveIntensity={isActive ? 0.9 : 0}
        />
      </mesh>

      {/* Main Wall Display */}
      <mesh castShadow position={[0, 1.0, -0.98]}>
        <boxGeometry args={[2.1, 1.15, 0.12]} />
        <meshStandardMaterial color="#151B20" />
      </mesh>
      <mesh position={[0, 1.0, -0.9]}>
        <boxGeometry args={[1.9, 0.95, 0.04]} />
        <meshStandardMaterial
          ref={wallScreenMatRef}
          color={effColor}
          emissive={effColor}
          emissiveIntensity={isActive ? 1.1 : 0.22}
        />
      </mesh>

      {/* Wing-Specific Geometry */}
      {variant === 'content' ? (
        <mesh position={[-0.95, 0.85, -0.35]}>
          <boxGeometry args={[0.1, 1.0, 1.2]} />
          <meshStandardMaterial color="#10B981" />
        </mesh>
      ) : null}

      {variant === 'memory' ? (
        <group position={[0, 0.9, 0.1]}>
          <mesh ref={cylRef}>
            <cylinderGeometry args={[0.45, 0.45, 1.15, 24]} />
            <meshPhysicalMaterial
              color="#2DD4BF"
              emissive="#10B981"
              emissiveIntensity={isActive ? 0.95 : 0.4}
              transparent
              opacity={0.58}
            />
          </mesh>
          <mesh castShadow position={[-1.05, -0.1, 0.2]}>
            <boxGeometry args={[0.42, 0.9, 0.8]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          <mesh castShadow position={[1.05, -0.1, 0.2]}>
            <boxGeometry args={[0.42, 0.9, 0.8]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
        </group>
      ) : null}

      {variant === 'tools' ? (
        <group>
          <mesh position={[0, 0.58, 0.15]}>
            <boxGeometry args={[0.55, 0.55, 0.55]} />
            <meshStandardMaterial
              color="#38BDF8"
              emissive="#2DD4BF"
              emissiveIntensity={isActive ? 1.0 : 0.5}
            />
          </mesh>
          {[-0.95, -0.55, 0.55, 0.95].map((sx, idx) => (
            <mesh key={idx} castShadow position={[sx, 0.62, 0.4]}>
              <boxGeometry args={[0.28, 0.72, 0.28]} />
              <meshStandardMaterial color="#334155" />
            </mesh>
          ))}
        </group>
      ) : null}

      {variant === 'guardrails' || variant === 'process' ? (
        <group>
          <mesh castShadow position={[-1.05, 0.65, -0.2]}>
            <boxGeometry args={[0.4, 0.85, 0.5]} />
            <meshStandardMaterial color="#1B2229" />
          </mesh>
          <mesh castShadow position={[1.05, 0.65, -0.2]}>
            <boxGeometry args={[0.4, 0.85, 0.5]} />
            <meshStandardMaterial color="#1B2229" />
          </mesh>
        </group>
      ) : null}

      {isActive ? (
        <ActiveBlinkBeacon color={effColor} innerRadius={1.65} outerRadius={1.86} height={1.82} />
      ) : null}

      {labelsMode === 'all' || isActive ? (
        <Html position={[0, 2.05, 0]} center distanceFactor={12} style={{ pointerEvents: 'none' }}>
          <div
            className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold shadow-md transition-all ${
              isActive
                ? 'animate-tectonic-beacon border-[#34D399] bg-[#151B20] text-[#F1F5F9]'
                : 'border-[#E2E8F0] bg-white/95 text-[#0F172A]'
            }`}
          >
            <span
              className={`mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle ${
                isActive ? 'animate-ping' : ''
              }`}
              style={{ backgroundColor: effColor }}
            />
            {label}
          </div>
        </Html>
      ) : null}
    </group>
  )
}

function OfficeSceneContent({
  activeIdx,
  scrollProgressRef,
  orbit360,
  labelsMode,
  hasErrorPulse,
  darkMode = false,
  onSelectStation,
}: Omit<ThreeLivingOfficeProps, 'fallback2D'>) {
  const controlsRef = useRef<OrbitControlsImpl>(null)
  const { camera } = useThree()
  const manualDraggingRef = useRef(false)
  const lastTrackedProgressRef = useRef(0)
  const autoThetaRef = useRef(0)

  const targetLook = useMemo(() => {
    const ch = LIVING_OFFICE_CHAPTERS[activeIdx] ?? LIVING_OFFICE_CHAPTERS[0]
    return new THREE.Vector3(ch.position3D[0] * 0.45, 0.4, ch.position3D[2] * 0.45)
  }, [activeIdx])

  // Whenever chapter changes (e.g., button click or scroll step), re-enable scroll tracking
  useEffect(() => {
    manualDraggingRef.current = false
  }, [activeIdx])

  useFrame((_, delta) => {
    const controls = controlsRef.current
    if (!controls) return

    const currProgress = scrollProgressRef.current ?? 0
    if (Math.abs(currProgress - lastTrackedProgressRef.current) > 0.0005) {
      manualDraggingRef.current = false
      lastTrackedProgressRef.current = currProgress
    }

    if (orbit360) {
      autoThetaRef.current += delta * 0.42
    }

    // Smooth look-at glide onto the station matching the active description
    controls.target.lerp(targetLook, Math.min(1, delta * 3.8))

    // Scroll-driven orbital rotation around the 3D office
    if (!manualDraggingRef.current) {
      const baseTheta = Math.PI * 0.25
      const scrollTheta = currProgress * Math.PI * 1.65
      const theta = baseTheta + scrollTheta + autoThetaRef.current
      const radius = 15.2
      const desiredY = 8.4 + Math.sin(currProgress * Math.PI * 2) * 1.1
      const desiredPos = new THREE.Vector3(
        controls.target.x + Math.cos(theta) * radius,
        desiredY,
        controls.target.z + Math.sin(theta) * radius,
      )
      camera.position.lerp(desiredPos, Math.min(1, delta * 3.6))
    }

    controls.update()
  })

  const wings = [
    { idx: 6, variant: 'content' as const, bridgeFrom: [-3.3, 0, -1.2] as const },
    { idx: 4, variant: 'guardrails' as const, bridgeFrom: [-0.8, 0, -2.0] as const },
    { idx: 3, variant: 'memory' as const, bridgeFrom: [1.8, 0, -2.0] as const },
    { idx: 2, variant: 'process' as const, bridgeFrom: [2.9, 0, -0.4] as const },
    { idx: 5, variant: 'tools' as const, bridgeFrom: [2.5, 0, 2.2] as const },
  ] as const

  return (
    <>
      <color attach="background" args={[darkMode ? '#0E1215' : '#F8FAFC']} />
      <ambientLight intensity={darkMode ? 0.95 : 1.25} />
      <directionalLight
        castShadow
        position={[11, 16, 11]}
        intensity={darkMode ? 1.15 : 1.35}
        color={darkMode ? '#F1F5F9' : '#FFFFFF'}
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight
        position={[-8, 6, -6]}
        intensity={darkMode ? 0.85 : 0.48}
        color={darkMode ? '#2DD4BF' : '#2563EB'}
      />

      <gridHelper
        args={[28, 28, darkMode ? '#334155' : '#CBD5E1', darkMode ? '#1B2229' : '#E2E8F0']}
        position={[0, 0, 0]}
      />

      <CentralOpenOffice
        activeIdx={activeIdx}
        labelsMode={labelsMode}
        onSelectStation={onSelectStation}
      />

      {wings.map((w) => {
        const ch = LIVING_OFFICE_CHAPTERS[w.idx]
        const isCurrent = activeIdx === w.idx
        return (
          <group key={ch.id}>
            <SkyBridge from={w.bridgeFrom} to={ch.position3D} active={isCurrent} />
            <ExternalWing
              position={ch.position3D}
              label={ch.shortLabel.replace('● ', '')}
              accentHex={ch.accentHex}
              isActive={isCurrent}
              hasErrorPulse={hasErrorPulse}
              labelsMode={labelsMode}
              variant={w.variant}
              onSelect={() => onSelectStation(w.idx)}
            />
            <CourierPacket
              from={[0.4, 0, 1.3]}
              to={ch.position3D}
              color={isCurrent ? '#34D399' : '#2563EB'}
              speed={isCurrent ? 1.05 : 0.35}
              offset={w.idx * 0.12}
            />
          </group>
        )
      })}

      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        minPolarAngle={0.45}
        maxPolarAngle={1.22}
        onStart={() => {
          manualDraggingRef.current = true
        }}
      />
    </>
  )
}

export default function ThreeLivingOffice({
  activeIdx,
  scrollProgressRef,
  orbit360,
  labelsMode,
  hasErrorPulse,
  darkMode = false,
  onSelectStation,
  fallback2D,
}: ThreeLivingOfficeProps) {
  return (
    <CanvasErrorBoundary fallback={fallback2D}>
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [11.2, 8.8, 11.2], fov: 35 }}
        className="h-full w-full"
      >
        <OfficeSceneContent
          activeIdx={activeIdx}
          scrollProgressRef={scrollProgressRef}
          orbit360={orbit360}
          labelsMode={labelsMode}
          hasErrorPulse={hasErrorPulse}
          darkMode={darkMode}
          onSelectStation={onSelectStation}
        />
      </Canvas>
    </CanvasErrorBoundary>
  )
}

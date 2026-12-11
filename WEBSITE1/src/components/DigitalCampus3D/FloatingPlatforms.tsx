import { useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { TOUR_MODULES, type CampusZoneId, type TourSlideModule } from '../../data/campusTourData'
import type { StudioTheme } from '../../hooks/useStudioTheme'

type FloatingPlatformsProps = {
  theme: StudioTheme
  activeZone: CampusZoneId
  hoveredZone: CampusZoneId | null
  hasErrorState: boolean
  showLabels: boolean
  reducedMotion: boolean
  onHover: (id: CampusZoneId | null) => void
  onSelect: (id: Exclude<CampusZoneId, 'center'>) => void
}

function StationHardware({
  id,
  theme,
  reducedMotion,
}: {
  id: TourSlideModule['id']
  theme: StudioTheme
  reducedMotion: boolean
}) {
  const coreSpinRef = useRef<THREE.Mesh | null>(null)
  const isDark = theme === 'dark'
  const rackColor = isDark ? '#18181B' : '#27272A'
  const deckColor = isDark ? '#27272A' : '#3F3F46'
  const coreLight = isDark ? '#FAFAFA' : '#18181B'

  useFrame((state) => {
    if (!coreSpinRef.current || reducedMotion) return
    coreSpinRef.current.rotation.y = state.clock.getElapsedTime() * 0.55
  })

  switch (id) {
    case 'router':
      return (
        <group>
          <mesh position={[0, 0.25, 0.3]} castShadow>
            <boxGeometry args={[1.3, 0.24, 0.52]} />
            <meshStandardMaterial color={deckColor} />
          </mesh>
          <mesh ref={coreSpinRef} position={[0, 0.65, 0.15]}>
            <cylinderGeometry args={[0.35, 0.35, 0.6, 12]} />
            <meshStandardMaterial
              color={coreLight}
              transparent
              opacity={0.78}
              emissive={isDark ? '#A1A1AA' : '#000000'}
              emissiveIntensity={0.35}
            />
          </mesh>
        </group>
      )

    case 'discovery':
      return (
        <group>
          <mesh position={[-0.25, 0.3, 0.28]} castShadow>
            <boxGeometry args={[1.15, 0.26, 0.5]} />
            <meshStandardMaterial color={deckColor} />
          </mesh>
          <mesh position={[0.72, 0.65, 0.1]} castShadow>
            <boxGeometry args={[0.42, 0.95, 0.42]} />
            <meshStandardMaterial color={rackColor} />
          </mesh>
        </group>
      )

    case 'memory':
      return (
        <group>
          {/* Central Holographic Knowledge Cylinder (Memory Infrastructure) */}
          <mesh position={[0, 0.18, 0.12]}>
            <cylinderGeometry args={[0.78, 0.85, 0.12, 24]} />
            <meshStandardMaterial color={deckColor} />
          </mesh>
          <mesh ref={coreSpinRef} position={[0, 0.72, 0.12]}>
            <cylinderGeometry args={[0.46, 0.46, 0.96, 24]} />
            <meshPhysicalMaterial
              color={isDark ? '#F4F4F5' : '#27272A'}
              transparent
              opacity={0.38}
              roughness={0.15}
            />
          </mesh>
          {/* Symmetrical Server Racks around Central Cylinder */}
          {[-0.95, 0.95].map((rx, i) => (
            <group key={i} position={[rx, 0.52, -0.05]}>
              <mesh castShadow>
                <boxGeometry args={[0.44, 0.9, 0.72]} />
                <meshStandardMaterial color={rackColor} />
              </mesh>
              <mesh position={[0, 0, 0.37]}>
                <boxGeometry args={[0.24, 0.65, 0.02]} />
                <meshStandardMaterial color={coreLight} />
              </mesh>
            </group>
          ))}
        </group>
      )

    case 'process':
      return (
        <group>
          {/* Twin Rack Stack + Curved Operator Desk matching Auditability Platform */}
          <mesh position={[-0.45, 0.28, 0.35]} castShadow>
            <boxGeometry args={[1.15, 0.26, 0.48]} />
            <meshStandardMaterial color={deckColor} />
          </mesh>
          {[0.65, 1.05].map((rx, i) => (
            <mesh key={i} position={[rx, 0.58, 0.15]} castShadow>
              <boxGeometry args={[0.32, 0.96, 0.48]} />
              <meshStandardMaterial color={rackColor} />
            </mesh>
          ))}
        </group>
      )

    case 'tools':
      return (
        <group>
          {/* Central Elevated Luminous Core Cube inside Open Frame + Dual Server Bank Arrays */}
          <mesh position={[0, 0.58, 0.05]} ref={coreSpinRef} castShadow>
            <boxGeometry args={[0.56, 0.56, 0.56]} />
            <meshStandardMaterial
              color={isDark ? '#FAFAFA' : '#18181B'}
              emissive={isDark ? '#E4E4E7' : '#000000'}
              emissiveIntensity={isDark ? 0.65 : 0.1}
            />
          </mesh>
          {[-0.88, -0.5, 0.5, 0.88].map((bx, i) => (
            <mesh key={i} position={[bx, 0.45, 0.45]} castShadow>
              <boxGeometry args={[0.26, 0.68, 0.42]} />
              <meshStandardMaterial color={rackColor} />
            </mesh>
          ))}
          {[-0.65, 0.65].map((rx, i) => (
            <mesh key={`rear-${i}`} position={[rx, 0.65, -0.35]} castShadow>
              <boxGeometry args={[0.36, 1.05, 0.38]} />
              <meshStandardMaterial color={rackColor} />
            </mesh>
          ))}
        </group>
      )

    default:
      return (
        <group>
          <mesh position={[0, 0.3, 0.2]} castShadow>
            <boxGeometry args={[1.35, 0.32, 0.52]} />
            <meshStandardMaterial color={deckColor} />
          </mesh>
          <mesh ref={coreSpinRef} position={[0, 0.72, 0.15]} castShadow>
            <octahedronGeometry args={[0.36, 0]} />
            <meshStandardMaterial color={coreLight} />
          </mesh>
        </group>
      )
  }
}

function PlatformIsland({
  module,
  theme,
  isSelected,
  isHovered,
  hasError,
  showLabels,
  reducedMotion,
  phaseOffset,
  onHover,
  onSelect,
}: {
  module: TourSlideModule
  theme: StudioTheme
  isSelected: boolean
  isHovered: boolean
  hasError: boolean
  showLabels: boolean
  reducedMotion: boolean
  phaseOffset: number
  onHover: (id: CampusZoneId | null) => void
  onSelect: (id: Exclude<CampusZoneId, 'center'>) => void
}) {
  const groupRef = useRef<THREE.Group | null>(null)
  const pulseRef = useRef<THREE.Mesh | null>(null)
  const isDark = theme === 'dark'

  const slabColor = isDark ? '#18181B' : '#FFFFFF'
  const trimColor = isSelected
    ? isDark
      ? '#FAFAFA'
      : '#09090B'
    : isHovered
      ? '#71717A'
      : isDark
        ? '#3F3F46'
        : '#D4D4D8'

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (groupRef.current) {
      const floatY = reducedMotion ? 0 : Math.sin(t * 1.05 + phaseOffset) * 0.06
      const liftY = isSelected ? 0.14 : isHovered ? 0.08 : 0
      groupRef.current.position.y = module.position[1] + floatY + liftY
    }
    if (pulseRef.current && isSelected) {
      const s = reducedMotion ? 1.04 : 1 + Math.sin(t * 3.0) * 0.06
      pulseRef.current.scale.set(s, s, 1)
    }
  })

  return (
    <group
      ref={groupRef}
      position={module.position}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation()
        onHover(module.id)
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation()
        onHover(null)
        document.body.style.cursor = 'auto'
      }}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation()
        onSelect(module.id)
      }}
    >
      {/* Stepped Beveled Base */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.95, 0.24, 2.75]} />
        <meshStandardMaterial color={slabColor} roughness={0.62} />
      </mesh>
      <mesh position={[0, -0.09, 0]}>
        <boxGeometry args={[3.04, 0.06, 2.84]} />
        <meshStandardMaterial
          color={trimColor}
          emissive={isDark && isSelected ? '#A1A1AA' : '#000000'}
          emissiveIntensity={isSelected ? 0.45 : 0}
        />
      </mesh>

      {/* Large Upright Wall Display */}
      <group position={[0, 0.92, -1.06]}>
        <mesh castShadow>
          <boxGeometry args={[2.3, 1.38, 0.12]} />
          <meshStandardMaterial color={isDark ? '#27272A' : '#E4E4E7'} />
        </mesh>
        <mesh position={[0, 0, 0.07]}>
          <boxGeometry args={[2.08, 1.14, 0.02]} />
          <meshStandardMaterial color={isDark ? '#09090B' : '#18181B'} />
        </mesh>
        <mesh position={[0, 0.78, 0.04]}>
          <boxGeometry args={[1.4, 0.1, 0.08]} />
          <meshStandardMaterial color={trimColor} />
        </mesh>
      </group>

      <StationHardware id={module.id} theme={theme} reducedMotion={reducedMotion} />

      {isSelected ? (
        <mesh ref={pulseRef} position={[0, -0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.05, 0.032, 10, 40]} />
          <meshStandardMaterial
            color={isDark ? '#FAFAFA' : '#09090B'}
            emissive={hasError ? '#A1A1AA' : '#000000'}
          />
        </mesh>
      ) : null}

      {showLabels ? (
        <Html position={[0, 1.98, 0]} center distanceFactor={14} zIndexRange={[10, 0]}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onSelect(module.id)
            }}
            className={`whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] backdrop-blur-md transition-all ${
              isDark
                ? isSelected
                  ? 'border-zinc-50 bg-zinc-900 text-zinc-50'
                  : 'border-zinc-700 bg-zinc-950/90 text-zinc-300'
                : isSelected
                  ? 'border-zinc-950 bg-zinc-950 text-zinc-50 shadow-sm'
                  : 'border-zinc-300 bg-white/95 text-zinc-900 shadow-xs'
            }`}
          >
            <span
              className={`mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle ${
                isSelected ? 'bg-zinc-50 dark:bg-zinc-50' : 'bg-zinc-400'
              }`}
            />
            {module.pillLabel.replace('● ', '')}
          </button>
        </Html>
      ) : null}
    </group>
  )
}

export function FloatingPlatforms({
  theme,
  activeZone,
  hoveredZone,
  hasErrorState,
  showLabels,
  reducedMotion,
  onHover,
  onSelect,
}: FloatingPlatformsProps) {
  return (
    <group>
      {TOUR_MODULES.map((mod, idx) => (
        <PlatformIsland
          key={mod.id}
          module={mod}
          theme={theme}
          isSelected={activeZone === mod.id}
          isHovered={hoveredZone === mod.id}
          hasError={hasErrorState}
          showLabels={showLabels}
          reducedMotion={reducedMotion}
          phaseOffset={idx * 0.72}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}
    </group>
  )
}

import { useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import type { CampusZoneId } from '../../data/campusTourData'
import type { StudioTheme } from '../../hooks/useStudioTheme'

type GlassCenterOfficeProps = {
  theme: StudioTheme
  isActive: boolean
  isHovered: boolean
  showLabels: boolean
  reducedMotion: boolean
  onHover: (id: CampusZoneId | null) => void
  onSelect: (id: CampusZoneId) => void
}

function OfficePerson({
  shirtColor,
  pantsColor,
  headColor,
  position,
  sitting = false,
}: {
  shirtColor: string
  pantsColor: string
  headColor: string
  position: [number, number, number]
  sitting?: boolean
}) {
  return (
    <group position={position}>
      <mesh position={[0, sitting ? 0.44 : 0.62, 0]} castShadow>
        <boxGeometry args={[0.24, 0.36, 0.16]} />
        <meshStandardMaterial color={shirtColor} roughness={0.6} />
      </mesh>
      <mesh position={[0, sitting ? 0.72 : 0.92, 0]} castShadow>
        <sphereGeometry args={[0.11, 10, 10]} />
        <meshStandardMaterial color={headColor} roughness={0.5} />
      </mesh>
      {!sitting ? (
        <mesh position={[0, 0.22, 0]} castShadow>
          <boxGeometry args={[0.2, 0.42, 0.14]} />
          <meshStandardMaterial color={pantsColor} roughness={0.7} />
        </mesh>
      ) : null}
    </group>
  )
}

function PottedTopiary({
  position,
  potColor,
  leafColor,
}: {
  position: [number, number, number]
  potColor: string
  leafColor: string
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.15, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.12, 0.3, 12]} />
        <meshStandardMaterial color={potColor} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.44, 0]} castShadow>
        <dodecahedronGeometry args={[0.22, 1]} />
        <meshStandardMaterial color={leafColor} roughness={0.8} />
      </mesh>
    </group>
  )
}

export function GlassCenterOffice({
  theme,
  isActive,
  isHovered,
  showLabels,
  reducedMotion,
  onHover,
  onSelect,
}: GlassCenterOfficeProps) {
  const walkerRef = useRef<THREE.Group | null>(null)
  const isDark = theme === 'dark'

  // Studio concrete interior matching the uploaded 3D Office proportions cleanly across themes
  const floorColor = isDark ? '#CFCFD4' : '#E4E4E7'
  const wallColor = isDark ? '#E4E6EB' : '#F4F4F5'
  const mullionColor = isDark ? '#18181B' : '#27272A'
  const deskColor = isDark ? '#27272A' : '#3F3F46'
  const auraColor = isDark ? '#FAFAFA' : '#18181B'
  const leafColor = isDark ? '#3F3F46' : '#52525B'

  useFrame((state) => {
    if (!walkerRef.current || reducedMotion) return
    const t = state.clock.getElapsedTime()
    walkerRef.current.position.x = -0.8 + Math.sin(t * 0.55) * 0.45
    walkerRef.current.position.z = 0.25 + Math.cos(t * 0.55) * 0.35
  })

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    onHover('center')
    document.body.style.cursor = 'pointer'
  }

  const handleOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    onHover(null)
    document.body.style.cursor = 'auto'
  }

  return (
    <group
      position={[0, 0, 0]}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
      onClick={(e) => {
        e.stopPropagation()
        onSelect('center')
      }}
    >
      {/* Main Concrete Studio Floor (6.4 x 6.4) */}
      <mesh position={[0, -0.06, 0]} receiveShadow>
        <boxGeometry args={[6.4, 0.14, 6.4]} />
        <meshStandardMaterial color={floorColor} roughness={0.85} />
      </mesh>

      {/* Perimeter Trim Highlight */}
      <mesh position={[0, -0.14, 0]}>
        <boxGeometry args={[6.48, 0.05, 6.48]} />
        <meshStandardMaterial
          color={isActive || isHovered ? (isDark ? '#FAFAFA' : '#09090B') : '#52525B'}
          emissive={isDark && isActive ? '#71717A' : '#000000'}
        />
      </mesh>

      {/* Back-Left Solid Cutout Wall (with tall window cutouts & framed prints) */}
      <group position={[-3.12, 0.92, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.14, 1.84, 6.4]} />
          <meshStandardMaterial color={wallColor} roughness={0.75} />
        </mesh>
        {/* Top window strips */}
        {[-1.8, -0.4, 1.0].map((zPos, i) => (
          <mesh key={i} position={[0.08, 0.35, zPos]}>
            <boxGeometry args={[0.03, 0.72, 0.95]} />
            <meshStandardMaterial color={isDark ? '#27272A' : '#A1A1AA'} roughness={0.2} />
          </mesh>
        ))}
        {/* Framed Wall Prints above Sofa */}
        {[-1.55, -1.05].map((zPos, i) => (
          <mesh key={`art-${i}`} position={[0.08, 0.3, zPos + 2.2]}>
            <boxGeometry args={[0.03, 0.42, 0.34]} />
            <meshStandardMaterial color={mullionColor} />
          </mesh>
        ))}
      </group>

      {/* Back-Right Solid Cutout Wall with Glass Windows & Wall Screen */}
      <group position={[0, 0.92, -3.12]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[6.4, 1.84, 0.14]} />
          <meshStandardMaterial color={wallColor} roughness={0.75} />
        </mesh>
        {/* Right-side Conference Chart Screen mounted on back wall */}
        <mesh position={[2.0, 0.25, 0.09]}>
          <boxGeometry args={[1.15, 0.65, 0.04]} />
          <meshStandardMaterial color={mullionColor} />
        </mesh>
        <mesh position={[2.0, 0.25, 0.12]}>
          <boxGeometry args={[1.02, 0.52, 0.02]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#E4E4E7" emissiveIntensity={0.3} />
        </mesh>
      </group>

      {/* Interior Glass Meeting Room Partition & Mullions (Right Section x = +0.95) */}
      <group position={[0.95, 0.9, 0]}>
        <mesh>
          <boxGeometry args={[0.04, 1.8, 3.8]} />
          <meshPhysicalMaterial
            color="#D4D4D8"
            transparent
            opacity={0.26}
            roughness={0.1}
          />
        </mesh>
        {[-1.6, -0.5, 0.6, 1.7].map((zPos, i) => (
          <mesh key={i} position={[0, 0, zPos]}>
            <boxGeometry args={[0.06, 1.82, 0.06]} />
            <meshStandardMaterial color={mullionColor} />
          </mesh>
        ))}
      </group>

      {/* Glass Front Perimeter Balustrades & Doorway Portal Arches */}
      {[
        { pos: [3.14, 0.72, -0.4] as [number, number, number], rotY: Math.PI / 2 },
        { pos: [1.3, 0.72, 3.14] as [number, number, number], rotY: 0 },
        { pos: [-0.8, 0.72, -3.02] as [number, number, number], rotY: 0 },
      ].map((door, i) => (
        <group key={`door-${i}`} position={door.pos} rotation={[0, door.rotY, 0]}>
          <mesh position={[-0.48, 0, 0]} castShadow>
            <boxGeometry args={[0.1, 1.44, 0.14]} />
            <meshStandardMaterial color={mullionColor} />
          </mesh>
          <mesh position={[0.48, 0, 0]} castShadow>
            <boxGeometry args={[0.1, 1.44, 0.14]} />
            <meshStandardMaterial color={mullionColor} />
          </mesh>
          <mesh position={[0, 0.72, 0]} castShadow>
            <boxGeometry args={[1.06, 0.12, 0.14]} />
            <meshStandardMaterial color={mullionColor} />
          </mesh>
        </group>
      ))}

      {/* Conference Room Table + Chairs + Hanging Pendant Lamps */}
      <group position={[2.05, 0, 0.25]}>
        <mesh position={[0, 0.44, 0]} castShadow>
          <boxGeometry args={[1.25, 0.08, 1.85]} />
          <meshStandardMaterial color="#71717A" roughness={0.5} />
        </mesh>
        {[
          [-0.78, -0.45],
          [-0.78, 0.45],
          [0.78, -0.45],
          [0.78, 0.45],
        ].map(([cx, cz], idx) => (
          <mesh key={idx} position={[cx, 0.25, cz]} castShadow>
            <boxGeometry args={[0.28, 0.46, 0.28]} />
            <meshStandardMaterial color={mullionColor} />
          </mesh>
        ))}
        {/* Hanging Pendant Lights over Meeting Table */}
        {[-0.38, 0.38].map((pz, idx) => (
          <group key={`lamp-${idx}`} position={[0, 1.38, pz]}>
            <mesh position={[0, 0.22, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 0.44, 8]} />
              <meshStandardMaterial color={mullionColor} />
            </mesh>
            <mesh>
              <coneGeometry args={[0.16, 0.14, 16]} />
              <meshStandardMaterial color={mullionColor} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Left Lounge Sofa + Round Coffee Table + Reception Bench + Water Cooler */}
      <group position={[-2.25, 0, -0.4]}>
        <mesh position={[0, 0.22, 0]} castShadow>
          <boxGeometry args={[0.72, 0.36, 1.35]} />
          <meshStandardMaterial color="#3F3F46" roughness={0.85} />
        </mesh>
        <mesh position={[-0.28, 0.42, 0]} castShadow>
          <boxGeometry args={[0.18, 0.44, 1.35]} />
          <meshStandardMaterial color="#27272A" roughness={0.85} />
        </mesh>
        <mesh position={[0.68, 0.22, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.08, 16]} />
          <meshStandardMaterial color="#A1A1AA" />
        </mesh>
      </group>

      {/* Reception Counter + Water Cooler Dispenser */}
      <mesh position={[-2.3, 0.42, 1.35]} castShadow>
        <boxGeometry args={[0.56, 0.82, 1.1]} />
        <meshStandardMaterial color="#71717A" roughness={0.6} />
      </mesh>
      <group position={[-1.95, 0, 0.45]}>
        <mesh position={[0, 0.36, 0]} castShadow>
          <boxGeometry args={[0.28, 0.72, 0.28]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.88, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.32, 12]} />
          <meshPhysicalMaterial color="#E4E4E7" transparent opacity={0.75} roughness={0.1} />
        </mesh>
      </group>

      {/* Three Workstation Aura Zones inside the Studio Office */}
      {[
        { pos: [-1.25, 0, -1.35] as [number, number, number], label: 'Requirements', mat: false },
        { pos: [0.18, 0, -0.85] as [number, number, number], label: 'Short-Term Memory', mat: false },
        { pos: [-0.08, 0, 1.6] as [number, number, number], label: 'Short-Term Memory', mat: true },
      ].map((ws, idx) => (
        <group key={`ws-${idx}`} position={ws.pos}>
          {ws.mat ? (
            <mesh position={[0, 0.02, 0]} receiveShadow>
              <boxGeometry args={[1.25, 0.03, 1.1]} />
              <meshStandardMaterial color="#A1A1AA" roughness={0.8} />
            </mesh>
          ) : null}
          {/* Circular Aura Halo Ring */}
          <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.42, 0.5, 28]} />
            <meshStandardMaterial
              color={auraColor}
              emissive={auraColor}
              emissiveIntensity={0.45}
            />
          </mesh>
          {/* Workstation Desk & Monitor */}
          <mesh position={[0, 0.38, -0.18]} castShadow>
            <boxGeometry args={[0.78, 0.06, 0.42]} />
            <meshStandardMaterial color={deskColor} />
          </mesh>
          <mesh position={[0, 0.56, -0.28]}>
            <boxGeometry args={[0.42, 0.26, 0.04]} />
            <meshStandardMaterial color="#FFFFFF" emissive="#D4D4D8" emissiveIntensity={0.4} />
          </mesh>
          <OfficePerson
            shirtColor={idx === 1 ? '#52525B' : '#27272A'}
            pantsColor={mullionColor}
            headColor={isDark ? '#FAFAFA' : '#18181B'}
            position={[0, 0, 0.16]}
            sitting
          />
          {showLabels ? (
            <Html position={[0, 1.18, 0]} center distanceFactor={14} zIndexRange={[8, 0]}>
              <span
                className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[9px] font-semibold backdrop-blur-md ${
                  isDark
                    ? 'border-zinc-700 bg-zinc-950/90 text-zinc-100'
                    : 'border-zinc-300 bg-white/95 text-zinc-900 shadow-xs'
                }`}
              >
                <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-current align-middle" />
                {ws.label}
              </span>
            </Html>
          ) : null}
        </group>
      ))}

      {/* Standing Coordinator Agent inside main hall */}
      <group ref={walkerRef} position={[-0.8, 0, 0.25]}>
        <OfficePerson
          shirtColor="#18181B"
          pantsColor="#09090B"
          headColor="#FAFAFA"
          position={[0, 0, 0]}
        />
      </group>

      {/* Topiary Potted Plants scattered accurately inside studio */}
      {[
        [-2.75, 0, -2.55] as [number, number, number],
        [-2.75, 0, -1.7] as [number, number, number],
        [2.75, 0, -2.55] as [number, number, number],
        [2.75, 0, 2.55] as [number, number, number],
        [-0.9, 0, 2.7] as [number, number, number],
        [0.4, 0, -2.65] as [number, number, number],
      ].map((pos, i) => (
        <PottedTopiary key={`plant-${i}`} position={pos} potColor={mullionColor} leafColor={leafColor} />
      ))}
    </group>
  )
}

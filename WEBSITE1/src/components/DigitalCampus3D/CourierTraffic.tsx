import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { TOUR_MODULES, type CampusZoneId } from '../../data/campusTourData'
import type { StudioTheme } from '../../hooks/useStudioTheme'

type CourierTrafficProps = {
  theme: StudioTheme
  activeZone: CampusZoneId
  scenarioCourierMode: 'delegation' | 'module' | null
  hasErrorState: boolean
  reducedMotion: boolean
  isMobile: boolean
}

type WalkwayLink = {
  id: Exclude<CampusZoneId, 'center'>
  curve: THREE.QuadraticBezierCurve3
  tubeGeo: THREE.TubeGeometry
  bridgePos: [number, number, number]
  bridgeLen: number
  bridgeRotY: number
}

export function CourierTraffic({
  theme,
  activeZone,
  scenarioCourierMode,
  hasErrorState,
  reducedMotion,
  isMobile,
}: CourierTrafficProps) {
  const delegationMeshRef = useRef<THREE.InstancedMesh | null>(null)
  const moduleMeshRef = useRef<THREE.InstancedMesh | null>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const isDark = theme === 'dark'

  const links = useMemo((): WalkwayLink[] => {
    return TOUR_MODULES.map((mod) => {
      const startArr = mod.bridgeFrom ?? [0, 0.05, 0]
      const start = new THREE.Vector3(...startArr)
      const end = new THREE.Vector3(mod.position[0], mod.position[1] + 0.05, mod.position[2])
      const mid = start.clone().add(end).multiplyScalar(0.5)
      mid.y += 0.25
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end)
      const tubeGeo = new THREE.TubeGeometry(curve, 24, 0.045, 6, false)

      const dx = end.x - start.x
      const dz = end.z - start.z
      const dist = Math.hypot(dx, dz)
      const rotY = Math.atan2(dx, dz)

      return {
        id: mod.id,
        curve,
        tubeGeo,
        bridgePos: [(start.x + end.x) / 2, (start.y + end.y) / 2 - 0.05, (start.z + end.z) / 2],
        bridgeLen: Math.max(dist - 1.2, 0.6),
        bridgeRotY: rotY,
      }
    })
  }, [])

  useEffect(() => {
    return () => {
      for (const link of links) {
        link.tubeGeo.dispose()
      }
    }
  }, [links])

  const countPerKind = isMobile ? links.length : links.length

  useFrame((state) => {
    const delMesh = delegationMeshRef.current
    const modMesh = moduleMeshRef.current
    const tClock = state.clock.getElapsedTime()

    for (let i = 0; i < countPerKind; i += 1) {
      const link = links[i]
      const isFocused = activeZone === link.id || activeZone === 'center'
      const baseSpeed = isFocused ? 0.34 : 0.18

      if (delMesh) {
        const t1 = reducedMotion ? 0.45 : (tClock * baseSpeed + i * 0.17) % 1
        const pos1 = link.curve.getPoint(t1)
        dummy.position.set(pos1.x, pos1.y + 0.14, pos1.z)
        const s = scenarioCourierMode === 'delegation' && activeZone === link.id ? 1.4 : 1.0
        dummy.scale.setScalar(s)
        dummy.rotation.set(tClock * 0.8, tClock * 0.6, 0)
        dummy.updateMatrix()
        delMesh.setMatrixAt(i, dummy.matrix)
      }

      if (modMesh) {
        const t2 = reducedMotion ? 0.72 : (tClock * (baseSpeed * 1.15) + 0.5 + i * 0.21) % 1
        const pos2 = link.curve.getPoint(t2)
        dummy.position.set(pos2.x, pos2.y + 0.14, pos2.z)
        const s = scenarioCourierMode === 'module' && activeZone === link.id ? 1.4 : 0.9
        dummy.scale.setScalar(s)
        dummy.rotation.set(0, -tClock * 0.9, 0)
        dummy.updateMatrix()
        modMesh.setMatrixAt(i, dummy.matrix)
      }
    }

    if (delMesh) delMesh.instanceMatrix.needsUpdate = true
    if (modMesh) modMesh.instanceMatrix.needsUpdate = true
  })

  return (
    <group>
      {links.map((link) => {
        const isActive = activeZone === link.id || activeZone === 'center'
        const bridgeSlabColor = isDark ? '#27272A' : '#E4E4E7'
        const railColor = isActive
          ? isDark
            ? '#FAFAFA'
            : '#09090B'
          : isDark
            ? '#52525B'
            : '#A1A1AA'

        return (
          <group key={link.id}>
            {/* Physical Walkways with Handrails matching 3D Office bridges */}
            <group position={link.bridgePos} rotation={[0, link.bridgeRotY, 0]}>
              <mesh receiveShadow>
                <boxGeometry args={[0.72, 0.08, link.bridgeLen]} />
                <meshStandardMaterial color={bridgeSlabColor} roughness={0.75} />
              </mesh>
              <mesh position={[-0.34, 0.18, 0]}>
                <boxGeometry args={[0.04, 0.28, link.bridgeLen]} />
                <meshStandardMaterial color={railColor} transparent opacity={0.75} />
              </mesh>
              <mesh position={[0.34, 0.18, 0]}>
                <boxGeometry args={[0.04, 0.28, link.bridgeLen]} />
                <meshStandardMaterial color={railColor} transparent opacity={0.75} />
              </mesh>
            </group>

            <mesh geometry={link.tubeGeo}>
              <meshStandardMaterial
                color={railColor}
                emissive={hasErrorState && isActive ? (isDark ? '#FAFAFA' : '#18181B') : '#000000'}
                emissiveIntensity={0.45}
                transparent
                opacity={isActive ? 0.85 : 0.35}
              />
            </mesh>
          </group>
        )
      })}

      {/* Instanced Courier Delegation Cubes */}
      <instancedMesh ref={delegationMeshRef} args={[undefined, undefined, countPerKind]}>
        <boxGeometry args={[0.17, 0.17, 0.17]} />
        <meshStandardMaterial color={isDark ? '#FAFAFA' : '#09090B'} roughness={0.25} />
      </instancedMesh>

      {/* Instanced Courier Module Call Cubes */}
      <instancedMesh ref={moduleMeshRef} args={[undefined, undefined, countPerKind]}>
        <boxGeometry args={[0.15, 0.15, 0.15]} />
        <meshStandardMaterial color="#71717A" roughness={0.3} />
      </instancedMesh>
    </group>
  )
}

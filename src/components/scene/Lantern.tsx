import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Mesh, PointLight, MeshStandardMaterial } from 'three'
import { useLanternSwing } from '../../hooks/useLanternSwing'
import { SCENE_CONFIG } from '../../utils/sceneConfig'
import { useAppStore } from '../../store/useAppStore'

interface LanternProps {
  position: [number, number, number]
  phaseOffset?: number
  scale?: number
}

export function Lantern({ position, phaseOffset = 0, scale = 1 }: LanternProps) {
  const swingRef = useLanternSwing(phaseOffset)
  const lightRef = useRef<PointLight>(null)
  const glowRef = useRef<Mesh>(null)
  const isNight = useAppStore((state) => state.isNight)

  useFrame((state) => {
    if (!lightRef.current || !glowRef.current) return
    const time = state.clock.getElapsedTime()
    const flicker = 0.9 + Math.sin(time * 8 + phaseOffset * 5) * 0.05 + Math.sin(time * 13 + phaseOffset) * 0.03
    const baseIntensity = isNight ? 2.5 : 0.8
    lightRef.current.intensity = baseIntensity * flicker
    const glowMat = glowRef.current.material as MeshStandardMaterial
    glowMat.emissiveIntensity = (isNight ? 1.2 : 0.3) * flicker
  })

  const lanternSegments = useMemo(() => {
    return 8
  }, [])

  return (
    <group position={position}>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
        <meshStandardMaterial color={SCENE_CONFIG.colors.woodDark} roughness={0.8} />
      </mesh>

      <group ref={swingRef}>
        <mesh position={[0, 0.15, 0]}>
          <torusGeometry args={[0.22 * scale, 0.025 * scale, 8, 32]} />
          <meshStandardMaterial color={SCENE_CONFIG.colors.lanternGold} metalness={0.6} roughness={0.3} />
        </mesh>

        <mesh ref={glowRef}>
          <cylinderGeometry args={[0.18 * scale, 0.22 * scale, 0.35 * scale, lanternSegments]} />
          <meshStandardMaterial
            color={SCENE_CONFIG.colors.lanternRed}
            emissive={SCENE_CONFIG.colors.warmLight}
            emissiveIntensity={isNight ? 1.2 : 0.3}
            roughness={0.5}
            transparent
            opacity={0.92}
            side={2}
          />
        </mesh>

        <mesh position={[0, -0.18 * scale, 0]}>
          <torusGeometry args={[0.18 * scale, 0.02 * scale, 8, 32]} />
          <meshStandardMaterial color={SCENE_CONFIG.colors.lanternGold} metalness={0.6} roughness={0.3} />
        </mesh>

        <mesh position={[0, -0.28 * scale, 0]}>
          <cylinderGeometry args={[0.04 * scale, 0.02 * scale, 0.15 * scale, 6]} />
          <meshStandardMaterial color={SCENE_CONFIG.colors.lanternGold} metalness={0.5} roughness={0.4} />
        </mesh>

        <group position={[0, -0.4 * scale, 0]}>
          {Array.from({ length: 6 }).map((_, i) => (
            <mesh key={i} position={[Math.sin((i / 6) * Math.PI * 2) * 0.02, -0.1, 0]} rotation={[0, (i / 6) * Math.PI * 2, 0]}>
              <cylinderGeometry args={[0.005, 0.005, 0.2, 4]} />
              <meshStandardMaterial color="#FF4444" />
            </mesh>
          ))}
        </group>

        <pointLight
          ref={lightRef}
          color={SCENE_CONFIG.colors.warmLight}
          intensity={isNight ? 2.5 : 0.8}
          distance={isNight ? 8 : 3}
          decay={2}
        />
      </group>
    </group>
  )
}

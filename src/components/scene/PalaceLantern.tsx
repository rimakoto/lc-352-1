import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { PointLight, Mesh, MeshStandardMaterial } from 'three'
import { useLanternSwing } from '../../hooks/useLanternSwing'
import { SCENE_CONFIG } from '../../utils/sceneConfig'
import { useAppStore } from '../../store/useAppStore'

interface PalaceLanternProps {
  position: [number, number, number]
  phaseOffset?: number
}

export function PalaceLantern({ position, phaseOffset = 0 }: PalaceLanternProps) {
  const swingRef = useLanternSwing(phaseOffset)
  const lightRef = useRef<PointLight>(null)
  const glowRef = useRef<Mesh>(null)
  const isNight = useAppStore((state) => state.isNight)

  useFrame((state) => {
    if (!lightRef.current || !glowRef.current) return
    const time = state.clock.getElapsedTime()
    const flicker = 0.92 + Math.sin(time * 6 + phaseOffset * 3) * 0.04 + Math.sin(time * 11 + phaseOffset * 2) * 0.03
    const baseIntensity = isNight ? 3.5 : 1.0
    lightRef.current.intensity = baseIntensity * flicker
    const glowMat = glowRef.current.material as MeshStandardMaterial
    glowMat.emissiveIntensity = (isNight ? 1.5 : 0.4) * flicker
  })

  return (
    <group position={position}>
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
        <meshStandardMaterial color={SCENE_CONFIG.colors.woodDark} roughness={0.8} />
      </mesh>

      <group ref={swingRef}>
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.4, 0.3, 0.08, 6]} />
          <meshStandardMaterial color={SCENE_CONFIG.colors.lanternGold} metalness={0.7} roughness={0.3} />
        </mesh>

        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.35, 0.35, 0.05, 6]} />
          <meshStandardMaterial color={SCENE_CONFIG.colors.woodDark} />
        </mesh>

        <mesh ref={glowRef}>
          <sphereGeometry args={[0.35, 16, 12]} />
          <meshStandardMaterial
            color={SCENE_CONFIG.colors.lanternRed}
            emissive={SCENE_CONFIG.colors.warmLight}
            emissiveIntensity={isNight ? 1.5 : 0.4}
            roughness={0.4}
            transparent
            opacity={0.9}
          />
        </mesh>

        <mesh position={[0, -0.35, 0]}>
          <cylinderGeometry args={[0.3, 0.38, 0.06, 6]} />
          <meshStandardMaterial color={SCENE_CONFIG.colors.lanternGold} metalness={0.7} roughness={0.3} />
        </mesh>

        <mesh position={[0, -0.55, 0]}>
          <cylinderGeometry args={[0.08, 0.04, 0.35, 8]} />
          <meshStandardMaterial color={SCENE_CONFIG.colors.lanternGold} metalness={0.5} roughness={0.4} />
        </mesh>

        <group position={[0, -0.75, 0]}>
          {Array.from({ length: 8 }).map((_, i) => (
            <mesh
              key={i}
              position={[Math.sin((i / 8) * Math.PI * 2) * 0.04, -0.15, Math.cos((i / 8) * Math.PI * 2) * 0.04]}
              rotation={[0, (i / 8) * Math.PI * 2, 0]}
            >
              <cylinderGeometry args={[0.008, 0.008, 0.3, 4]} />
              <meshStandardMaterial color="#FFD700" />
            </mesh>
          ))}
        </group>

        <pointLight
          ref={lightRef}
          color={SCENE_CONFIG.colors.warmLight}
          intensity={isNight ? 3.5 : 1.0}
          distance={isNight ? 12 : 4}
          decay={2}
        />
      </group>
    </group>
  )
}

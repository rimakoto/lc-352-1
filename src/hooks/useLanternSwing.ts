import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { SCENE_CONFIG } from '../utils/sceneConfig'

export function useLanternSwing(phaseOffset: number = 0) {
  const groupRef = useRef<Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    const time = state.clock.getElapsedTime()
    const { lanternSwingSpeed, lanternSwingAmplitude } = SCENE_CONFIG
    groupRef.current.rotation.x =
      Math.sin(time * lanternSwingSpeed + phaseOffset) * lanternSwingAmplitude
    groupRef.current.rotation.z =
      Math.cos(time * lanternSwingSpeed * 0.7 + phaseOffset * 1.3) *
      lanternSwingAmplitude *
      0.5
  })

  return groupRef
}

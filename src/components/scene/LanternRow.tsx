import { Lantern } from './Lantern'
import { SCENE_CONFIG } from '../../utils/sceneConfig'

export function LanternRow() {
  const lanterns: { position: [number, number, number]; phase: number }[] = []

  for (let i = 0; i < SCENE_CONFIG.lanternSidesCount; i++) {
    const z = -i * SCENE_CONFIG.lanternSpacing + SCENE_CONFIG.lanternSpacing
    const phase = i * 0.7
    lanterns.push({ position: [-SCENE_CONFIG.corridorWidth / 2 + 0.3, 2.6, z], phase })
    lanterns.push({ position: [SCENE_CONFIG.corridorWidth / 2 - 0.3, 2.6, z], phase: phase + 0.5 })
  }

  return (
    <group>
      {lanterns.map((lantern, i) => (
        <Lantern key={i} position={lantern.position} phaseOffset={lantern.phase} />
      ))}
    </group>
  )
}

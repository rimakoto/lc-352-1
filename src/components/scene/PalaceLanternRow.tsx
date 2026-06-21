import { PalaceLantern } from './PalaceLantern'
import { SCENE_CONFIG } from '../../utils/sceneConfig'

export function PalaceLanternRow() {
  const lanterns: { position: [number, number, number]; phase: number }[] = []

  for (let i = 0; i < SCENE_CONFIG.palaceLanternCount; i++) {
    const z = -i * (SCENE_CONFIG.corridorLength / SCENE_CONFIG.palaceLanternCount) - 2
    lanterns.push({ position: [0, SCENE_CONFIG.corridorHeight - 0.2, z], phase: i * 0.6 })
  }

  return (
    <group>
      {lanterns.map((lantern, i) => (
        <PalaceLantern key={i} position={lantern.position} phaseOffset={lantern.phase} />
      ))}
    </group>
  )
}

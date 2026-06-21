import { SCENE_CONFIG } from '../../utils/sceneConfig'

export function Ground() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -SCENE_CONFIG.corridorLength / 2 + 2]} receiveShadow>
        <planeGeometry args={[SCENE_CONFIG.corridorWidth + 4, SCENE_CONFIG.corridorLength]} />
        <meshStandardMaterial color={SCENE_CONFIG.colors.groundStone} roughness={0.95} />
      </mesh>

      {Array.from({ length: 80 }).map((_, i) => {
        const z = -Math.random() * SCENE_CONFIG.corridorLength
        const x = (Math.random() - 0.5) * SCENE_CONFIG.corridorWidth * 0.8
        return (
          <mesh key={`slab-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.005, z]}>
            <planeGeometry args={[0.5 + Math.random() * 0.3, 0.8 + Math.random() * 0.4]} />
            <meshStandardMaterial color={Math.random() > 0.5 ? '#5A4535' : '#4A3525'} roughness={0.9} />
          </mesh>
        )
      })}
    </group>
  )
}

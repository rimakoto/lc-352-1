import { SCENE_CONFIG } from '../../utils/sceneConfig'

export function Corridor() {
  const pillars: { position: [number, number, number] }[] = []

  const pillarCount = Math.floor(SCENE_CONFIG.corridorLength / SCENE_CONFIG.pillarSpacing)
  for (let i = 0; i < pillarCount; i++) {
    const z = -i * SCENE_CONFIG.pillarSpacing
    pillars.push({ position: [-SCENE_CONFIG.corridorWidth / 2, SCENE_CONFIG.corridorHeight / 2, z] })
    pillars.push({ position: [SCENE_CONFIG.corridorWidth / 2, SCENE_CONFIG.corridorHeight / 2, z] })
  }

  const palaceLanterns: { position: [number, number, number]; phase: number }[] = []
  for (let i = 0; i < SCENE_CONFIG.palaceLanternCount; i++) {
    const z = -i * (SCENE_CONFIG.corridorLength / SCENE_CONFIG.palaceLanternCount) - 3
    palaceLanterns.push({ position: [0, SCENE_CONFIG.corridorHeight + 0.5, z], phase: i * 0.8 })
  }

  return (
    <group>
      <mesh position={[0, SCENE_CONFIG.corridorHeight, -SCENE_CONFIG.corridorLength / 2]} rotation={[0, 0, 0]}>
        <boxGeometry args={[SCENE_CONFIG.corridorWidth + 0.4, 0.15, SCENE_CONFIG.corridorLength]} />
        <meshStandardMaterial color={SCENE_CONFIG.colors.woodDark} roughness={0.85} />
      </mesh>

      {Array.from({ length: 15 }).map((_, i) => (
        <mesh
          key={`beam-${i}`}
          position={[0, SCENE_CONFIG.corridorHeight - 0.05, -i * SCENE_CONFIG.pillarSpacing + SCENE_CONFIG.pillarSpacing]}
        >
          <boxGeometry args={[SCENE_CONFIG.corridorWidth + 0.2, 0.12, 0.15]} />
          <meshStandardMaterial color={SCENE_CONFIG.colors.woodLight} roughness={0.8} />
        </mesh>
      ))}

      {pillars.map((pillar, i) => (
        <group key={`pillar-${i}`} position={pillar.position}>
          <mesh>
            <boxGeometry args={[0.2, SCENE_CONFIG.corridorHeight, 0.2]} />
            <meshStandardMaterial color={SCENE_CONFIG.colors.woodDark} roughness={0.85} />
          </mesh>
          <mesh position={[0, -SCENE_CONFIG.corridorHeight / 2 + 0.08, 0]}>
            <boxGeometry args={[0.28, 0.16, 0.28]} />
            <meshStandardMaterial color={SCENE_CONFIG.colors.woodLight} roughness={0.75} />
          </mesh>
          <mesh position={[0, SCENE_CONFIG.corridorHeight / 2 - 0.08, 0]}>
            <boxGeometry args={[0.28, 0.16, 0.28]} />
            <meshStandardMaterial color={SCENE_CONFIG.colors.woodLight} roughness={0.75} />
          </mesh>
        </group>
      ))}

      <mesh
        position={[-SCENE_CONFIG.corridorWidth / 2 - 0.05, SCENE_CONFIG.corridorHeight * 0.65, -SCENE_CONFIG.corridorLength / 2 + 2]}
      >
        <boxGeometry args={[0.08, SCENE_CONFIG.corridorHeight * 0.6, SCENE_CONFIG.corridorLength - 4]} />
        <meshStandardMaterial color={SCENE_CONFIG.colors.woodLight} roughness={0.85} transparent opacity={0.6} side={2} />
      </mesh>
      <mesh
        position={[SCENE_CONFIG.corridorWidth / 2 + 0.05, SCENE_CONFIG.corridorHeight * 0.65, -SCENE_CONFIG.corridorLength / 2 + 2]}
      >
        <boxGeometry args={[0.08, SCENE_CONFIG.corridorHeight * 0.6, SCENE_CONFIG.corridorLength - 4]} />
        <meshStandardMaterial color={SCENE_CONFIG.colors.woodLight} roughness={0.85} transparent opacity={0.6} side={2} />
      </mesh>
    </group>
  )
}

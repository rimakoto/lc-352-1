import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import * as THREE from 'three'
import { useAppStore } from '../../store/useAppStore'
import { SCENE_CONFIG } from '../../utils/sceneConfig'

export function Sky() {
  const { scene } = useThree()
  const isNight = useAppStore((state) => state.isNight)

  const starPositions = useMemo(() => {
    const positions: [number, number, number][] = []
    for (let i = 0; i < 200; i++) {
      positions.push([
        (Math.random() - 0.5) * 100,
        Math.random() * 30 + 10,
        -Math.random() * SCENE_CONFIG.corridorLength - 10,
      ])
    }
    return positions
  }, [])

  useEffect(() => {
    if (isNight) {
      scene.background = new THREE.Color('#0A0E27')
      scene.fog = new THREE.Fog('#0A0E27', 8, 50)
    } else {
      scene.background = new THREE.Color('#87CEEB')
      scene.fog = new THREE.Fog('#B0D4E8', 15, 80)
    }
  }, [scene, isNight])

  return (
    <group>
      {isNight &&
        starPositions.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.05 + Math.random() * 0.05, 4, 4]} />
            <meshBasicMaterial color="#FFFFFF" transparent opacity={0.6 + Math.random() * 0.4} />
          </mesh>
        ))}

      <directionalLight
        position={[5, 15, 5]}
        intensity={isNight ? 0.05 : 1.2}
        color={isNight ? '#4A5568' : '#FFF5E1'}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={100}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />

      <ambientLight intensity={isNight ? 0.08 : 0.5} color={isNight ? '#1A1A3E' : '#FFFEF0'} />

      <hemisphereLight
        color={isNight ? '#1A1A3E' : '#87CEEB'}
        groundColor={isNight ? '#0A0A1A' : SCENE_CONFIG.colors.groundStone}
        intensity={isNight ? 0.1 : 0.4}
      />
    </group>
  )
}

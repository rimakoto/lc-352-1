import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { useAppStore } from '../../store/useAppStore'

export function PostProcessing() {
  const isNight = useAppStore((state) => state.isNight)

  return (
    <EffectComposer>
      <Bloom
        intensity={isNight ? 1.5 : 0.6}
        luminanceThreshold={isNight ? 0.3 : 0.6}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
    </EffectComposer>
  )
}

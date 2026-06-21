import { Canvas } from '@react-three/fiber'
import { Corridor } from '../components/scene/Corridor'
import { LanternRow } from '../components/scene/LanternRow'
import { PalaceLanternRow } from '../components/scene/PalaceLanternRow'
import { Ground } from '../components/scene/Ground'
import { Sky } from '../components/scene/Sky'
import { FirstPersonControls } from '../components/controls/FirstPersonControls'
import { PostProcessing } from '../components/effects/PostProcessing'
import { NightToggle } from '../components/ui/NightToggle'
import { ControlHints } from '../components/ui/ControlHints'

export default function Home() {
  return (
    <div className="w-screen h-screen overflow-hidden bg-black">
      <Canvas
        shadows
        camera={{ fov: 65, near: 0.1, far: 200, position: [0, 1.7, 3] }}
        gl={{ antialias: true, toneMappingExposure: 1.0 }}
      >
        <Sky />
        <Corridor />
        <LanternRow />
        <PalaceLanternRow />
        <Ground />
        <FirstPersonControls />
        <PostProcessing />
      </Canvas>
      <NightToggle />
      <ControlHints />
      <div className="fixed top-6 left-6 z-50 pointer-events-none">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-amber-200 tracking-widest drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]">
            灯笼长廊
          </h1>
          <p className="text-amber-400/70 text-sm tracking-wide">
            节日夜晚 · 古风漫游
          </p>
        </div>
      </div>
    </div>
  )
}

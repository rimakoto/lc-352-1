import { Sun, Moon } from 'lucide-react'
import { useAppStore } from '../../store/useAppStore'

export function NightToggle() {
  const isNight = useAppStore((state) => state.isNight)
  const toggleNight = useAppStore((state) => state.toggleNight)

  return (
    <button
      onClick={toggleNight}
      className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl border-2 transition-all duration-500 backdrop-blur-md hover:scale-105 active:scale-95 ${
        isNight
          ? 'bg-amber-900/30 border-amber-500/50 text-amber-200 hover:bg-amber-800/40 hover:border-amber-400 hover:shadow-[0_0_20px_rgba(251,191,36,0.3)]'
          : 'bg-sky-100/60 border-sky-400/60 text-sky-800 hover:bg-sky-200/70 hover:border-sky-500 hover:shadow-[0_0_20px_rgba(56,189,248,0.3)]'
      }`}
    >
      {isNight ? (
        <>
          <Sun className="w-5 h-5 text-amber-300" />
          <span className="text-sm font-medium tracking-wide">切换白天</span>
        </>
      ) : (
        <>
          <Moon className="w-5 h-5 text-indigo-400" />
          <span className="text-sm font-medium tracking-wide">切换夜晚</span>
        </>
      )}
    </button>
  )
}

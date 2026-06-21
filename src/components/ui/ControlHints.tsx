import { useEffect, useState } from 'react'

export function ControlHints() {
  const [isLocked, setIsLocked] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const onLockChange = () => {
      setIsLocked(document.pointerLockElement !== null)
    }
    document.addEventListener('pointerlockchange', onLockChange)

    const timer = setTimeout(() => {
      if (document.pointerLockElement) {
        setVisible(false)
      }
    }, 6000)

    return () => {
      document.removeEventListener('pointerlockchange', onLockChange)
      clearTimeout(timer)
    }
  }, [])

  if (!visible && isLocked) {
    return null
  }

  return (
    <div
      className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
        isLocked ? 'opacity-60' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-3 px-8 py-4 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10">
        {!isLocked ? (
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-400/40">
              <span className="text-amber-300 text-lg">🖱</span>
            </div>
            <span className="text-amber-100 text-sm font-medium tracking-wide">
              点击屏幕开启漫游视角
            </span>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <KeyHint label="W" />
                <KeyHint label="A" />
                <KeyHint label="S" />
                <KeyHint label="D" />
              </div>
              <span className="text-white/80 text-sm">移动</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center px-3 py-1.5 rounded-lg bg-white/10 border border-white/20">
                <span className="text-white/90 text-xs">🖱 移动</span>
              </div>
              <span className="text-white/80 text-sm">视角</span>
              <div className="flex items-center justify-center px-3 py-1.5 rounded-lg bg-white/10 border border-white/20">
                <span className="text-white/90 text-xs">ESC</span>
              </div>
              <span className="text-white/80 text-sm">退出</span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function KeyHint({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/10 border border-white/20 text-white text-sm font-medium">
      {label}
    </div>
  )
}

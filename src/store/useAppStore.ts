import { create } from 'zustand'

interface AppState {
  isNight: boolean
  toggleNight: () => void
}

export const useAppStore = create<AppState>((set) => ({
  isNight: true,
  toggleNight: () => set((state) => ({ isNight: !state.isNight })),
}))

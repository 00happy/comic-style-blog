import { createContext, useContext, useState, useCallback, ReactNode } from 'react'

interface EasterEggContextType {
  discoveredEggs: string[]
  discoverEgg: (eggId: string) => void
  isComicMode: boolean
  toggleComicMode: () => void
  showSoundEffect: (effect: string) => void
  activeSoundEffect: string | null
}

const EasterEggContext = createContext<EasterEggContextType | undefined>(undefined)

export function EasterEggProvider({ children }: { children: ReactNode }) {
  const [discoveredEggs, setDiscoveredEggs] = useState<string[]>([])
  const [isComicMode, setIsComicMode] = useState(false)
  const [activeSoundEffect, setActiveSoundEffect] = useState<string | null>(null)

  const discoverEgg = useCallback((eggId: string) => {
    setDiscoveredEggs((prev) => {
      if (prev.includes(eggId)) return prev
      console.log(`🥚 Easter Egg Discovered: ${eggId}`)
      return [...prev, eggId]
    })
  }, [])

  const toggleComicMode = useCallback(() => {
    setIsComicMode((prev) => !prev)
  }, [])

  const showSoundEffect = useCallback((effect: string) => {
    setActiveSoundEffect(effect)
    setTimeout(() => setActiveSoundEffect(null), 1000)
  }, [])

  return (
    <EasterEggContext.Provider
      value={{
        discoveredEggs,
        discoverEgg,
        isComicMode,
        toggleComicMode,
        showSoundEffect,
        activeSoundEffect,
      }}
    >
      {children}
    </EasterEggContext.Provider>
  )
}

export function useEasterEgg() {
  const context = useContext(EasterEggContext)
  if (!context) {
    throw new Error('useEasterEgg must be used within EasterEggProvider')
  }
  return context
}


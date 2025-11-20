import { motion, AnimatePresence } from 'framer-motion'
import { useEasterEgg } from '../contexts/EasterEggContext'

export default function SoundEffectOverlay() {
  const { activeSoundEffect } = useEasterEgg()

  return (
    <AnimatePresence>
      {activeSoundEffect && (
        <motion.div
          initial={{ scale: 0, rotate: -45, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          exit={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
        >
          <div className="text-9xl font-comic text-comic-yellow comic-text-shadow animate-pulse">
            {activeSoundEffect}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}


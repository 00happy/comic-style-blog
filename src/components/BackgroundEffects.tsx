import { motion } from 'framer-motion'
import { useScrollPosition } from '../hooks/useScrollAnimation'

export default function BackgroundEffects() {
  const scrollPosition = useScrollPosition()

  return (
    <>
      {/* Halftone Background */}
      <div
        className="fixed inset-0 halftone-bg pointer-events-none"
        style={{
          transform: `translateY(${scrollPosition * 0.1}px)`,
        }}
      />

      {/* Floating Comic Words */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [-5, 5, -5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-20 left-10 text-6xl font-comic text-comic-red/10"
        >
          ZAP!
        </motion.div>

        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [5, -5, 5],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute top-40 right-20 text-5xl font-comic text-comic-blue/10"
        >
          BOOM!
        </motion.div>

        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [-3, 3, -3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
          className="absolute bottom-40 left-1/4 text-7xl font-comic text-comic-yellow/10"
        >
          POW!
        </motion.div>

        <motion.div
          animate={{
            y: [0, 25, 0],
            rotate: [7, -7, 7],
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5,
          }}
          className="absolute bottom-20 right-10 text-5xl font-comic text-comic-purple/10"
        >
          BANG!
        </motion.div>
      </div>

      {/* Corner Decorations */}
      <div className="fixed top-0 left-0 w-32 h-32 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="0,0 100,0 0,100" fill="#FF3B30" opacity="0.3" />
          <line x1="0" y1="0" x2="100" y2="100" stroke="#000" strokeWidth="2" />
        </svg>
      </div>

      <div className="fixed bottom-0 right-0 w-32 h-32 pointer-events-none rotate-180">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="0,0 100,0 0,100" fill="#007AFF" opacity="0.3" />
          <line x1="0" y1="0" x2="100" y2="100" stroke="#000" strokeWidth="2" />
        </svg>
      </div>
    </>
  )
}


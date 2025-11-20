import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Star, Trophy, Gift } from 'lucide-react'
import { useEasterEgg } from '../contexts/EasterEggContext'

export default function SecretPage() {
  const { discoveredEggs, isComicMode } = useEasterEgg()

  const allEggs = [
    { id: 'icon-combo', name: 'Icon Combo Master', description: 'Clicked nav icons in the secret order!' },
    { id: 'konami-code', name: 'Konami Commander', description: 'Typed "konami" in the search!' },
    { id: 'heart-double-click', name: 'Love Finder', description: 'Double-clicked the heart in footer!' },
    { id: 'hero-banner', name: 'Hero Awakener', description: 'Double-clicked the hero banner!' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className={`min-h-screen py-12 px-4 ${isComicMode ? 'grayscale' : ''}`}
    >
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ y: -100, rotate: -10 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ type: 'spring', bounce: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-gradient-to-r from-comic-red via-comic-yellow to-comic-blue p-8 comic-border-thick">
            <motion.h1
              animate={{
                textShadow: [
                  '3px 3px 0 #000',
                  '6px 6px 0 #000',
                  '3px 3px 0 #000',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-7xl md:text-9xl font-comic text-white comic-text-shadow"
            >
              SECRET UNLOCKED!
            </motion.h1>
          </div>

          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
            className="text-8xl mt-8"
          >
            🎉
          </motion.div>

          <p className="text-2xl font-body text-gray-700 mt-6">
            You've discovered the hidden Comic Collection page! Here's your progress:
          </p>
        </motion.div>

        {/* Easter Eggs Collection */}
        <div className="mb-12">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="mb-8"
          >
            <h2 className="text-4xl font-comic text-comic-black mb-4">
              YOUR COLLECTION ({discoveredEggs.length}/{allEggs.length})
            </h2>
            <div className="h-3 bg-comic-purple comic-border w-48" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {allEggs.map((egg, index) => {
              const isDiscovered = discoveredEggs.includes(egg.id)
              
              return (
                <motion.div
                  key={egg.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={isDiscovered ? { scale: 1.05, rotate: 2 } : {}}
                  className={`p-6 comic-border-thick ${
                    isDiscovered
                      ? 'bg-gradient-to-br from-comic-yellow to-comic-orange'
                      : 'bg-gray-200'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`text-4xl ${!isDiscovered && 'grayscale blur-sm'}`}>
                      {isDiscovered ? <Trophy className="text-comic-red" size={48} /> : '🔒'}
                    </div>

                    <div className="flex-grow">
                      <h3
                        className={`text-2xl font-comic mb-2 ${
                          isDiscovered ? 'text-comic-black' : 'text-gray-500'
                        }`}
                      >
                        {isDiscovered ? egg.name : '???'}
                      </h3>
                      <p
                        className={`font-body ${
                          isDiscovered ? 'text-gray-800' : 'text-gray-400 italic'
                        }`}
                      >
                        {isDiscovered ? egg.description : 'Keep exploring to unlock!'}
                      </p>
                    </div>

                    {isDiscovered && (
                      <motion.div
                        animate={{ rotate: [0, 20, -20, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Star className="text-comic-red fill-comic-red" size={32} />
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Achievement Status */}
        {discoveredEggs.length === allEggs.length ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.6 }}
            className="bg-gradient-to-r from-comic-red via-comic-yellow to-comic-blue p-8 comic-border-thick text-center"
          >
            <div className="text-8xl mb-4">🏆</div>
            <h2 className="text-5xl font-comic text-white comic-text-shadow mb-4">
              ULTIMATE HERO!
            </h2>
            <p className="text-2xl font-body text-white">
              You've found all the easter eggs! You're a true superhero explorer! 🦸‍♂️
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white p-8 comic-border-thick text-center"
          >
            <Gift size={64} className="mx-auto mb-4 text-comic-blue" />
            <h3 className="text-3xl font-comic text-comic-black mb-4">
              KEEP EXPLORING!
            </h3>
            <p className="text-xl font-body text-gray-700 mb-6">
              You've found {discoveredEggs.length} out of {allEggs.length} easter eggs. There are
              more secrets waiting to be discovered!
            </p>

            <div className="h-6 bg-gray-200 comic-border overflow-hidden max-w-md mx-auto">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(discoveredEggs.length / allEggs.length) * 100}%` }}
                transition={{ duration: 1 }}
                className="h-full bg-gradient-to-r from-comic-blue to-comic-purple"
              />
            </div>
          </motion.div>
        )}

        {/* Back Button */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.1, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-comic-red text-white font-comic text-2xl comic-border-thick hover:shadow-comic-lg"
            >
              ← BACK TO ADVENTURE
            </motion.button>
          </Link>
        </motion.div>

        {/* Hints */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 p-6 bg-comic-yellow/30 comic-border"
        >
          <h4 className="text-2xl font-comic text-comic-black mb-3">💡 HINTS:</h4>
          <ul className="font-body text-gray-800 space-y-2">
            <li>→ Try double-clicking interesting elements</li>
            <li>→ Type special keywords in the search</li>
            <li>→ Click navigation items in a specific order</li>
            <li>→ Explore all pages thoroughly!</li>
          </ul>
        </motion.div>
      </div>
    </motion.div>
  )
}


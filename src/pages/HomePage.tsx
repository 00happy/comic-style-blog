import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Zap, Sparkles, Rocket } from 'lucide-react'
import ArticleCard from '../components/ArticleCard'
import { articles } from '../data/mockData'
import { useDoubleClick } from '../hooks/useDoubleClick'
import { useEasterEgg } from '../contexts/EasterEggContext'

export default function HomePage() {
  const { discoverEgg, showSoundEffect } = useEasterEgg()
  const latestArticles = articles.slice(0, 3)

  const handleHeroDoubleClick = useDoubleClick(() => {
    discoverEgg('hero-banner')
    showSoundEffect('SUPER!')
    document.body.classList.add('animate-glitch')
    setTimeout(() => document.body.classList.remove('animate-glitch'), 500)
  })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-comic-yellow via-comic-orange to-comic-red overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 halftone-bg" />
        </div>

        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="text-center"
            onDoubleClick={handleHeroDoubleClick}
          >
            {/* Main Title */}
            <motion.div
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <h1 className="text-7xl md:text-9xl font-comic text-white comic-text-shadow mb-4">
                BOOM!
              </h1>
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-comic text-comic-black mb-6">
              WELCOME TO THE <br />
              <span className="text-white">SUPERHERO DEV BLOG!</span>
            </h2>

            <p className="text-xl md:text-2xl font-body text-comic-black/80 mb-8 max-w-2xl mx-auto">
              Join Captain Code on epic adventures through the world of web development, design,
              and technology! 🦸‍♂️
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/articles">
                <motion.button
                  whileHover={{ scale: 1.1, rotate: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-comic-blue text-white font-comic text-xl comic-border-thick hover:shadow-comic-lg flex items-center gap-2"
                >
                  <Zap size={24} />
                  START READING!
                </motion.button>
              </Link>

              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-comic-black font-comic text-xl comic-border-thick hover:shadow-comic-lg flex items-center gap-2"
                >
                  <Sparkles size={24} />
                  MEET THE HERO
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 360],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-10 right-10 text-6xl"
        >
          💥
        </motion.div>

        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -360],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute bottom-10 left-10 text-6xl"
        >
          ⚡
        </motion.div>
      </section>

      {/* Latest Articles Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12 relative"
          >
            <div className="inline-block">
              <h2 className="text-5xl md:text-7xl font-comic text-comic-black mb-2">
                LATEST ADVENTURES!
              </h2>
              <div className="h-2 bg-comic-red comic-border" />
            </div>
            
            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="absolute -right-10 top-0 text-4xl font-comic text-comic-red"
            >
              →
            </motion.div>
          </motion.div>

          {/* Articles Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {latestArticles.map((article, index) => (
              <ArticleCard key={article.id} article={article} index={index} />
            ))}
          </div>

          {/* View All Link */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link to="/articles">
              <motion.button
                whileHover={{ scale: 1.1, rotate: 2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-comic-purple text-white font-comic text-2xl comic-border-thick hover:shadow-comic-lg inline-flex items-center gap-3"
              >
                <Rocket size={28} />
                VIEW ALL STORIES!
                <Rocket size={28} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-comic-blue text-white">
        <div className="container mx-auto">
          <motion.h2
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-comic text-center mb-16 comic-text-shadow"
          >
            WHY JOIN US?
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🦸‍♂️',
                title: 'HEROIC CONTENT',
                description: 'Quality articles that save you from confusion and level up your skills!',
              },
              {
                icon: '💪',
                title: 'POWER-UPS',
                description: 'Tutorials and tips that give you superpowers in web development!',
              },
              {
                icon: '🎨',
                title: 'EPIC DESIGN',
                description: 'Learn design techniques that make your projects look absolutely stunning!',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="bg-white text-comic-black p-8 comic-border-thick hover:shadow-comic-lg"
              >
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-comic mb-3">{feature.title}</h3>
                <p className="font-body text-gray-700">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hint about Easter Eggs */}
      <section className="py-12 px-4 bg-comic-yellow">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="container mx-auto text-center"
        >
          <p className="text-2xl font-comic text-comic-black">
            🥚 PSST! Try double-clicking things around the site... You might discover something special! 🎉
          </p>
        </motion.div>
      </section>
    </motion.div>
  )
}


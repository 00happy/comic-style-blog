import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, BookOpen, Archive, User, Search } from 'lucide-react'
import { useState } from 'react'
import { useClickCombo } from '../hooks/useClickCombo'
import { useEasterEgg } from '../contexts/EasterEggContext'

export default function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const navigate = useNavigate()
  const { discoverEgg, showSoundEffect } = useEasterEgg()

  // Easter Egg: Click icons in specific order to unlock secret page
  useClickCombo(['nav-home', 'nav-articles', 'nav-archive', 'nav-about', 'nav-home'], () => {
    discoverEgg('icon-combo')
    showSoundEffect('UNLOCKED!')
    setTimeout(() => navigate('/secret-comics'), 500)
  })

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 bg-comic-yellow comic-border-thick border-t-0 border-x-0"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/">
            <motion.div
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3"
            >
              <div className="w-12 h-12 bg-comic-red comic-border rounded-full flex items-center justify-center">
                <span className="text-2xl">💥</span>
              </div>
              <div>
                <h1 className="text-3xl font-comic text-comic-black leading-none">
                  COMIC BLOG
                </h1>
                <p className="text-xs font-body text-comic-black/70">Superhero Dev Stories</p>
              </div>
            </motion.div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {[
              { id: 'nav-home', icon: Home, label: 'Home', path: '/' },
              { id: 'nav-articles', icon: BookOpen, label: 'Articles', path: '/articles' },
              { id: 'nav-archive', icon: Archive, label: 'Archive', path: '/archive' },
              { id: 'nav-about', icon: User, label: 'About', path: '/about' },
            ].map((item) => (
              <Link key={item.id} to={item.path}>
                <motion.button
                  id={item.id}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 py-2 bg-white comic-border hover:shadow-comic-hover transition-all"
                >
                  <item.icon size={18} />
                  <span className="font-body font-bold">{item.label}</span>
                </motion.button>
              </Link>
            ))}
          </nav>

          {/* Search Button */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="w-10 h-10 bg-comic-blue comic-border rounded-full flex items-center justify-center hover:shadow-comic-hover"
          >
            <Search size={20} className="text-white" />
          </motion.button>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-4"
          >
            <input
              type="text"
              placeholder="Search for articles... (Try typing 'konami')"
              className="w-full px-4 py-3 comic-border bg-white font-body text-lg focus:outline-none focus:shadow-comic-hover"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.target as HTMLInputElement).value.toLowerCase() === 'konami') {
                  discoverEgg('konami-code')
                  showSoundEffect('KONAMI!')
                  setTimeout(() => navigate('/secret-comics'), 500)
                }
              }}
            />
          </motion.div>
        )}
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden flex justify-around py-2 border-t-2 border-comic-black bg-comic-yellow/90">
        {[
          { id: 'nav-home-mobile', icon: Home, path: '/' },
          { id: 'nav-articles-mobile', icon: BookOpen, path: '/articles' },
          { id: 'nav-archive-mobile', icon: Archive, path: '/archive' },
          { id: 'nav-about-mobile', icon: User, path: '/about' },
        ].map((item) => (
          <Link key={item.id} to={item.path}>
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="p-2 hover:bg-white rounded-full transition-colors"
            >
              <item.icon size={24} />
            </motion.button>
          </Link>
        ))}
      </div>
    </motion.header>
  )
}


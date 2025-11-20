import { motion } from 'framer-motion'
import { Github, Twitter, Linkedin, Heart } from 'lucide-react'
import { useDoubleClick } from '../hooks/useDoubleClick'
import { useEasterEgg } from '../contexts/EasterEggContext'

export default function Footer() {
  const { discoverEgg, showSoundEffect, toggleComicMode } = useEasterEgg()

  const handleHeartDoubleClick = useDoubleClick(() => {
    discoverEgg('heart-double-click')
    showSoundEffect('LOVE!')
    toggleComicMode()
  })

  return (
    <footer className="relative z-10 mt-20 bg-comic-black text-white comic-border-thick border-x-0 border-b-0">
      <div className="container mx-auto px-4 py-12">
        {/* Comic decorations */}
        <div className="absolute top-0 left-10 transform -translate-y-1/2">
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-4xl font-comic text-comic-yellow comic-text-shadow"
          >
            POW!
          </motion.div>
        </div>

        <div className="absolute top-0 right-10 transform -translate-y-1/2">
          <motion.div
            animate={{ rotate: [0, -5, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            className="text-4xl font-comic text-comic-red comic-text-shadow"
          >
            BAM!
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-2xl font-comic text-comic-yellow mb-4">ABOUT US</h3>
            <p className="font-body text-white/80">
              A superhero-themed blog dedicated to sharing amazing stories about web development,
              design, and technology. Join our adventure! 🦸‍♂️
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-2xl font-comic text-comic-yellow mb-4">QUICK LINKS</h3>
            <ul className="space-y-2 font-body">
              <li>
                <a href="/articles" className="hover:text-comic-yellow transition-colors">
                  → All Articles
                </a>
              </li>
              <li>
                <a href="/archive" className="hover:text-comic-yellow transition-colors">
                  → Archive
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-comic-yellow transition-colors">
                  → About Author
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-2xl font-comic text-comic-yellow mb-4">FOLLOW US</h3>
            <div className="flex gap-4">
              {[
                { Icon: Github, color: 'bg-white', hoverColor: 'hover:bg-comic-yellow' },
                { Icon: Twitter, color: 'bg-comic-blue', hoverColor: 'hover:bg-comic-red' },
                { Icon: Linkedin, color: 'bg-comic-blue', hoverColor: 'hover:bg-comic-purple' },
              ].map(({ Icon, color, hoverColor }, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-12 h-12 ${color} ${hoverColor} comic-border rounded-full flex items-center justify-center transition-colors`}
                >
                  <Icon size={24} className="text-comic-black" />
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t-2 border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-white/60 text-center md:text-left">
            © 2024 Comic Blog. Made with{' '}
            <motion.button
              onClick={handleHeartDoubleClick}
              whileHover={{ scale: 1.2 }}
              className="inline-flex items-center"
            >
              <Heart size={16} className="inline text-comic-red fill-comic-red mx-1" />
            </motion.button>
            by Captain Code
          </p>

          <div className="flex items-center gap-4">
            <span className="font-body text-white/60">🥚 Easter Eggs: Try double-clicking things!</span>
          </div>
        </div>
      </div>
    </footer>
  )
}


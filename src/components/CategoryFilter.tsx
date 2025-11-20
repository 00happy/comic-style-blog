import { motion } from 'framer-motion'
import { categories } from '../data/mockData'
import { useEasterEgg } from '../contexts/EasterEggContext'

interface CategoryFilterProps {
  activeCategory: string
  onCategoryChange: (category: string) => void
}

export default function CategoryFilter({ activeCategory, onCategoryChange }: CategoryFilterProps) {
  const { showSoundEffect } = useEasterEgg()

  const handleCategoryClick = (categoryId: string) => {
    onCategoryChange(categoryId)
    const effects = ['ZAP!', 'BOOM!', 'POW!', 'BANG!', 'WHAM!']
    showSoundEffect(effects[Math.floor(Math.random() * effects.length)])
  }

  return (
    <div className="flex flex-wrap gap-3 mb-12">
      <motion.button
        whileHover={{ scale: 1.05, rotate: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => handleCategoryClick('all')}
        className={`px-6 py-3 font-comic text-lg comic-border transition-all ${
          activeCategory === 'all'
            ? 'bg-comic-red text-white shadow-comic-hover'
            : 'bg-white text-comic-black hover:shadow-comic'
        }`}
      >
        ALL STORIES 🦸
      </motion.button>

      {categories.map((category) => (
        <motion.button
          key={category.id}
          whileHover={{ scale: 1.05, rotate: 2 }}
          whileTap={{ scale: 0.95, rotate: -2 }}
          animate={activeCategory === category.id ? { scale: [1, 1.1, 1] } : {}}
          onClick={() => handleCategoryClick(category.id)}
          style={{ backgroundColor: activeCategory === category.id ? category.color : 'white' }}
          className={`px-6 py-3 font-comic text-lg comic-border transition-all ${
            activeCategory === category.id
              ? 'text-white shadow-comic-hover'
              : 'text-comic-black hover:shadow-comic'
          }`}
        >
          {category.icon} {category.name}
        </motion.button>
      ))}
    </div>
  )
}


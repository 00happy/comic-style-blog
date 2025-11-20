import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Clock, Tag, ArrowRight } from 'lucide-react'
import { Article } from '../types'
import { useEasterEgg } from '../contexts/EasterEggContext'

interface ArticleCardProps {
  article: Article
  index: number
}

export default function ArticleCard({ article, index }: ArticleCardProps) {
  const { showSoundEffect } = useEasterEgg()

  const categoryColors: Record<string, string> = {
    tech: 'bg-comic-blue',
    design: 'bg-comic-pink',
    tutorial: 'bg-comic-green',
    news: 'bg-comic-orange',
    opinion: 'bg-comic-purple',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: -5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        type: 'spring',
        stiffness: 100,
      }}
      whileHover={{
        scale: 1.05,
        rotate: 2,
        transition: { duration: 0.2 },
      }}
      className="group"
    >
      <Link to={`/article/${article.id}`}>
        <motion.div
          className="bg-white comic-border hover:comic-border-thick transition-all overflow-hidden cursor-pointer"
          onClick={() => showSoundEffect('CLICK!')}
        >
          {/* Image Container */}
          <div className="relative h-48 overflow-hidden">
            <motion.img
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
              src={article.coverImage}
              alt={article.title}
              className="w-full h-full object-cover"
            />
            
            {/* Category Badge */}
            <div className={`absolute top-3 left-3 ${categoryColors[article.category]} comic-border px-3 py-1`}>
              <span className="font-comic text-white text-sm">{article.category.toUpperCase()}</span>
            </div>

            {/* Hover Sound Effect */}
            <motion.div
              initial={{ scale: 0, rotate: -45 }}
              whileHover={{ scale: 1, rotate: 0 }}
              className="absolute top-3 right-3 text-3xl font-comic text-comic-yellow comic-text-shadow opacity-0 group-hover:opacity-100 transition-opacity"
            >
              POW!
            </motion.div>
          </div>

          {/* Content */}
          <div className="p-5">
            {/* Title */}
            <h3 className="text-2xl font-comic text-comic-black mb-2 group-hover:text-comic-red transition-colors">
              {article.title}
            </h3>

            {/* Excerpt */}
            <p className="font-body text-gray-700 mb-4 line-clamp-2">{article.excerpt}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 px-2 py-1 bg-comic-yellow/20 comic-border text-xs font-body"
                >
                  <Tag size={12} />
                  {tag}
                </span>
              ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t-2 border-comic-black">
              <div className="flex items-center gap-4 text-sm font-body text-gray-600">
                <span className="flex items-center gap-1">
                  <Clock size={14} />
                  {article.readTime} min read
                </span>
                <span>{new Date(article.date).toLocaleDateString()}</span>
              </div>

              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center gap-1 text-comic-red font-comic"
              >
                READ <ArrowRight size={18} />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}


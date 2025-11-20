import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, Calendar, Tag, User } from 'lucide-react'
import { articles } from '../data/mockData'
import { useEffect } from 'react'
import { useEasterEgg } from '../contexts/EasterEggContext'

export default function ArticleDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { showSoundEffect } = useEasterEgg()
  const article = articles.find((a) => a.id === id)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-comic text-comic-red mb-4">OOPS!</h1>
          <p className="text-2xl font-body mb-8">Article not found!</p>
          <Link to="/articles">
            <button className="px-6 py-3 bg-comic-blue text-white font-comic comic-border">
              ← BACK TO ARTICLES
            </button>
          </Link>
        </div>
      </div>
    )
  }

  const categoryColors: Record<string, string> = {
    tech: 'bg-comic-blue',
    design: 'bg-comic-pink',
    tutorial: 'bg-comic-green',
    news: 'bg-comic-orange',
    opinion: 'bg-comic-purple',
  }

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      {/* Back Button */}
      <div className="sticky top-20 z-40 bg-white/90 backdrop-blur comic-border border-x-0 border-t-0 py-4">
        <div className="container mx-auto px-4">
          <motion.button
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              showSoundEffect('BACK!')
              setTimeout(() => navigate(-1), 300)
            }}
            className="flex items-center gap-2 px-4 py-2 bg-comic-red text-white font-comic comic-border hover:shadow-comic"
          >
            <ArrowLeft size={20} />
            BACK
          </motion.button>
        </div>
      </div>

      {/* Hero Image */}
      <motion.div
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative h-96 overflow-hidden comic-border border-x-0"
      >
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-comic-black to-transparent" />
        
        {/* Category Badge */}
        <motion.div
          initial={{ x: -100 }}
          animate={{ x: 0 }}
          transition={{ delay: 0.5 }}
          className={`absolute top-8 left-8 ${categoryColors[article.category]} comic-border-thick px-6 py-3`}
        >
          <span className="font-comic text-white text-2xl">
            {article.category.toUpperCase()}
          </span>
        </motion.div>

        {/* Sound Effect */}
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.7, type: 'spring' }}
          className="absolute top-8 right-8 text-6xl font-comic text-comic-yellow comic-text-shadow"
        >
          BOOM!
        </motion.div>
      </motion.div>

      {/* Article Content */}
      <div className="container mx-auto px-4 py-12">
        <motion.article
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-comic text-comic-black mb-6 leading-tight">
            {article.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b-2 border-comic-black">
            <div className="flex items-center gap-2 font-body text-gray-600">
              <User size={20} />
              <span className="font-bold text-comic-black">{article.author}</span>
            </div>
            <div className="flex items-center gap-2 font-body text-gray-600">
              <Calendar size={20} />
              {new Date(article.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </div>
            <div className="flex items-center gap-2 font-body text-gray-600">
              <Clock size={20} />
              {article.readTime} min read
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-3 mb-12">
            {article.tags.map((tag) => (
              <motion.span
                key={tag}
                whileHover={{ scale: 1.1, rotate: 3 }}
                className="flex items-center gap-2 px-4 py-2 bg-comic-yellow comic-border font-body font-bold"
              >
                <Tag size={16} />
                {tag}
              </motion.span>
            ))}
          </div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="prose prose-lg max-w-none font-body"
          >
            <div className="bg-white p-8 comic-border shadow-comic-lg">
              {article.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('# ')) {
                  return (
                    <h1 key={index} className="text-5xl font-comic text-comic-black mb-6 mt-8">
                      {paragraph.replace('# ', '')}
                    </h1>
                  )
                } else if (paragraph.startsWith('## ')) {
                  return (
                    <h2 key={index} className="text-4xl font-comic text-comic-blue mb-4 mt-6">
                      {paragraph.replace('## ', '')}
                    </h2>
                  )
                } else if (paragraph.startsWith('### ')) {
                  return (
                    <h3 key={index} className="text-3xl font-comic text-comic-red mb-3 mt-4">
                      {paragraph.replace('### ', '')}
                    </h3>
                  )
                } else if (paragraph.match(/^\d+\./)) {
                  return (
                    <div key={index} className="my-4 pl-6">
                      <p className="text-lg leading-relaxed">{paragraph}</p>
                    </div>
                  )
                } else if (paragraph.startsWith('- ')) {
                  return (
                    <div key={index} className="my-2 pl-6">
                      <p className="text-lg leading-relaxed">{paragraph}</p>
                    </div>
                  )
                } else {
                  return (
                    <p key={index} className="text-lg leading-relaxed mb-4 text-gray-800">
                      {paragraph}
                    </p>
                  )
                }
              })}
            </div>
          </motion.div>

          {/* Related Articles */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 pt-12 border-t-4 border-comic-black"
          >
            <h2 className="text-4xl font-comic text-comic-black mb-8">
              MORE ADVENTURES! →
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              {articles
                .filter((a) => a.id !== article.id)
                .slice(0, 3)
                .map((relatedArticle) => (
                  <Link key={relatedArticle.id} to={`/article/${relatedArticle.id}`}>
                    <motion.div
                      whileHover={{ scale: 1.05, rotate: 2 }}
                      className="bg-white comic-border hover:shadow-comic p-4"
                    >
                      <img
                        src={relatedArticle.coverImage}
                        alt={relatedArticle.title}
                        className="w-full h-32 object-cover mb-3 comic-border"
                      />
                      <h3 className="font-comic text-xl text-comic-black mb-2">
                        {relatedArticle.title}
                      </h3>
                      <p className="font-body text-sm text-gray-600 line-clamp-2">
                        {relatedArticle.excerpt}
                      </p>
                    </motion.div>
                  </Link>
                ))}
            </div>
          </motion.div>
        </motion.article>
      </div>
    </motion.div>
  )
}


import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Calendar } from 'lucide-react'
import { articles } from '../data/mockData'

export default function ArchivePage() {
  // Group articles by year and month
  const groupedArticles = articles.reduce((acc, article) => {
    const date = new Date(article.date)
    const year = date.getFullYear()
    const month = date.toLocaleDateString('en-US', { month: 'long' })
    const key = `${year}-${month}`

    if (!acc[key]) {
      acc[key] = {
        year,
        month,
        articles: [],
      }
    }

    acc[key].articles.push(article)
    return acc
  }, {} as Record<string, { year: number; month: string; articles: typeof articles }>)

  const sortedGroups = Object.values(groupedArticles).sort((a, b) => {
    if (a.year !== b.year) return b.year - a.year
    return new Date(`${a.month} 1, ${a.year}`).getMonth() - new Date(`${b.month} 1, ${b.year}`).getMonth()
  })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-12 px-4"
    >
      <div className="container mx-auto max-w-4xl">
        {/* Page Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-12"
        >
          <h1 className="text-6xl md:text-8xl font-comic text-comic-black mb-4">
            ARCHIVE!
          </h1>
          <div className="h-3 bg-comic-purple comic-border w-48 mb-6" />
          
          <p className="text-xl font-body text-gray-700">
            Browse through our entire collection of epic adventures! 📚
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-comic-black" />

          {sortedGroups.map((group, groupIndex) => (
            <motion.div
              key={`${group.year}-${group.month}`}
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: groupIndex * 0.1 }}
              className="mb-12 relative"
            >
              {/* Date Marker */}
              <div className="flex items-center mb-6">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-16 h-16 bg-comic-red comic-border-thick rounded-full flex items-center justify-center relative z-10"
                >
                  <Calendar className="text-white" size={28} />
                </motion.div>
                
                <div className="ml-6">
                  <h2 className="text-4xl font-comic text-comic-black">
                    {group.month} {group.year}
                  </h2>
                  <p className="font-body text-gray-600">
                    {group.articles.length} article{group.articles.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>

              {/* Articles List */}
              <div className="ml-24 space-y-4">
                {group.articles.map((article, articleIndex) => (
                  <Link key={article.id} to={`/article/${article.id}`}>
                    <motion.div
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: groupIndex * 0.1 + articleIndex * 0.05 }}
                      whileHover={{ scale: 1.02, x: 10 }}
                      className="bg-white comic-border p-6 hover:shadow-comic transition-all"
                    >
                      <div className="flex items-start gap-4">
                        <img
                          src={article.coverImage}
                          alt={article.title}
                          className="w-24 h-24 object-cover comic-border flex-shrink-0"
                        />
                        
                        <div className="flex-grow">
                          <h3 className="text-2xl font-comic text-comic-black mb-2 hover:text-comic-red transition-colors">
                            {article.title}
                          </h3>
                          
                          <p className="font-body text-gray-600 mb-3 line-clamp-2">
                            {article.excerpt}
                          </p>
                          
                          <div className="flex items-center gap-4 text-sm font-body text-gray-500">
                            <span className="px-3 py-1 bg-comic-yellow/30 comic-border">
                              {article.category}
                            </span>
                            <span>{new Date(article.date).toLocaleDateString()}</span>
                            <span>{article.readTime} min read</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Total Count */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          className="mt-12 p-8 bg-comic-yellow comic-border-thick text-center"
        >
          <p className="text-3xl font-comic text-comic-black">
            🎉 Total: {articles.length} EPIC ADVENTURES! 🎉
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}


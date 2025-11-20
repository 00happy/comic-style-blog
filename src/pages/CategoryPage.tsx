import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ArticleCard from '../components/ArticleCard'
import { articles, categories } from '../data/mockData'
import { ArrowLeft } from 'lucide-react'

export default function CategoryPage() {
  const { category } = useParams()
  const categoryData = categories.find((c) => c.id === category)
  const filteredArticles = articles.filter((article) => article.category === category)

  if (!categoryData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-comic text-comic-red mb-4">OOPS!</h1>
          <p className="text-2xl font-body mb-8">Category not found!</p>
          <Link to="/articles">
            <button className="px-6 py-3 bg-comic-blue text-white font-comic comic-border">
              ← BACK TO ARTICLES
            </button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-12 px-4"
    >
      <div className="container mx-auto">
        {/* Back Link */}
        <Link to="/articles">
          <motion.button
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 mb-8 bg-white comic-border hover:shadow-comic font-body font-bold"
          >
            <ArrowLeft size={20} />
            Back to All Articles
          </motion.button>
        </Link>

        {/* Category Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-12"
        >
          <div
            className="inline-block px-8 py-4 comic-border-thick mb-6"
            style={{ backgroundColor: categoryData.color }}
          >
            <h1 className="text-6xl md:text-8xl font-comic text-white">
              {categoryData.icon} {categoryData.name}
            </h1>
          </div>
          
          <p className="text-xl font-body text-gray-700">
            Showing {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''} in
            this category
          </p>
        </motion.div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article, index) => (
              <ArticleCard key={article.id} article={article} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-center py-20"
          >
            <div className="text-8xl mb-4">😢</div>
            <h3 className="text-4xl font-comic text-comic-black mb-4">NO STORIES YET!</h3>
            <p className="text-xl font-body text-gray-600">
              Check back soon for more adventures!
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}


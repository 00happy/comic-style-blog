import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import ArticleListPage from './pages/ArticleListPage'
import ArticleDetailPage from './pages/ArticleDetailPage'
import CategoryPage from './pages/CategoryPage'
import ArchivePage from './pages/ArchivePage'
import AboutPage from './pages/AboutPage'
import SecretPage from './pages/SecretPage'
import { EasterEggProvider } from './contexts/EasterEggContext'

function App() {
  return (
    <Router>
      <EasterEggProvider>
        <Layout>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/articles" element={<ArticleListPage />} />
              <Route path="/article/:id" element={<ArticleDetailPage />} />
              <Route path="/category/:category" element={<CategoryPage />} />
              <Route path="/archive" element={<ArchivePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/secret-comics" element={<SecretPage />} />
            </Routes>
          </AnimatePresence>
        </Layout>
      </EasterEggProvider>
    </Router>
  )
}

export default App


import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import NotFound from './pages/NotFound'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'

const App = () => {
  return (
    <div className="app-container">
      {/* Premium Glass Header / Nav */}
      <Header />

      {/* Main Page Content Wrapper */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Premium Footer */}
      <Footer />
    </div>
  )
}

export default App

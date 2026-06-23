import { Link } from 'react-router-dom'
import { Truck, ShieldCheck, RotateCcw, ArrowRight, Laptop, Gem, User, UserCheck } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

export default function HomePage() {
  // Let's filter top 4 products with rating >= 4.5 to display as featured
  const featuredProducts = products
    .filter(p => p.rating && p.rating.rate >= 4.5)
    .slice(0, 4)

  const categories = [
    {
      name: "electronics",
      label: "Electronics",
      icon: <Laptop size={20} />,
      color: "var(--accent-secondary)",
      count: products.filter(p => p.category === "electronics").length
    },
    {
      name: "jewelery",
      label: "Jewelery",
      icon: <Gem size={20} />,
      color: "var(--accent-tertiary)",
      count: products.filter(p => p.category === "jewelery").length
    },
    {
      name: "men's clothing",
      label: "Men's Clothing",
      icon: <User size={20} />,
      color: "var(--accent-primary)",
      count: products.filter(p => p.category === "men's clothing").length
    },
    {
      name: "women's clothing",
      label: "Women's Clothing",
      icon: <UserCheck size={20} />,
      color: "#ec4899", // custom pink
      count: products.filter(p => p.category === "women's clothing").length
    }
  ]

  return (
    <div className="animated-fadeIn">
      {/* Hero Section */}
      <HeroSection />

      {/* Categories Section */}
      <section className="home-section-spacing">
        <h2 className="section-title">Shop by <span className="gradient-text">Category</span></h2>
        <p className="section-subtitle">
          Find exactly what you need. Browse our handpicked product suites organized by category.
        </p>

        <div className="categories-grid">
          {categories.map((cat, idx) => (
            <Link 
              key={idx} 
              to={`/products?category=${encodeURIComponent(cat.name)}`} 
              className="glass-panel category-card"
            >
              <div 
                className="category-card-bg-glow" 
                style={{ backgroundColor: cat.color }}
              ></div>
              <div style={{
                position: 'relative', 
                zIndex: 2,
                color: cat.color,
                marginBottom: '1rem',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.05)'
              }}>
                {cat.icon}
              </div>
              <h3 className="category-title" style={{ color: 'var(--text-primary)' }}>
                {cat.label}
              </h3>
              <span className="category-count">{cat.count} Products</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="home-section-spacing">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2rem' }}>
          <h2 className="section-title" style={{ margin: 0, textAlign: 'left' }}>
            Featured <span className="gradient-text">Drops</span>
          </h2>
          <Link to="/products" className="detail-back-link" style={{ margin: 0 }}>
            See All Products <ArrowRight size={14} />
          </Link>
        </div>

        <div className="products-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Features/Why Shop With Us Section */}
      <section className="home-section-spacing" style={{
        background: 'radial-gradient(ellipse at center, rgba(157, 78, 221, 0.05) 0%, rgba(0, 0, 0, 0) 75%)',
        padding: '4rem 2rem',
        borderRadius: '24px',
        border: '1px solid var(--border-light)'
      }}>
        <h2 className="section-title">The <span className="gradient-text">Aura</span> Promise</h2>
        <p className="section-subtitle">
          We combine cutting-edge technology with high-quality curation to deliver an unparalleled online shopping experience.
        </p>

        <div className="features-grid">
          {/* Card 1 */}
          <div className="glass-panel feature-card">
            <div className="feature-icon-wrapper">
              <Truck size={24} />
            </div>
            <h3 className="feature-title">Free Express Shipping</h3>
            <p className="feature-desc">
              Enjoy premium global logistics. Every order is packed with care and shipped express, free of charge.
            </p>
          </div>

          {/* Card 2 */}
          <div className="glass-panel feature-card">
            <div className="feature-icon-wrapper" style={{ color: 'var(--accent-secondary)', borderColor: 'rgba(6, 182, 212, 0.2)', background: 'rgba(6, 182, 212, 0.1)' }}>
              <ShieldCheck size={24} />
            </div>
            <h3 className="feature-title">Secure Decrypted Payments</h3>
            <p className="feature-desc">
              Your security is our absolute priority. We use 256-bit bank-grade encryption to secure all checkout sessions.
            </p>
          </div>

          {/* Card 3 */}
          <div className="glass-panel feature-card">
            <div className="feature-icon-wrapper" style={{ color: 'var(--accent-tertiary)', borderColor: 'rgba(236, 72, 153, 0.2)', background: 'rgba(236, 72, 153, 0.1)' }}>
              <RotateCcw size={24} />
            </div>
            <h3 className="feature-title">30-Day Premium Return</h3>
            <p className="feature-desc">
              Not entirely in love with your purchase? Send it back in its original condition within 30 days for a zero-hassle refund.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

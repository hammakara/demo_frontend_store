import { Link } from 'react-router-dom'
import { ArrowRight, Star, Sparkles, TrendingUp } from 'lucide-react'
import { products } from '../data/products'

export default function HeroSection() {
  // Let's use the ultra-premium curved monitor (ID 14) or Cotton Jacket (ID 3) as our hero card product
  const heroProduct = products.find(p => p.id === 14) || products[0]

  return (
    <section className="hero-wrapper">
      {/* Left Column: Copy & Actions */}
      <div className="hero-content animated-slideUp">
        <div className="hero-tagline">
          <span className="badge badge-violet">
            <Sparkles size={12} style={{ marginRight: '0.25rem' }} />
            New Season Collection
          </span>
        </div>
        <h1 className="hero-title">
          Experience <span className="gradient-text">Design</span> & Technology Combined
        </h1>
        <p className="hero-description">
          Discover a curated universe of premium lifestyle accessories, handpicked apparel, and high-performance electronics designed to elevate your everyday routines.
        </p>
        <div className="hero-buttons">
          <Link to="/products" className="btn btn-primary">
            Explore Shop
            <ArrowRight size={16} />
          </Link>
          <Link to="/about" className="btn btn-secondary">
            Our Story
          </Link>
        </div>
        
        {/* Statistics list */}
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-num">20+</span>
            <span className="stat-label">Luxury Products</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">99.8%</span>
            <span className="stat-label">Customer Rating</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">24h</span>
            <span className="stat-label">Global Delivery</span>
          </div>
        </div>
      </div>

      {/* Right Column: Visual Interactive Graphic */}
      <div className="hero-visual">
        <div className="hero-glowing-backdrop"></div>
        <div className="hero-card-stack">
          {/* Background sub-card 1 */}
          <div className="hero-card-sub hero-card-sub-1">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '1.25rem' }}>🔥</span>
              <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>Best Seller</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', lineHeight: 1.3 }}>
              Samsung 49" QLED Curved Monitor
            </p>
          </div>

          {/* Background sub-card 2 */}
          <div className="hero-card-sub hero-card-sub-2">
            <div style={{ display: 'flex', color: 'var(--warning)', gap: '0.15rem', marginBottom: '0.25rem' }}>
              <Star size={12} fill="var(--warning)" />
              <Star size={12} fill="var(--warning)" />
              <Star size={12} fill="var(--warning)" />
              <Star size={12} fill="var(--warning)" />
              <Star size={12} fill="var(--warning)" />
            </div>
            <span style={{ fontSize: '0.8rem', fontWeight: 800 }}>4.8 / 5.0 Rating</span>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>from 400+ reviews</p>
          </div>

          {/* Main Card */}
          <div className="hero-card-main animated-float">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge badge-cyan" style={{ fontSize: '0.65rem' }}>
                <TrendingUp size={10} style={{ marginRight: '0.2rem' }} /> Trending Now
              </span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-accent)' }}>
                ${heroProduct.price}
              </span>
            </div>
            
            {/* Display Product Image */}
            <div className="hero-card-img-placeholder" style={{ background: '#ffffff', padding: '1rem' }}>
              <img 
                src={heroProduct.image} 
                alt={heroProduct.title} 
                style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
              />
            </div>

            <div className="hero-card-footer">
              <div>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.15rem', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {heroProduct.title}
                </h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{heroProduct.category}</p>
              </div>
              <Link to={`/products/${heroProduct.id}`} className="btn btn-primary btn-icon" style={{ width: '32px', height: '32px' }} aria-label="View product detail">
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

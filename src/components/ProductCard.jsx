import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Star, ShoppingCart, Eye } from 'lucide-react'

export default function ProductCard({ product }) {
  const [added, setAdded] = useState(false)

  const handleAddToCart = (e) => {
    e.preventDefault() // prevent navigating to product page when clicking button
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  // Generate stars array based on rate
  const rate = Math.round(product.rating?.rate || 0)
  const count = product.rating?.count || 0

  return (
    <article className="glass-panel prod-card animated-fadeIn">
      {/* Product Image Wrapper */}
      <div className="prod-img-wrapper">
        {/* Category badge */}
        <span className="badge badge-violet prod-badge">
          {product.category}
        </span>
        
        <img src={product.image} alt={product.title} className="prod-img" />
        
        {/* Action Overlay */}
        <div className="prod-action-overlay">
          <Link to={`/products/${product.id}`} className="btn btn-secondary btn-icon" style={{ marginRight: '0.5rem' }} aria-label="View Details">
            <Eye size={18} />
          </Link>
          <button 
            className={`btn btn-primary btn-icon ${added ? 'btn-success' : ''}`} 
            onClick={handleAddToCart}
            style={{ background: added ? 'var(--success)' : '' }}
            aria-label="Add to cart"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>

      {/* Product Details Section */}
      <div className="prod-info">
        <span className="prod-category">{product.category}</span>
        <h3 className="prod-title">
          <Link to={`/products/${product.id}`}>{product.title}</Link>
        </h3>
        
        {/* Rating Section */}
        <div className="prod-rating">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={14} 
              className={i < rate ? "star-filled" : ""} 
              style={{ color: i < rate ? 'var(--warning)' : 'var(--text-muted)', fill: i < rate ? 'var(--warning)' : 'transparent' }}
            />
          ))}
          <span className="rating-score">{product.rating?.rate || 0}</span>
          <span className="rating-count">({count})</span>
        </div>

        {/* Price & Primary Action */}
        <div className="prod-footer">
          <span className="prod-price">${product.price.toFixed(2)}</span>
          <button 
            onClick={handleAddToCart}
            className="btn btn-secondary" 
            style={{ 
              padding: '0.4rem 0.85rem', 
              fontSize: '0.8rem',
              borderColor: added ? 'var(--success)' : '',
              color: added ? 'var(--success)' : ''
            }}
          >
            {added ? 'Added ✓' : 'Add +'}
          </button>
        </div>
      </div>
    </article>
  )
}

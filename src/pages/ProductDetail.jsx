import { useState, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Star, ShoppingBag, CreditCard, Check } from 'lucide-react'
import { products } from '../data/products'

export default function ProductDetail() {
  const { id } = useParams()
  const [added, setAdded] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [size, setSize] = useState('Medium')

  // Find product by id
  const product = useMemo(() => {
    return products.find(p => p.id === parseInt(id))
  }, [id])

  if (!product) {
    return (
      <div className="glass-panel" style={{
        margin: '4rem auto',
        maxWidth: '500px',
        padding: '3rem 2rem',
        textAlign: 'center',
        borderRadius: '16px'
      }}>
        <span style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</span>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Product Not Found</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '2.5rem' }}>
          The product you are trying to view does not exist or may have been removed.
        </p>
        <Link to="/products" className="btn btn-primary">
          <ArrowLeft size={16} /> Back to Products
        </Link>
      </div>
    )
  }

  const handleAddToCart = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const rate = Math.round(product.rating?.rate || 0)
  const count = product.rating?.count || 0

  return (
    <div className="animated-fadeIn">
      {/* Breadcrumb / Back Link */}
      <Link to="/products" className="detail-back-link">
        <ArrowLeft size={16} /> Back to Products
      </Link>

      {/* Main Grid Layout */}
      <div className="detail-layout">
        {/* Left Side: Product Image Display */}
        <div className="glass-panel detail-img-container">
          <div className="detail-img-glow"></div>
          <img src={product.image} alt={product.title} className="detail-img" />
        </div>

        {/* Right Side: Product Details Column */}
        <div className="detail-info">
          {/* Category */}
          <span className="detail-category">{product.category}</span>

          {/* Title */}
          <h1 className="detail-title">{product.title}</h1>

          {/* Rating */}
          <div className="detail-rating">
            <div style={{ display: 'flex', color: 'var(--warning)', gap: '0.15rem' }}>
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={16} 
                  className={i < rate ? "star-filled" : ""} 
                  style={{ color: i < rate ? 'var(--warning)' : 'var(--text-muted)', fill: i < rate ? 'var(--warning)' : 'transparent' }}
                />
              ))}
            </div>
            <span className="rating-score" style={{ fontSize: '0.95rem' }}>{product.rating?.rate || 0}</span>
            <span className="rating-count" style={{ fontSize: '0.95rem' }}>({count} customer reviews)</span>
          </div>

          {/* Price */}
          <div className="detail-price-box">
            <span className="detail-price">${product.price.toFixed(2)}</span>
            <span className="badge badge-cyan" style={{ fontSize: '0.7rem' }}>In Stock</span>
          </div>

          {/* Description */}
          <h4 className="detail-desc-title">Product Description</h4>
          <p className="detail-desc">{product.description}</p>

          {/* Options Selectors */}
          <div className="detail-options">
            {/* Quantity */}
            <div className="option-group">
              <span className="option-label">Quantity</span>
              <select 
                className="option-select"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
              >
                {[1, 2, 3, 4, 5].map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>

            {/* Size (Dummy Option) */}
            <div className="option-group">
              <span className="option-label">Size / Spec</span>
              <select 
                className="option-select"
                value={size}
                onChange={(e) => setSize(e.target.value)}
              >
                <option value="Small">Small / Default</option>
                <option value="Medium">Medium</option>
                <option value="Large">Large</option>
              </select>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="detail-actions">
            <button 
              className={`btn btn-primary add-cart-btn-full`}
              style={{ background: added ? 'var(--success)' : '', boxShadow: added ? '0 4px 14px rgba(16, 185, 129, 0.35)' : '' }}
              onClick={handleAddToCart}
            >
              {added ? (
                <>
                  <Check size={18} />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag size={18} />
                  Add {quantity} to Cart
                </>
              )}
            </button>

            <button 
              onClick={() => alert('Proceeding to checkout with ' + quantity + ' item(s).')} 
              className="btn btn-secondary"
              style={{ padding: '0 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <CreditCard size={18} />
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

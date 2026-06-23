import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, RefreshCw } from 'lucide-react'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  
  // States
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('featured')

  // Derived selectedCategory from URL search parameters
  const selectedCategory = searchParams.get('category') || 'all'

  // Get unique categories list from product data
  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.category))
    return ['all', ...Array.from(cats)]
  }, [])

  // Filter & Sort Logic
  const processedProducts = useMemo(() => {
    let result = [...products]

    // 1. Category Filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory)
    }

    // 2. Search Query Filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase()
      result = result.filter(p => 
        p.title.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      )
    }

    // 3. Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
    }

    return result
  }, [selectedCategory, searchQuery, sortBy])

  // Handle Category Select
  const handleCategorySelect = (category) => {
    const newParams = new URLSearchParams(searchParams)
    if (category === 'all') {
      newParams.delete('category')
    } else {
      newParams.set('category', category)
    }
    setSearchParams(newParams)
  }

  // Reset Filters
  const handleResetFilters = () => {
    setSearchQuery('')
    setSortBy('featured')
    const newParams = new URLSearchParams(searchParams)
    newParams.delete('category')
    setSearchParams(newParams)
  }

  return (
    <div className="animated-fadeIn">
      {/* Page Heading */}
      <h2 className="section-title">Explore <span className="gradient-text">Collection</span></h2>
      <p className="section-subtitle">
        Filter by premium categories, search specific products, and sort by rate or pricing details.
      </p>

      {/* Main Grid Layout */}
      <div className="products-layout">
        {/* Sidebar Filters */}
        <aside className="glass-panel products-filters-panel">
          {/* Search Box */}
          <div className="filter-section">
            <h4 className="filter-title">Search</h4>
            <div className="filter-search-box">
              <Search size={16} className="filter-search-icon" />
              <input
                type="text"
                placeholder="Search products..."
                className="filter-search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Categories list */}
          <div className="filter-section">
            <h4 className="filter-title">Categories</h4>
            <div className="filter-list">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  className={`filter-item-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => handleCategorySelect(cat)}
                >
                  <span style={{ textTransform: 'capitalize' }}>
                    {cat === 'all' ? 'All Products' : cat}
                  </span>
                  <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>
                    ({cat === 'all' 
                      ? products.length 
                      : products.filter(p => p.category === cat).length})
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Reset Action */}
          <button 
            onClick={handleResetFilters} 
            className="btn btn-secondary" 
            style={{ width: '100%', marginTop: '1rem', justifyContent: 'center', fontSize: '0.85rem' }}
          >
            <RefreshCw size={14} />
            Reset Filters
          </button>
        </aside>

        {/* Products Results */}
        <div className="products-grid-container">
          {/* Toolbar info */}
          <div className="products-toolbar">
            <span className="products-count-label">
              Showing <strong>{processedProducts.length}</strong> of {products.length} Products
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Sort by:</span>
              <select 
                className="products-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Product Cards Grid */}
          {processedProducts.length > 0 ? (
            <div className="products-grid">
              {processedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="glass-panel" style={{
              padding: '4rem 2rem',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '16px'
            }}>
              <span style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>No products found</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', maxWidth: '400px' }}>
                We couldn't find any products matching your current filters. Try resetting them or query another keyword.
              </p>
              <button onClick={handleResetFilters} className="btn btn-primary">
                View All Products
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { ShoppingBag, Search, Menu, X, Moon, Sun } from 'lucide-react'
import logo from '../assets/logo1.png'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [theme, setTheme] = useState('dark')

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    document.documentElement.setAttribute('data-theme', nextTheme)
  }

  return (
    <header className="header-glass">
      <div className="header-container">
        {/* Brand Logo */}
        <Link to="/" className="brand-logo" onClick={() => setMobileMenuOpen(false)}>
          <img src={logo} alt="AURA Logo" className="brand-logo-icon" style={{ objectFit: 'cover' }} />
          AURA
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="nav-links">
          <NavLink to="/" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            Products
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            Contact
          </NavLink>
        </nav>

        {/* Actions (Search, Cart, Theme, Mobile Toggle) */}
        <div className="header-actions">
          <button className="search-trigger-btn" aria-label="Search products">
            <Search size={16} />
            <span>Search...</span>
          </button>

          <button className="btn btn-secondary btn-icon" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <Link to="/products" className="btn btn-secondary btn-icon cart-icon-btn" aria-label="View cart">
            <ShoppingBag size={18} />
            <span className="cart-badge">3</span>
          </Link>

          <button 
            className="mobile-menu-toggle btn btn-secondary btn-icon" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="glass-panel animated-fadeIn" style={{
          position: 'fixed',
          top: 'var(--header-height)',
          left: '1rem',
          right: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          padding: '1.5rem',
          zIndex: 99,
          borderRadius: '16px',
          border: '1px solid var(--border-glow)'
        }}>
          <NavLink to="/" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
            Products
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
            Contact
          </NavLink>
        </div>
      )}
    </header>
  )
}
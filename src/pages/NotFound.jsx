import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="notfound-wrapper animated-fadeIn">
      <div className="notfound-glow"></div>
      <div className="notfound-content">
        <h1 className="notfound-code">404</h1>
        <h2 className="notfound-title">Lost in Deep Space</h2>
        <p className="notfound-desc">
          The page you are looking for has either been moved, deleted, or never existed in the first place. Let's get you back on course.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary">
            <Home size={16} /> Return Home
          </Link>
          <Link to="/products" className="btn btn-secondary">
            <ArrowLeft size={16} /> View Products
          </Link>
        </div>
      </div>
    </div>
  )
}

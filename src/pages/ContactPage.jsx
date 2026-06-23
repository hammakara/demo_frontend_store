import { useState } from 'react'
import { Mail, Phone, MapPin, Send, ShieldCheck } from 'lucide-react'

export default function ContactPage() {
  // Form states
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate API request
    setSubmitted(true)
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      subject: '',
      message: ''
    })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className="animated-fadeIn">
      {/* Main Grid Layout */}
      <div className="contact-layout">
        
        {/* Left Side: Contact Information panel */}
        <div className="contact-info-panel">
          <div className="contact-header">
            <span className="badge badge-cyan" style={{ marginBottom: '1rem' }}>Get in Touch</span>
            <h2 className="contact-title">Let's connect</h2>
            <p className="contact-subtitle">
              Have a question about a product, order shipment, or corporate collaboration? Fill out the form or write to us.
            </p>
          </div>

          <div className="contact-methods">
            {/* Address */}
            <div className="contact-method-card">
              <div className="contact-method-icon">
                <MapPin size={20} />
              </div>
              <div>
                <h5 className="contact-method-label">Headquarters</h5>
                <p className="contact-method-val">88 Obsidian Way, San Francisco, CA 94103</p>
              </div>
            </div>

            {/* Email */}
            <div className="contact-method-card">
              <div className="contact-method-icon" style={{ color: 'var(--accent-secondary)', borderColor: 'rgba(6, 182, 212, 0.2)', background: 'rgba(6, 182, 212, 0.1)' }}>
                <Mail size={20} />
              </div>
              <div>
                <h5 className="contact-method-label">Email Support</h5>
                <p className="contact-method-val">support@aurashop.design</p>
              </div>
            </div>

            {/* Phone */}
            <div className="contact-method-card">
              <div className="contact-method-icon" style={{ color: 'var(--accent-tertiary)', borderColor: 'rgba(236, 72, 153, 0.2)', background: 'rgba(236, 72, 153, 0.1)' }}>
                <Phone size={20} />
              </div>
              <div>
                <h5 className="contact-method-label">Phone Support</h5>
                <p className="contact-method-val">+1 (555) AURA-SHOP</p>
              </div>
            </div>
          </div>

          {/* Social connections */}
          <div className="contact-socials-box">
            <h5 className="social-title">Follow our channels</h5>
            <div className="social-links">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Form Panel */}
        <div className="glass-panel contact-form-panel">
          {submitted && (
            <div className="form-success-alert" style={{ marginBottom: '1.5rem' }}>
              <ShieldCheck size={20} />
              <div>
                <strong>Message Sent!</strong> Thanks for reaching out. A design advocate will respond within 12 hours.
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              {/* First Name */}
              <div className="form-group">
                <label htmlFor="firstName" className="form-label">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  className="form-input"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Last Name */}
              <div className="form-group">
                <label htmlFor="lastName" className="form-label">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  className="form-input"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>

            {/* Subject */}
            <div className="form-group">
              <label htmlFor="subject" className="form-label">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="form-input"
                placeholder="Support, Sales, Collaboration..."
                value={formData.subject}
                onChange={handleInputChange}
                required
              />
            </div>

            {/* Message */}
            <div className="form-group">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea
                id="message"
                name="message"
                className="form-textarea"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleInputChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
              <Send size={16} /> Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
  )
}

import { Heart, Shield, Zap } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: <Heart size={22} />,
      title: "Quality First",
      desc: "Every product in our collection goes through rigorous quality vetting to ensure it meets our top-tier manufacturing standards.",
      borderColor: "rgba(236, 72, 153, 0.25)",
      bgIcon: "rgba(236, 72, 153, 0.1)",
      color: "var(--accent-tertiary)"
    },
    {
      icon: <Shield size={22} />,
      title: "Absolute Transparency",
      desc: "No hidden fees, no markup scams. We design premium items and deliver them straight to your door with honest pricing details.",
      borderColor: "rgba(6, 182, 212, 0.25)",
      bgIcon: "rgba(6, 182, 212, 0.1)",
      color: "var(--accent-secondary)"
    },
    {
      icon: <Zap size={22} />,
      title: "Next-Gen Logistics",
      desc: "We utilize smart distribution hubs worldwide to minimize shipping delays and ensure items reach you in pristine quality.",
      borderColor: "rgba(157, 78, 221, 0.25)",
      bgIcon: "rgba(157, 78, 221, 0.1)",
      color: "var(--accent-primary)"
    }
  ]

  return (
    <div className="animated-fadeIn">
      {/* Page Heading */}
      <h2 className="section-title">About <span className="gradient-text">AURA</span></h2>
      <p className="section-subtitle">
        Learn about our philosophy, our journey, and the core values that guide our curation process.
      </p>

      {/* Grid Story section */}
      <section className="about-story">
        <div className="about-story-content">
          <h3 className="about-story-title">Crafting Tomorrow's <span className="gradient-text">Aesthetics</span></h3>
          <p className="about-story-text">
            Aura was founded in 2022 by a collective of designers and product engineers who believed that modern lifestyle shopping was cluttered with generic, low-quality options.
          </p>
          <p className="about-story-text" style={{ color: 'var(--text-muted)' }}>
            We set out to create a virtual department store that curates only the finest products—from sleek tech gear that blends into minimalist workstations, to clothing that emphasizes form, comfort, and durability.
          </p>
          <p className="about-story-text">
            Our mission is simple: to make quality design accessible, bringing you high-performance luxury drops without retail markup.
          </p>
        </div>

        <div className="about-story-visual">
          <div className="about-glow"></div>
          <div className="about-grid-visual">
            <div className="about-stat-box">
              <span className="about-stat-val">2022</span>
              <span className="about-stat-label">Founded</span>
            </div>
            <div className="about-stat-box">
              <span className="about-stat-val">50K+</span>
              <span className="about-stat-label">Customers</span>
            </div>
            <div className="about-stat-box">
              <span className="about-stat-val">120K+</span>
              <span className="about-stat-label">Delivered</span>
            </div>
            <div className="about-stat-box">
              <span className="about-stat-val">99.8%</span>
              <span className="about-stat-label">Satisfied</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section style={{ marginTop: '5rem' }}>
        <h3 className="section-title values-title">Our Core <span className="gradient-text">Values</span></h3>
        <div className="values-grid">
          {values.map((v, idx) => (
            <div 
              key={idx} 
              className="glass-panel value-card"
              style={{ border: `1px solid ${v.borderColor}` }}
            >
              <div 
                className="value-icon" 
                style={{ backgroundColor: v.bgIcon, color: v.color, borderColor: v.borderColor }}
              >
                {v.icon}
              </div>
              <h4 className="value-title">{v.title}</h4>
              <p className="value-desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
